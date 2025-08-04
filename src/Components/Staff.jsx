import React, { useEffect, useState, useRef } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Tooltip, OverlayTrigger, Button } from 'react-bootstrap';
import axios from 'axios';
import StaffModel from './StaffModel';
import { getstaffdata, getStaffmodel, delstaffdata } from '../utils/authapi';
import { useSelector } from 'react-redux';

function Staff() {

    useEffect(() => {
        document.title = "Staff - Library Management System";
    }, []);
    
    const [StaffDetails, setStaffDetails] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const closeModel = () => setIsModalOpen(false);
    const [StaffData, setStaffData] = useState([]);
    const [showtoast, setshowtoast] = useState('');

    const token = useSelector(state => state.auth.token);

    const fetchdata = async (token) => {
        try {
            const res = await getstaffdata(token);
            console.log(res.data);
            setStaffDetails(res.data);
        }
        catch (errors) {
            console.error(errors);
        }
    }

    const getmodel = async (id, token) => {
        try {
            const res = await getStaffmodel(id, token);
            console.log(res.data);
            setStaffData(res.data);
            setIsModalOpen(true);
        }
        catch (errors) {
            console.error(errors);
        }
    }

    const delstaff = async (id, token) => {
        try {
            const res = await delstaffdata(id, token);
            console.log(res.data);
            if (res.data === 1) {
                setshowtoast('success');
            } else {
                setshowtoast('error');
            }
        } catch (errors) {
            console.error(errors);
        }
    }

    useEffect(() => {
        fetchdata(token);
    }, [isModalOpen], [showtoast]);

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
                            <span>All Staff</span>
                        </h2>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-12">
                    <div className="card">
                        <div className="card-header">
                            <h6>
                                Staff List
                                <OverlayTrigger
                                    placement="top"
                                    overlay={
                                        <Tooltip id="tooltip-help">
                                            Displays Staff list who can use this e-library. Update status of the staff.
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

                                                    <th>Staff Desgnation</th>
                                                    <th>Start Date</th>
                                                    <th>First Name</th>
                                                    <th>Last Name</th>
                                                    <th>Gender</th>
                                                    <th>Phone no</th>
                                                    <th>Staff Mail</th>
                                                    <th>Status</th>
                                                    <th className="text-end">Actions</th>

                                                </tr>
                                            </thead>

                                            <tbody>
                                                {StaffDetails.map((stfdet) => (
                                                    <tr key={stfdet.id}>
                                                        <td>{stfdet.position}</td>
                                                        <td>{stfdet.date}</td>
                                                        <td>{stfdet.first_name}</td>
                                                        <td>{stfdet.last_name}</td>
                                                        <td>
                                                            {stfdet.gender === 'F' ? (
                                                                'Female'
                                                            ) : stfdet.gender === 'M' ? (
                                                                'Male'
                                                            ) : (
                                                                'Others'
                                                            )}
                                                        </td>
                                                        <td>{stfdet.phone_no}</td>
                                                        <td>{stfdet.email}</td>
                                                        <td>
                                                            {stfdet.status ? (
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
                                                                    onClick={() => getmodel(stfdet.id, token)}>
                                                                    <i className="material-icons">edit</i>
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm iconBtn btn-danger"
                                                                    onClick={() => delstaff(stfdet.id, token)}>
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
                <StaffModel
                    isOpen={isModalOpen}
                    closeModal={closeModel}
                    stfdetails={StaffData}
                />)}

        </>
    )
}

export default Staff