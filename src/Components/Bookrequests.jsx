import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { bookrequest, showreqbkmodel } from '../utils/authapi';
import { useSelector } from 'react-redux';
import BookreqModel from './BookreqModel';

function Bookrequests() {

    useEffect(() => {
        document.title = "BookRequests - Library Management System";
    }, []);

    const [requestedbook, setbookrequest] = useState([]);
    const token = useSelector(state => state.auth.token);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const closeModel = () => setIsModalOpen(false);
    const [Bkreqdata, setBkreqdata] = useState([]);

    const fetchData = async (token) => {
        try {
            const res = await bookrequest(token);
            setbookrequest(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const getModel = async (req_id, token) => {
        try {
            const res = await showreqbkmodel(req_id, token);
            setBkreqdata(res.data);
            setIsModalOpen(true);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchData(token);
    }, [isModalOpen]);

    return (
        <>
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
                                                    <th>Student EnrollmentId</th>
                                                    <th>Course</th>
                                                    <th>Category</th>
                                                    <th className="text-end">Actions</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {requestedbook.length === 0 ? (
                                                    <tr>
                                                        <td colSpan="5" className="text-center">
                                                            No requests available.
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    requestedbook.map((item) => (
                                                        <tr key={item.id}>
                                                            <td>{item.book_name}</td>
                                                            <td>{item.enrollment_id}</td>
                                                            <td>{item.course_name}</td>
                                                            <td>{item.catname}</td>
                                                            <td className="text-end">
                                                                <div className="action-btns">
                                                                    <button
                                                                        type="button"
                                                                        className="btn btn-sm iconBtn btn-primary" onClick={() => getModel(item.id, token)}>
                                                                        <i className="material-icons">info</i>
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

            {isModalOpen && (
                <BookreqModel
                    isOpen={isModalOpen}
                    closeModal={closeModel}
                    bkreq={Bkreqdata}
                />)}

        </>
    )
}

export default Bookrequests