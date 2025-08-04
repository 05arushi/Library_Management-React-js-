import React, { useState, useEffect, useRef } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Tooltip, OverlayTrigger, Overlay, Popover, Button } from 'react-bootstrap';
import axios from 'axios';
import BookModel from './BookModel';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getbookdet, datasuggestion, addtocart, issuerequest, delbookdata, showbookmodel, showbkdet, addtofav } from '../utils/authapi';

function Books() {
    useEffect(() => {
        document.title = "Books - Library Management System";
    }, []);

    const usrole = useSelector(state => state.auth.userProfile.position);
    const uid = useSelector(state => state.auth.userProfile.id);
    const courseid = useSelector(state => state.auth.userProfile.course_id);
    const token = useSelector(state => state.auth.token);


    const [isModalOpen, setIsModalOpen] = useState(false);
    const closeModel = () => setIsModalOpen(false);
    const [Bkmodeldata, setBkmodeldata] = useState([]);
    const [Bookdata, setBookdata] = useState([]);
    const [showtoast, setshowtoast] = useState(false);
    const [show, setShow] = useState(false);
    const [bkdetails, setbkdetails] = useState([]);
    const [target, setTarget] = useState(null);
    const containerRef = useRef(null);
    const [activeBookId, setActiveBookId] = useState(null);

    const getModel = async (id, token) => {
        try {
            const res = await showbookmodel(id, token);
            setBkmodeldata(res.data);
            setIsModalOpen(true);
        } catch (error) {
            console.log(error);
        }
    }

    const showDetails = async (e, id, token) => {
        try {
            const res = await showbkdet(id, token);
            console.log(res.data);
            setActiveBookId(id);
            setbkdetails(res.data[1]);
            setTarget(e.target);
            setShow(true);
        }
        catch (error) {
            console.log(error);
        }
    }

    const deleteBook = async (id, token) => {
        try {
            const res = await delbookdata(id, token)
            console.log(res.data);
            setshowtoast(true);
            if (res.data === 1) {
                toast.success("Book deleted Successfully");
            } else if (res.data === 0) {
                toast.error("Delete action cann't be completed");
            }
        } catch (Error) {
            console.error(Error);
        }
    }


    const sendrequest = async (book_id, stu_id, role, token, tech) => {
        const fdata = {
            book_id: [book_id], stu_id, role
        }
        console.log("tech is:", tech);
        try {
            const res = await issuerequest(fdata, token, tech);
            console.log(res.data);
            setshowtoast(true);
            if (res.data.status === 'success') {
                toast.success("Issue Request sent");
            } else if (res.data.status == 'error') {
                toast.error("Request cann't be semt");
            } else if (res.data.status == 'issued') {
                toast.error("Already issued: 2 units");
            }
        } catch (Error) {
            console.error(Error)
        }
    }

    const favbook = async (star, bookid, studentid, token) => {
        const fdata = {
            star, bookid, studentid
        }
        try {
            const res = await addtofav(fdata, token);
            console.log(res.data);
            setshowtoast(true);
            if (res.data === 'success') {
                toast.success('Book Marked as favourite');
            } else if (res.data === 'error') {
                console.error('Not marked as favourite');
            }
        } catch (Error) {
            console.error(Error);
        }

    }

    const addcart = async (bookid, studentid, token) => {
        const fdata = {
            bookid, studentid
        }
        try {
            const res = await addtocart(fdata, token);
            console.log(res.data);
            //show the cart count o the header
            setshowtoast(res.data);
            if (res.data.status === 'success') {
                toast.success('Book added to cart');
            } else if (res.data.status === 'error') {
                toast.error('Book exists in cart');
            }
        } catch (Error) {
            console.error(Error);
        }
    }

    const [searchType, setSearchType] = useState('book');
    const [query, setQuery] = useState('');

    const handleSearch = async (selectdata, indata, studentid, token) => {
        try {
            const fdata = {
                selectdata, indata, studentid
            }
            const res = await datasuggestion(fdata, token);
            setBookdata(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    const fetchdata = async (urole, uid, courseid, token) => {
        const fdata = {
            urole, uid, courseid
        }
        try {
            const res = await getbookdet(fdata, token);
            setBookdata(res.data);
        } catch (error) {
            console.log(error);
            toast.error("issue in displaying biik details");
        }
    }

    useEffect(() => {
        fetchdata(usrole, uid, courseid, token);
    }, [showtoast, isModalOpen])

    return (
        <>
            <Toaster position="top-right" />

            <div className="row">
                <div className="col-lg-12">
                    <div className="pageTitle">
                        <h2>
                            <div className="TitleIcon">
                                <i className="material-icons">article</i>
                            </div>
                            <span>All Books</span>
                        </h2>
                    </div>
                </div>
            </div>


            <div className="row">
                <div className="col-lg-12">
                    <div className="card">
                        <div className="card-header">
                            <h6>
                                Books List
                                {(usrole === 'Admin' || usrole === 'Librarian') ?
                                    <OverlayTrigger
                                        placement="top"
                                        overlay={
                                            <Tooltip id="tooltip-help">
                                                Displays Books list available in this e-library database. View and Update status & information of the Book.
                                            </Tooltip>
                                        }>
                                        <i className="material-icons custom-tooltip">help</i>
                                    </OverlayTrigger> : ""}
                            </h6>
                            {(usrole === 'Admin' || usrole === 'Librarian') ? (
                                <div className="btn-box rightItems">
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={() => getModel(0, token)}>
                                        <i className="material-icons">add</i>
                                        Add New
                                    </button>
                                </div>
                            )
                                :
                                //this is for the user(student/staff) 
                                (
                                    <div className="wrapper">
                                        <div className="search_box">
                                            <div className="search_field">
                                                <select
                                                    id="selectoption"
                                                    className="dropdown filterDropdownForSearch"
                                                    value={searchType}
                                                    onChange={(e) => setSearchType(e.target.value)}>
                                                    <option value="book">Book name</option>
                                                    <option value="author">Author</option>
                                                    <option value="publisher">Publisher</option>
                                                    <option value="subject">Subject</option>
                                                    <option value="favourite">Favourites</option>
                                                </select>
                                            </div>
                                            <div className="search_field">
                                                <input
                                                    type="text"
                                                    className="input"
                                                    id="getdata"
                                                    placeholder="Search"
                                                    value={query}
                                                    onChange={(e) => setQuery(e.target.value)}
                                                    onKeyUp={() => handleSearch(searchType, query, uid, token)}
                                                />
                                                <i className="fas fa-search" onClick={() => handleSearch(searchType, query, uid)}></i>
                                            </div>
                                        </div>
                                    </div>
                                )
                            }
                        </div>

                        <div className="card-body">
                            <div className="row" id="studentFilterBooks">

                                {Bookdata && Bookdata.length > 0 ? (Bookdata.map((data) => (
                                    <div key={data.id} className="col-lg-3 col-md-4 col-6 mb-4">
                                        <div className="logoBooks">
                                            <div className="card-container">
                                                <div className="form-check form-switch dashboard-form-switch">
                                                    <Link to="#" title="Link">
                                                        <i className="material-icons pswrd-img">link</i>
                                                    </Link>

                                                    {/* <input className="form-check-input" type="checkbox" role="switch" /> */}
                                                </div>

                                                <img
                                                    src={data.book_img ? `http://127.0.0.1:8000/${data.book_img}` : 'http://127.0.0.1:8000/img/nobook.jpg'}
                                                    alt={data.book_name}
                                                />

                                                <p className="bk-auth">
                                                    <b>{data.book_name}</b>
                                                </p>

                                                {(usrole === 'Admin' || usrole === 'Librarian') ?

                                                    <div className="overlay">
                                                        <div className="action-btn btn-pass1">
                                                            <Link
                                                                to="#"
                                                                className="iconBox Boxicon2"
                                                                title="Edit Book"
                                                                onClick={() => getModel(data.id, token)}>
                                                                <i className="material-icons">edit</i>
                                                            </Link>

                                                            <OverlayTrigger
                                                                placement="top"
                                                                overlay={<Tooltip id={`tooltip-${data.id}`}>View book details</Tooltip>}>
                                                                <Link
                                                                    to="#"
                                                                    className="iconBox Boxicon2"
                                                                    title="Book Info"
                                                                    onClick={(e) => {
                                                                        e.preventDefault();
                                                                        showDetails(e, data.id, token);
                                                                    }}>
                                                                    <i className="material-icons">info</i>
                                                                </Link>
                                                            </OverlayTrigger>

                                                            {show && activeBookId === data.id && (
                                                                <>
                                                                    <Overlay
                                                                        show={show}
                                                                        target={target}
                                                                        placement="top"
                                                                        container={containerRef.current}
                                                                        containerPadding={20}
                                                                        rootClose
                                                                        onHide={() => setShow(false)}>
                                                                        <Popover id={`popover-${data.id}`}>
                                                                            <Popover.Header as="h3">
                                                                                <i className="material-icons">import_contacts</i> {bkdetails.book_name}
                                                                            </Popover.Header>
                                                                            <Popover.Body>
                                                                                <p><strong>Author:</strong> {bkdetails.book_author}</p>
                                                                                <p><strong>Publisher:</strong> {bkdetails.book_pub}</p>
                                                                                <p><strong>Quantity:</strong> {bkdetails.book_quantity}</p>
                                                                            </Popover.Body>
                                                                        </Popover>
                                                                    </Overlay>
                                                                </>
                                                            )}

                                                            <Link
                                                                to="#"
                                                                className="iconBox Boxicon2"
                                                                title="Delete Book"
                                                                onClick={() => deleteBook(data.id, token)}>
                                                                <i className="material-icons">delete</i>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                    :
                                                    <div className="overlay">
                                                        <div className="action-btn btn-pass1">

                                                            <Link
                                                                to="#"
                                                                className="iconBox Boxicon2"
                                                                title="Send Request"
                                                                onClick={() => sendrequest(data.id, uid, usrole, token, 'react')}
                                                            >
                                                                <i className="material-icons">send</i>
                                                            </Link>

                                                            <Link
                                                                to="#"
                                                                className="iconBox Boxicon2"
                                                                title="favourite book"
                                                                onClick={() => favbook(this, data.id, uid, token)}
                                                            >
                                                                <i className="material-icons">star</i>
                                                            </Link>

                                                            <OverlayTrigger
                                                                placement="top"
                                                                overlay={<Tooltip id={`tooltip-${data.id}`}>View book details</Tooltip>}>
                                                                <Link
                                                                    to="#"
                                                                    className="iconBox Boxicon2"
                                                                    title="Book Info"
                                                                    onClick={(e) => {
                                                                        e.preventDefault();
                                                                        showDetails(e, data.id, token);
                                                                    }}>
                                                                    <i className="material-icons">info</i>
                                                                </Link>
                                                            </OverlayTrigger>

                                                            {show && activeBookId === data.id && (
                                                                <>
                                                                    <Overlay
                                                                        show={show}
                                                                        target={target}
                                                                        placement="top"
                                                                        container={containerRef.current}
                                                                        containerPadding={20}
                                                                        rootClose
                                                                        onHide={() => setShow(false)}>
                                                                        <Popover id={`popover-${data.id}`}>
                                                                            <Popover.Header as="h3">
                                                                                <i className="material-icons">import_contacts</i> {bkdetails.book_name}
                                                                            </Popover.Header>
                                                                            <Popover.Body>
                                                                                <p><strong>Author:</strong> {bkdetails.book_author}</p>
                                                                                <p><strong>Publisher:</strong> {bkdetails.book_pub}</p>
                                                                                <p><strong>Quantity:</strong> {bkdetails.book_quantity}</p>
                                                                            </Popover.Body>
                                                                        </Popover>
                                                                    </Overlay>
                                                                </>
                                                            )}

                                                            <Link
                                                                to="#"
                                                                className="iconBox Boxicon2"
                                                                title="Add to cart"
                                                                onClick={() => addcart(data.id, uid, token)}
                                                            >
                                                                <i className="material-icons">add_shopping_cart</i>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                }

                                            </div>
                                        </div>
                                    </div>
                                ))) :
                                    (
                                        <p className="text-center">No Book available</p>
                                    )}

                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <BookModel
                    isOpen={isModalOpen}
                    closeModal={closeModel}
                    bookdetails={Bkmodeldata}
                />)}

        </>
    )
}

export default Books