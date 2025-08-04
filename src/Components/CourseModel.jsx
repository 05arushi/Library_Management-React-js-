import { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import toast, { Toaster } from 'react-hot-toast';
import { upCoursedata } from '../utils/authapi';
import { useSelector } from 'react-redux';
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { courseSchema } from '../utils/validation';


function CourseModel({ isOpen, closeModal, coursedetails }) {

    const token = useSelector(state => state.auth.token);

    if (!isOpen) return null;

    const [showtoast, settoastdata] = useState('');
    const [showtoastmsg, settoastmsg] = useState('');

   const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(courseSchema),
        defaultValues: {
            courseid: 0,
            coursename: '',
            courseabb: '',
            totalsem: '',
        }
    });

    //Pre-fill form on open
    useEffect(() => {
        if (isOpen && coursedetails) {
            reset({
                courseid: coursedetails.courseid,
                coursename: coursedetails.coursename,
                courseabb: coursedetails.courseabb,
                totalsem: coursedetails.totalsem,
            });
        }
    }, [isOpen, coursedetails, reset]);

    
    const updatecoursedata = async(data,token) =>{
        try {
            const res = await upCoursedata(data, token);
            console.log(res.data);
            settoastdata(res.data.status);
            settoastmsg(res.data.message);
        } catch (error) {
            console.error(error);
            console.error('Course error:', error.response.data.errors);
            Object.entries(error.response.data?.errors).forEach(([key, msg]) => {
                setError(key, { type: 'manual', message: msg });
            });
            toast.error("Enter details correctly");
        }
    }
    
    const onSubmit = async(formData) =>{
        await updatecoursedata(formData,token);
        setTimeout(() => {
            closeModal();
        }, 1500);
    }

    useEffect(() => {
        if (showtoast == 'success') {
            toast.success(showtoastmsg);
        } else if (showtoast == 'error') {
            toast.error(showtoastmsg);
        }
    }, [showtoast, showtoastmsg])


    return (
        <>
            <Toaster position="top-right" />
            <Modal
                show={isOpen}
                onHide={closeModal}
                size="lg"
                centered>
                <Modal.Header closeButton>
                    <Modal.Title>Course Information</Modal.Title>
                </Modal.Header>


                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Modal.Body id="coursedetails">
                        <input type="hidden" {...register("courseid")} />

                        <div className="row">
                            <div className="col-lg-6 col-md-6 col-12">
                                <div className="form-group">
                                    <label>Course Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Course Name"
                                        {...register("coursename")}
                                    />
                                    {errors.coursename && (
                                        <p className="text-danger">{errors.coursename?.message}</p>
                                    )}
                                </div>
                            </div>

                            <div className="col-lg-6 col-md-6 col-12">
                                <div className="form-group">
                                    <label>Course Abbreviation</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Course Abbreviation"
                                        {...register("courseabb")}
                                    />
                                    {errors.courseabb && (
                                        <p className="text-danger">{errors.courseabb.message}</p>
                                    )}
                                </div>
                            </div>

                            <div className="col-lg-6 col-md-6 col-12">
                                <div className="form-group">
                                    <label>Total Semester</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Total Semester"
                                        {...register("totalsem")}
                                    />
                                    {errors.totalsem && (
                                        <p className="text-danger">{errors.totalsem.message}</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </Modal.Body>

                    <Modal.Footer>
                        <Button variant="primary" type="submit">
                            Submit
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </>
    )
}

export default CourseModel