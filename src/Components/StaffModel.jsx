import React, { useEffect, useRef, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';
import { Modal, Button, Form } from 'react-bootstrap';
import { upstaffdata } from '../utils/authapi';
import { useSelector } from 'react-redux';
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { staffSchema } from '../utils/validation';

function StaffModel({ isOpen, closeModal, stfdetails }) {

    const token = useSelector(state => state.auth.token);


    const [isChecked, setIsChecked] = useState();
    const [showtoast, settoastdata] = useState('');

    const matchedPos = Array.isArray(stfdetails.position)
        ? stfdetails.position.find(p => p.role_name === stfdetails.stfpos)
        : null;

    const {
        register,
        handleSubmit,
        control,
        reset,
        setError,
        formState: { errors },
        watch,
    } = useForm({
        resolver: yupResolver(staffSchema),
        defaultValues: {
            staffid: stfdetails.stf_id || '',
            firstname: stfdetails.fname || '',
            lastname: stfdetails.lname || '',
            phoneno: stfdetails.pno || '',
            stfmail: stfdetails.mail || '',
            username: stfdetails.stfuname || '',
            stfstatus: stfdetails.status ?? 1,
            gender: stfdetails.gender || '',
            position: matchedPos?.id || '',
        },
    });

    useEffect(() => {
        reset({
            staffid: stfdetails.stf_id || '',
            firstname: stfdetails.fname || '',
            lastname: stfdetails.lname || '',
            phoneno: stfdetails.pno || '',
            stfmail: stfdetails.mail || '',
            username: stfdetails.stfuname || '',
            stfstatus: stfdetails.status ?? 1,
            gender: stfdetails.gender || '',
            position:  matchedPos?.id  || '',
        });
    }, [stfdetails, reset]);

    const insertupdate = async (data, token) => {
        try {
            const res = await upstaffdata(data, token);
            settoastdata(res.data);
        } catch (error) {
            console.error(error);
            const apiErrors = error?.response?.data?.errors;
            if (apiErrors && typeof apiErrors === 'object') {
                Object.entries(apiErrors).forEach(([key, msg]) => {
                    setError(key, { type: 'manual', message: msg });
                });
            }
            toast.error("Enter details correctly");
        }
    }

    const onSubmit = async (data) => {
        const fullData = {
            ...data,
            positiondata: stfdetails.position || [],
            stfrole: stfdetails.stfrole || '',
        };
        await insertupdate(fullData, token);
        setTimeout(() => {
            closeModal();
        }, 2000);
    }

    useEffect(() => {
        if (showtoast === 'Inserted') {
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
                    <Modal.Title>Staff Details</Modal.Title>
                </Modal.Header>

                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Modal.Body id="staffdetails">
                        <div className="modal-body">
                            <div className="row">
                                <input type="hidden" {...register('staffid')} />

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>First Name</label>
                                        <input
                                            type="text"

                                            {...register('firstname')}
                                            className="form-control"
                                            placeholder="Enter first name"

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

                                            {...register("lastname")}
                                            className="form-control"
                                            placeholder="Enter last name"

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
                                        <label>Phone no.</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter Phone No"
                                            {...register('phoneno')}

                                        />
                                        {errors.phoneno && (
                                            <span className="text-danger">
                                                <p>{errors.phoneno?.message}</p>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            placeholder="Enter staff mail"
                                            {...register('stfmail')}
                                        />
                                        {errors.stfmail && (
                                            <span className="text-danger">
                                                <p>{errors.stfmail?.message}</p>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Username</label>
                                        <input
                                            type="text"
                                            name="username"
                                            className="form-control"
                                            placeholder="Enter Username"
                                            {...register('username')}

                                        />
                                        {errors.username && (
                                            <span className="text-danger">
                                                <p>{errors.username?.message}</p>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Select Position</label>
                                        <select
                                            className="form-control form-control-sm"
                                            {...register('position')}>
                                            <option value="0">Select Position</option>
                                            {Array.isArray(stfdetails.position) && stfdetails.position.map((pos) => (
                                                <option key={pos.id} value={pos.id}>
                                                    {pos.role_name}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.position && (
                                            <span className="text-danger">
                                                <p>{errors.position?.message}</p>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="sidebyside">
                                        <label>Status</label>
                                        <Controller
                                            name="stfstatus"
                                            control={control}
                                            render={({ field }) => (
                                                <input
                                                    type="checkbox"
                                                    {...field}
                                                    checked={field.value === 1}
                                                    onChange={(e) => field.onChange(e.target.checked ? 1 : 0)}
                                                />
                                            )}
                                        />
                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Gender</label>
                                        <div className="center">
                                            {['M', 'F', 'O'].map((g) => (
                                                <label key={g} style={{ marginRight: '15px' }}>
                                                    <input
                                                        type="radio"
                                                        value={g}
                                                        {...register('gender')}
                                                        checked={watch('gender') === g}
                                                    />
                                                    {g === 'M' ? 'Male' : g === 'F' ? 'Female' : 'Other'}
                                                </label>
                                            ))}
                                            <p className="text-danger">{errors.gender?.message}</p>
                                        </div>
                                    </div>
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

export default StaffModel