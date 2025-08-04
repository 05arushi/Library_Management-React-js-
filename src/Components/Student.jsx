import React, { useEffect, useState, useRef } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Tooltip, OverlayTrigger, Button } from 'react-bootstrap';
import axios from 'axios';
import StudentModel from './StudentModel';

import { getstudentmodel, getstudentdata, delstuddata } from '../utils/authapi';
import { useSelector } from 'react-redux';

function Student() {

    useEffect(() => {
        document.title = "Student - Library Management System";
    }, []);

    const [StudentDetails, setStudentDetails] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const closeModel = () => setIsModalOpen(false);
    const [Studentdata, setStudentdata] = useState([]);
    const [showtoast, setshowtoast] = useState('');
    const token = useSelector(state => state.auth.token);

    const getmodel = async (id, token) => {
        try {
            const res = await getstudentmodel(id, token);
            console.log(res.data);
            setStudentdata(res.data);
            setIsModalOpen(true);
        }
        catch (errors) {
            console.error(errors);
        }
    }


    const fetchdata = async (token) => {
        try {
            const res = await getstudentdata(token);
            console.log(res.data);
            setStudentDetails(res.data);
        }
        catch (errors) {
            console.error(errors);
        }
    }

    const deletestud = async (id, token) => {
        try {
            const res = await delstuddata(id, token);
            console.log(res.data);
            if (res.data === 1) {
                setshowtoast('success');
            } else {
                setshowtoast('error');
            }
        } catch {
            console.error(errors);
        }
    }

    useEffect(() => {
        fetchdata(token);
    }, [isModalOpen]);

    useEffect(() => {
        if (showtoast == 'success') {
            toast.success("Successfully Deleted");
        } else if (showtoast == 'error') {
            toast.error("Delete unsuccessfull");
        }
    }, [showtoast])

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
                            <span>All Students</span>
                        </h2>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-12">
                    <div className="card">
                        <div className="card-header">
                            <h6>
                                Students List
                                <OverlayTrigger
                                    placement="top"
                                    overlay={
                                        <Tooltip id="tooltip-help">
                                            Displays Students list who can use this e-library. Update status of the students.
                                        </Tooltip>
                                    }>
                                    <i className="material-icons custom-tooltip">help</i>
                                </OverlayTrigger>
                            </h6>
                            <div className="btn-box rightItems">
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => getmodel(0, token)}>
                                    <i className="material-icons">add</i>
                                    Add New
                                </button>
                            </div>
                        </div>

                        <div className="card-body">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="table-responsive table-verticalScrolled">
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>Enrollment id</th>
                                                    <th>Course</th>
                                                    <th>First Name</th>
                                                    <th>Last Name</th>
                                                    <th>Gender</th>
                                                    <th>Phone no</th>
                                                    <th>Student Mail</th>
                                                    <th>Status</th>
                                                    <th className="text-end">Actions</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {StudentDetails.map((studet) => (
                                                    <tr key={studet.id}>
                                                        <td>{studet.enrollment_id}</td>
                                                        <td>{studet.course_name}</td>
                                                        <td>{studet.first_name}</td>
                                                        <td>{studet.last_name}</td>
                                                        <td>
                                                            {studet.gender === 'F' ? (
                                                                'Female'
                                                            ) : studet.gender === 'M' ? (
                                                                'Male'
                                                            ) : (
                                                                'Others'
                                                            )}
                                                        </td>
                                                        <td>{studet.phone_no}</td>
                                                        <td>{studet.email}</td>
                                                        <td>
                                                            {studet.status ? (
                                                                <span className="badge badge-success">Active</span>
                                                            ) : (
                                                                <span className="badge badge-secondary">Inactive</span>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <div className="action-btns">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm iconBtn btn-primary"
                                                                    onClick={() => getmodel(studet.id, token)}>
                                                                    <i className="material-icons">edit</i>
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm iconBtn btn-danger"
                                                                    onClick={() => deletestud(studet.id, token)}>
                                                                    <i className="material-icons">delete</i>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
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
                <StudentModel
                    isOpen={isModalOpen}
                    closeModal={closeModel}
                    studetails={Studentdata}
                />)}

        </>
    )
}

export default Student