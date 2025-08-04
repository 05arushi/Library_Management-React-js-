import React, { useEffect, useRef, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Modal, Button, Form } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { geteid, upstuddata } from '../utils/authapi';
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { studentSchema } from '../utils/validation';

function StudentModel({ isOpen, closeModal, studetails }) {

    const token = useSelector(state => state.auth.token);

    const [studenteid, setstudenteid] = useState(studetails.eid);
    const [showtoast, settoastdata] = useState('');
    const [SelectedCourse, setSelectedCourse] = useState(studetails.course_id);

    const [isChecked, setIsChecked] = useState(false);
    const [Coursedet, setCoursedet] = useState(studetails.coursedet || []);

    const {
        register,
        control,
        watch,
        setValue,
        handleSubmit,
        reset,
        setError,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(studentSchema),
        defaultValues: {
            studentid: studetails.stud_id || 0,
            firstname: studetails.fname || '',
            lastname: studetails.lname || '',
            gender: studetails.gender || '',
            phoneno: studetails.pno || '',
            stumail: studetails.mail || '',
            enrollid: studetails.eid || '',
            studstatus: studetails.status === 1,
            studcourse: studetails.course_id || 0,
        }
    });


    useEffect(() => {
        setValue('enrollid', studenteid);
    }, [studenteid, setValue]);



    const genenrollid = async (courseid, token) => {
        // const eid = `/api/api/addstudentid?id=${courseid}`;
        try {
            // const res = await axios.post(eid);
            const res = await geteid(courseid, token);
            setstudenteid(res.data);
        } catch (error) {
            console.errors(error);
        }
    }


    useEffect(() => {
        if (studetails.stud_id > 0) {
            setIsChecked(studetails.status === 1);
        } else {
            setIsChecked(true);
        }
    }, [studetails.stud_id, studetails.status]);

    const getStatus = () => {
        console.log('Status changed:', !isChecked);
        setIsChecked(!isChecked);
    };

    const insertupdate = async (data, token) => {
        try {
            const res = await upstuddata(data, token);
            settoastdata(res.data);
        } catch (error) {
            console.error(error);
            console.error('Login error:', error.response.data.errors);
            Object.entries(error.response.data?.errors).forEach(([key, msg]) => {
                setError(key, { type: 'manual', message: msg });
            });
            toast.error("Enter details correctly");
        }
    }

    const onSubmit = async (data) => {
        await insertupdate(data, token);
        setTimeout(() => {
            closeModal();
        }, 2000);
    }

    useEffect(() => {
        if (showtoast === 'success') {
            toast.success("Data added successfully");
        } else if (showtoast === 'Updated') {
            toast.success("Update Successfull");
        } else if (showtoast === 'error') {
            toast.error("An error occured");
        }
    }, [showtoast])

    return (
        <>
            <Toaster position="top-right" />
            <Modal
                show={isOpen}
                onHide={closeModal}
                size="lg"
                centered>
                <Modal.Header closeButton>
                    <Modal.Title>Student Details</Modal.Title>
                </Modal.Header>

                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Modal.Body id="studentdetails">
                        <div className="modal-body">
                            <div className="row">
                                <input type="hidden" {...register('studentid')} />


                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>First Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter first name"
                                            {...register('firstname')}
                                        />

                                        {errors.firstname && (
                                            <span className="text-danger">
                                                <p>{errors.firstname?.message}</p>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Last Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter last name"
                                            {...register('lastname')}
                                        />


                                        {errors.lastname && (
                                            <span className="text-danger">
                                                <p>{errors.lastname?.message}</p>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Select Course</label>
                                        <select
                                            className="form-control form-control-sm"
                                            {...register('studcourse')}

                                            onChange={(e) => {
                                                const value = parseInt(e.target.value);
                                                setSelectedCourse(value);
                                                setValue('studcourse', value);
                                                genenrollid(value, token);
                                            }}>
                                            <option value="0">Select course</option>
                                            {Coursedet && Coursedet.map((clist) => (
                                                <option key={clist.id} value={clist.id}>
                                                    {clist.course_name}({clist.course_abb})
                                                </option>
                                            ))}
                                        </select>
                                        {errors.studcourse && (
                                            <span className="text-danger">
                                                <p>{errors.studcourse?.message}</p>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Phone no.</label>
                                        <input
                                            type="text"
                                            {...register('phoneno')}
                                            className="form-control"
                                            placeholder="Enter Phone No"
                                        />

                                    </div>
                                    {errors.phoneno && (
                                        <span className="text-danger">
                                            <p>{errors.phoneno?.message}</p>
                                        </span>
                                    )}
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            {...register('stumail')}
                                            placeholder="Enter student mail"
                                        />

                                        {errors.stumail && (
                                            <span className="text-danger">
                                                <p>{errors.stumail?.message}</p>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Enrollment Id</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            {...register('enrollid')}
                                            placeholder="Student enrollment id"

                                            readOnly
                                        />
                                        {errors.enrollid && (
                                            <span className="text-danger">
                                                <p>{errors.enrollid?.message}</p>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="sidebyside">
                                        <label>Status</label>
                                        <div className="center">

                                            <input
                                                type="checkbox"
                                                {...register('studstatus')}
                                                onClick={getStatus}
                                                value={studetails.stud_id > 0 ? studetails.status : 1}
                                                checked={isChecked}

                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Gender</label>
                                        <div className="center">
                                            <ul>
                                                <li>
                                                    <input
                                                        type="radio"
                                                        id="s-option"

                                                        value="M"
                                                        {...register('gender')}
                                                        checked={watch('gender') === 'M'}

                                                    />
                                                    <label htmlFor="s-option">Male</label>
                                                    <div className="check">
                                                        <div className="inside"></div>
                                                    </div>
                                                </li>

                                                <li>
                                                    <input
                                                        type="radio"
                                                        id="f-option"
                                                        value="F"
                                                        {...register('gender')}
                                                        checked={watch('gender') === 'F'}
                                                    />

                                                   
                                                    <label htmlFor="f-option">Female</label>
                                                    <div className="check"></div>
                                                </li>

                                                <li>
                                                    <input
                                                        type="radio"
                                                        id="t-option"
                                                        value="O"
                                                        {...register('gender')}
                                                        checked={watch('gender') === 'O'}
                                                    />
                                                    <label htmlFor="t-option">Others</label>
                                                    <div className="check">
                                                        <div className="inside"></div>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                    <p className="text-danger">{errors.gender?.message}</p>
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

export default StudentModel