import React, { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Tooltip, OverlayTrigger, Button } from 'react-bootstrap';
import axios from 'axios';
import SemesterModel from './SemesterModel';
import { useSelector } from 'react-redux';
import { semesterdata, semestermodel, delsemdata } from '../utils/authapi';

function Semester() {

    useEffect(() => {
        document.title = "Semester - Library Management System";
    }, []);

    const [semdata, setsemdata] = useState([]);
    const [semdeleted, setsemdeleted] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [semdetails, setsemdetails] = useState([]);
    const closeModel = () => setIsModalOpen(false);
    const token = useSelector(state => state.auth.token);

    const fetchdata = async (token) => {
        try {
            const res = await semesterdata(token);
            setsemdata(res.data);
        } catch (error) {
            console.log(error);
        }
    }

    const getmodel = async (id, token) => {
        try {
            const res = await semestermodel(id, token);
      
            setsemdetails(res.data);
            setIsModalOpen(true);
            console.log(res.data);
        } catch (error) {
            console.error(error);
        }
    }

    const deletesem = async (id, token) => {
        try {
            const res = await delsemdata(id, token);
            setsemdeleted(res.data);
            if (res.data == true) {
                toast.success("data deleted succesfully");
            } else if (res.data == false) {
                toast.error("data cannot be deleted");
            }
        } catch (error) {
            console.error(error);
            toast.error(error);
        }
    }

    useEffect(() => {
        fetchdata(token);
        setsemdeleted('');
    }, [semdeleted, isModalOpen])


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
                            <span>All Semesters</span>
                        </h2>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-12">
                    <div className="card">
                        <div className="card-header">
                            <h6>
                                Semester List
                                <OverlayTrigger
                                    placement="top"
                                    overlay={
                                        <Tooltip id="tooltip-help">
                                            Displays Semester list to which a Book can belongs to. Update status and edit semester of the courses Available.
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
                                                    <th>Semester</th>
                                                    <th>Course</th>
                                                    <th>Category</th>
                                                    <th className="text-end">Actions</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {semdata.map((sem) => (
                                                    <tr key={sem.semid}>
                                                        <td>{sem.semnum}</td>
                                                        <td>{sem.course_abb}</td>
                                                        <td>
                                                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                                                {(sem.catnames ? sem.catnames.split(',') : []).map((name, index) => (
                                                                    <span key={index} className="badge badge">
                                                                        {name.trim()}
                                                                    </span>
                                                                ))}
                                                            </ul>
                                                        </td>
                                                        <td>
                                                            <div className="action-btns">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm iconBtn btn-primary"
                                                                    onClick={() => getmodel(sem.semid, token)}>
                                                                    <i className="material-icons">edit</i>
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm iconBtn btn-danger"
                                                                    onClick={() => deletesem(sem.semid, token)}>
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
                <SemesterModel
                    isOpen={isModalOpen}
                    closeModal={closeModel}
                    semdetails={semdetails}
                />)}

        </>
    )
}

export default Semester