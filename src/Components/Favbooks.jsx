import React, { useEffect, useState, useRef } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';
import { Tooltip, OverlayTrigger, Overlay, Popover, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import { useSelector } from 'react-redux';
import { getfavdata, showbkdet, issreq, addtocart, removefavbk } from '../utils/authapi';

function Favbooks() {

    useEffect(() => {
        document.title = "Favourites - Library Management System";
    }, []);

    const token = useSelector(state => state.auth.token);
    const usrole = useSelector(state => state.auth.userProfile.position);
    const uid = useSelector(state => state.auth.userProfile.id);

    const [Favbookdata, setFavbookdata] = useState([]);
    const [bkdetails, setbkdetails] = useState([]);
    const [target, setTarget] = useState(null);
    const [show, setShow] = useState(false);
    const [activeBookId, setActiveBookId] = useState(null);
    const containerRef = useRef(null);
    const [showtoast, setshowtoast] = useState(null);

    const fetchdata = async (id, token) => {
        try {
            const res = await getfavdata(id, token);
            console.log(res.data);
            setFavbookdata(res.data);
        } catch (Error) {
            console.error(Error);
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

    const sendrequest = async (book_id, stu_id, role, token, tech) => {
        try {
            const formdata = {
                book_id: [book_id],
                stu_id, role
            }
            const res = await issreq(formdata, token, tech);
            setshowtoast(true);
            if (res.data.status === 'success') {
                toast.success("Issue Request sent");
            } else if (res.data.status == 'error') {
                toast.error("Request cann't be sent");
            } else if (res.data.status == 'issued') {
                toast.error("Already issued: 2 units");
            }
        } catch (Error) {
            console.error(Error)
        }
    }

    const addcart = async (bookid, studentid, token) => {

        const formdata = {
            bookid, studentid
        }
        try {
            const res = await addtocart(formdata, token);
            console.log(res.data);
            //show the cart count return to the header
            setshowtoast(res.data);
            if (res.data.status === 'success') {
                toast.success('Book added to cart');
            } else if (res.data.status === 'error') {
                toast.error('Book exists in the cart');
            }
        } catch (Error) {
            console.error(Error);
        }
    }

    const deletefavbook = async (bookid, studentid, token) => {
        // const dreq =`/api/api/removefromfav`;
        const formdata = {
            bookid, studentid
        }
        try {
            //const res = await axios.post(dreq,{
            //     bookid,studentid
            // });
            const res = await removefavbk(formdata, token);
            setshowtoast(res.data);
            if (res.data.status === 'success') {
                toast.success('Book added to cart');
            } else if (res.data.status === 'error') {
                toast.error('Book Not added to cart');
            }
        }
        catch (Error) {
            console.log(Error);
        }
    }

    useEffect(() => {
        if (uid) {
            fetchdata(uid, token);
        }
    }, [uid, showtoast]);

    return (
        <>
            <Toaster position="top-right" />

            <div className="row">
                <div className="col-lg-12">
                    <div className="pageTitle">
                        <h2>
                            <div className="TitleIcon">
                                <i className="material-icons">star</i>
                            </div>
                            <span>Favourite Books</span>
                        </h2>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-12">
                    <div className="card">
                        <div className="card-header">
                            <h6> Favourite Items </h6>
                        </div>

                        <div className="card-body">
                            <div className="row" id="studentFilterBooks">

                                {Favbookdata && Favbookdata.length > 0 ?
                                    (Favbookdata.map((data) => (
                                        <div key={data.id} className="col-lg-3 col-md-4 col-6 mb-4">
                                            <div className="logoBooks">
                                                <div className="card-container">

                                                    <div className="icon-container">
                                                        <i className="material-icons">
                                                            counter_7
                                                        </i>
                                                        <span className="number" id="icon-number">{data.book_quantity}</span>
                                                    </div>

                                                    <img
                                                        src={data.book_img ? `/${data.book_img}` : '/img/nobook.jpg'}
                                                        alt={data.book_name} />


                                                    <p className="bk-auth">
                                                        <b>{data.book_name}</b>
                                                    </p>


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
                                                                title="delfav book"
                                                                onClick={() => deletefavbook(data.id, uid, token)}
                                                            >
                                                                <i className="material-icons">delete</i>
                                                            </Link>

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


                                                </div>
                                            </div>
                                        </div>
                                    ))
                                    ) : (
                                        <div style={{ textAlign: "center" }}>
                                            <img
                                                src="/img/unfav.png"
                                                alt="Nothing in Favourites"
                                                style={{ width: "50%", height: "300px", display: "block", margin: "0 auto" }} />
                                            <h2>Nothing in Favourites</h2>
                                        </div>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Favbooks