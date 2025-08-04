import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { upcatdata } from '../utils/authapi';
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { categorySchema } from '../utils/validation';

function CategoryModel({ isOpen, closeModal, catdetails }) {

    if (!isOpen) return null;

    const [showtoast, settoastdata] = useState('');
    const token = useSelector(state => state.auth.token);

    const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(categorySchema),
        defaultValues: {
            catid: 0,
            catname: '',
            catabb: '',
        }
    });

    const updateCategory = async (data, token) => {
        try {
            const res = await upcatdata(data, token);
            settoastdata(res.data.status);
            console.log(res.data.errors);
        } catch (error) {
            console.error(error);
            settoastdata('error');
            if (error.response && error.response.data.errors) {
                Object.entries(error.response.data?.errors).forEach(([key, msg]) => {
                    setError(key, { type: 'manual', message: msg });
                });
            }
        }
    };

    const onSubmit = async (formData) => {
        await updateCategory(formData, token);
        setTimeout(() => {
            closeModal();
        }, 1500);
    };


    useEffect(() => {
        if (showtoast === 'updated') {
            toast.success('Successfully Updated!');
        } else if (showtoast === 'Inserted') {
            toast.success('Successfully Added!');
        } else if (showtoast === 'error') {
            toast.error('Not updated');
        }
    }, [showtoast]);

    //Pre-fill form on open
    useEffect(() => {
        if (isOpen && catdetails) {
            reset({
                catid: catdetails.courseid,
                catname: catdetails.catname,
                catabb: catdetails.catabb,
            });
        }
    }, [isOpen, catdetails, reset]);


    return (
        <>
            <Toaster position="top-right" />
            <Modal
                show={isOpen}
                onHide={closeModal}
                size="lg"
                centered>
                <Modal.Header closeButton>
                    <Modal.Title>Category Information</Modal.Title>
                </Modal.Header>

                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Modal.Body id="categorydetails">
                        <div className="modal-body">
                            <div className="row">
                                <input type="hidden" {...register("catid")} />
                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Category Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter Category name"
                                            {...register("catname")}
                                        />
                                        {errors.catname && (
                                            <p className="text-danger">{errors.catname?.message}</p>
                                        )}

                                    </div>
                                </div>

                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="form-group">
                                        <label>Category Abbreviation</label>
                                         <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter Category abbreviation"
                                            {...register("catabb")}
                                        />
                                        {errors.catabb && (
                                            <span className="text-danger">
                                                <p>{errors.catabb?.message}</p>
                                            </span>
                                        )}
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

export default CategoryModel