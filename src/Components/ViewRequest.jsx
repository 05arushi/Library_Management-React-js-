import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { reqdata, reqwithdraw } from '../utils/authapi';

function ViewRequest() {

    useEffect(() => {
        document.title = "BookRequests - Library Management System";
    }, []);

    const uid = useSelector(state => state.auth?.userProfile?.id);
    const [bookrequest, Setbookrequest] = useState([]);
    const [showtoast, setshowtoast] = useState(null);
    const token = useSelector(state => state.auth.token);

    const withdrawreq = async (reqbk_id, bookname, usrid, token) => {
        const formdata = {
            reqbk_id, bookname, usrid
        }
        console.log("api called ", wdapi);
        try {
            const res = await reqwithdraw(formdata, token);
            setshowtoast(true);
            if (res.data.status === 'success') {
                toast.success("Issue Request sent");
            } else if (res.data.status == 'error') {
                toast.error("Request cann't be semt");
            }
        } catch (error) {
            console.error(error);

        }
    }

    const fetchdata = async (id, token) => {
        try {
            const res = await reqdata(id, token)
            Setbookrequest(res.data);
        } catch (Error) {
            console.error(Error);
        }
    }

    useEffect(() => {
        fetchdata(uid, token);
    }, [showtoast]);

    return (
        <>
            <Toaster position="top-right" />
            <div className="row">
                <div className="col-lg-12">
                    <div className="pageTitle">
                        <h2>
                            <div className="TitleIcon">
                                <i className="material-icons">request_page</i>
                            </div>
                            <span>All Requests</span>
                        </h2>
                    </div>
                </div>
            </div>


            <div className="row">
                <div className="col-lg-12">
                    <div className="card">
                        <div className="card-header">
                            <h6>
                                Request List
                                <i
                                    className="material-icons custom-tooltip"
                                    data-bs-toggle="tooltip"
                                    data-bs-placement="top"
                                    data-bs-custom-class="custom-tooltip"
                                    data-bs-title="Displays the Allotted Book to the Students">
                                    help
                                </i>
                            </h6>
                        </div>

                        <div className="card-body">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="table-responsive table-verticalScrolled">
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>Book Name</th>
                                                    <th>Course</th>
                                                    <th>Category</th>
                                                    <th>Requested Date</th>
                                                    <th>Withdraw</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {bookrequest.length === 0 ? (
                                                    <tr>
                                                        <td colSpan="5" className="text-center">
                                                            No requests available.
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    bookrequest.map((item) => (
                                                        <tr key={item.id}>
                                                            <td>{item.book_name}</td>
                                                            <td>{item.course_name}</td>
                                                            <td>{item.catname}</td>
                                                            <td>{item.issue_date}</td>
                                                            <td>
                                                                <div className="action-btns">
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-danger"
                                                                        onClick={() => withdrawreq(item.id, item.book_name, uid, token)}>
                                                                        WithDraw
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default ViewRequest