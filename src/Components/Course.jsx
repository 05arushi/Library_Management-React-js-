import React, { useEffect, useState } from 'react';
import { Tooltip, OverlayTrigger, Button } from 'react-bootstrap';
import axios from 'axios';
import CourseModel from './CourseModel';
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { Coursedata, Coursemodel, delcoursedata } from '../utils/authapi';

function Course() {

    useEffect(() => {
        document.title = "Course - Library Management System";
    }, []);

    const [coursedata, setcoursedata] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [coursedetails, setcoursedetails] = useState([]);
    const [IsCourseDeleted, setdelcourse] = useState([]);
    const closeModel = () => setIsModalOpen(false);
    const token = useSelector(state => state.auth.token);

    const fetchadata = async (token) => {
        try {
            const res = await Coursedata(token);
            setcoursedata(res.data);
        } catch (error) {
            console.error(error);
        }
    }

    const getmodel = async (id, token) => {
        try {
            const res = await Coursemodel(id, token);
            setcoursedetails(res.data);
            setIsModalOpen(true);
        } catch (error) {
            console.error(error);
        }
    }

    const deletecourse = async (id, token) => {
        try {
            const res = await delcoursedata(id, token);
            setdelcourse(res.data);
            console.log(res.data);
            if (res.data == true) {
                toast.success("Course Removed Successfully");
            } else if (res.data == false) {
                toast.error("Course Cann't be Removed");
            }
        } catch (error) {
            console.error(error);
            toast.error(error);
        }
    }

    useEffect(() => {
        fetchadata(token);
    }, [isModalOpen, IsCourseDeleted]);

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
                            <span>All Courses</span>
                        </h2>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-12">
                    <div className="card">
                        <div className="card-header">
                            <h6>
                                Course List
                                <OverlayTrigger
                                    placement="top"
                                    overlay={
                                        <Tooltip id="tooltip-help">
                                            Displays Courses list to which a Book can belongs to. Update status and edit Courses Available.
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
                                                    <th>Course</th>
                                                    <th>Course Abbrevation</th>
                                                    <th>Total Semester</th>
                                                    <th className="text-end">Actions</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {coursedata.map((course) => (
                                                    <tr key={course.id}>
                                                        <td>{course.course_name}</td>
                                                        <td>{course.course_abb}</td>
                                                        <td>{course.total_sem}</td>
                                                        <td>
                                                            <div className="action-btns">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm iconBtn btn-primary"
                                                                    onClick={() => getmodel(course.id, token)}>
                                                                    <i className="material-icons">edit</i>
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm iconBtn btn-danger"
                                                                    onClick={() => deletecourse(course.id, token)}>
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
                <CourseModel
                    isOpen={isModalOpen}
                    closeModal={closeModel}
                    coursedetails={coursedetails}
                />)}

        </>
    )
}

export default Course