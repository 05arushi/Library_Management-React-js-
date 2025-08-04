import React,{useEffect,useState,useRef} from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { Tooltip, OverlayTrigger, Overlay, Popover, Button } from 'react-bootstrap'; 
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {getcartdata,favbkdata,bkdet,issreq,delfromcart} from '../utils/authapi';

function Cartpage() {

  useEffect(() => {
      document.title = "Cart - Library Management System";
    }, []);

    const userId =useSelector (state =>state.auth?.userProfile?.id);
    const role =  useSelector (state =>state.auth?.userProfile?.position);
    const [Bookdata,setBookdata] = useState([]);
    const [showtoast,setshowtoast] = useState(false);
    const [bookIds,setbookIds] = useState([])

    const [activeBookId, setActiveBookId] = useState(null);
    const [bkdetails,setbkdetails] =  useState([]);
    const [target, setTarget] = useState(null);
    const [show, setShow] = useState(false);
    const containerRef = useRef(null);
    
    const token = useSelector(state =>state.auth.token);

    const fetchdata = async(id,token) =>{
        try{
            const res = await getcartdata(id,token);
            console.log("cart data",res.data);
            setBookdata(res.data);
            const books = res.data;
            const ids = books.map((data) => data.id);
            setbookIds(ids);
            setshowtoast(true);
        }catch(error){
            console.log(error);
        }
    }

    const favBook =  async(bookid,studentid,token)=> {
        formdata ={
          bookid,studentid
        }
        try{
            const res = await favbkdata(formdata,token);
            console.log(res.data);
            setshowtoast(true);
            if(res.data === 'success'){
                toast.success('Book Marked as favourite');
            }else if(res.data === 'error'){
                console.error('Not marked as favourite');
            }
        }catch(Error){
            console.error(Error);
        }

    }

    const showDetails = async(e,id,token) =>{
        try{
            const res = await bkdet(id,token);
            console.log(res.data);
            setActiveBookId(id);
            setbkdetails(res.data[1]);
            setTarget(e.target);
            setShow(true);
            }catch(error){
            console.log(error);
        }
    }
    
    const sendrequest =  async(book_id,stu_id,role,token,tech)=>{
        const formdata ={
          book_id: [book_id], stu_id,role
        }
        try{
            const res = await issreq(formdata,token,tech);
            console.log(res.data);
            setshowtoast(true);
            if(res.data.status === 'success'){
                toast.success("Issue Request sent");
            }else if(res.data.status == 'error'){
                toast.error("Request cann't be semt");
            }
        }catch(Error){
            console.error(Error)
        }
    }

    const deleteFromCart = async(bookid, studentid,token) =>{
        const formdata ={
          bookid,studentid
        }
        try{
            const res = await delfromcart(formdata,token);
            // console.log(res.data);
            setshowtoast(res.data);
            if(res.data === 1){
                toast.success('Book deleted from cart');
            }else if(res.data === 0){
                console.error("Book cann't be deleted");
            }
        }catch(Error){
            console.error(Error);
        }
    }

    useEffect(() => {
      fetchdata(userId,token);
    }, [showtoast]);
    
  return (
    <>
    <Toaster position="top-right" />
    <div className="row">
        <div className="col-lg-12">
            <div className="pageTitle">
                <h2>
                <div className="TitleIcon">
                    <i className="material-icons">nshopping_cart</i>
                </div>
                <span>cart</span>
                </h2>
            </div>
        </div>
    </div>

    <div className="row">
      <div className="col-lg-12">
        <div className="card">
          <div className="card-header">
            <h6>Cart Items</h6>
          </div>

          <div className="card-body">
            <div className="row" id="studentFilterBooks">
              {Bookdata && Bookdata.length > 0 ? (
                <>
                  {Bookdata.map(data => (
                    <div key={data.id} className="col-lg-3 col-md-4 col-6 mb-4">
                      <div className="logoBooks">
                        <div className="card-container">
                          <div className="icon-container">
                            <i className="material-icons">counter_7</i>
                            <span className="number">{data.book_quantity}</span>
                          </div>

                          <img
                                src={data.book_img ? `/${data.book_img}` : '/img/nobook.jpg'}
                                alt={data.book_name}/>

                          <p className="bk-auth">
                            <b>{data.book_name}</b>
                          </p>

                          <div className="overlay">
                            <div className="action-btn btn-pass1">
                              <a className="iconBox Boxicon2" role="button">
                                <i
                                  className="material-icons"
                                  onClick={() => sendrequest(data.id, userId,role,token,'react')}>
                                  shopping_cart_checkout
                                </i>
                              </a>

                              <a className="iconBox Boxicon2" role="button">
                                <i
                                  className="material-icons"
                                  onClick={() => favBook(data.id, userId,token)}>
                                  star
                                </i>
                              </a>

                              <OverlayTrigger
                                    placement="top"
                                    overlay={<Tooltip id={`tooltip-${data.id}`}>View book details</Tooltip>}>
                                    <Link
                                        to="#"
                                        className="iconBox Boxicon2"
                                        title="Book Info"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            showDetails(e, data.id);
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

                              <a className="iconBox Boxicon2" role="button">
                                <i
                                  className="material-icons"
                                  onClick={() => deleteFromCart(data.id, userId,token)}>
                                  delete
                                </i>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="card-header">
                    <div className="btn-box rightItems">
                      <button type="button" className="btn btn-primary" onClick={() => sendrequest(bookIds,userId,role,token,'react')}>
                        <i className="material-icons">send</i>
                        Send Issue Request
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center w-100">
                  <img
                    src="/img/emptycart.png"
                    alt="Empty Cart"
                    style={{ width: '75%', height: '200px', display: 'block', margin: '0 auto' }}
                  />
                  <h2>Nothing in Cart</h2>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>

    </>
  )
}

export default Cartpage