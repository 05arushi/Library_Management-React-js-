import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { upsubdata } from '../utils/authapi';
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { subjectSchema } from '../utils/validation';

function SubjectModel({ isOpen, closeModal, subdetails }) {

  const token = useSelector(state => state.auth.token);
  if (!isOpen) return null;

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(subjectSchema),
    defaultValues: {
      subid: subdetails.subid || 0,
      subcat: subdetails.catdata?.id || 0,
      subname: subdetails.subdata?.sub_name || ''
    }
  });

  const [showtoast, settoastdata] = useState('');

  const catlist = subdetails.catlist || [];

  const updatesubject = async (data, token) => {
    try {
      const res = await upsubdata(data, token);
      settoastdata(res.data);
    } catch (error) {
      settoastdata('error');
      if (error.response && error.response.data.errors) {
        Object.entries(error.response.data?.errors).forEach(([key, msg]) => {
          setError(key, { type: 'manual', message: msg });
        });
      }
      console.error(error);
    }
  }

  const onSubmit = async (data) => {
    await updatesubject(data, token);
    setTimeout(() => {
      closeModal();
    }, 1500);
  }

  useEffect(() => {
    if (isOpen && subdetails) {
      reset({
        subid: subdetails.subid || 0,
        subcat: subdetails.catdata?.id || 0,
        subname: subdetails.subdata?.sub_name || ''
      });
    }
  }, [isOpen, subdetails, reset]);

  useEffect(() => {
    if (showtoast == 'inserted') {
      toast.success("Subject added successfully");
    } else if (showtoast == 'updated') {
      toast.success("Subject details updated successfully");
    } else if (showtoast == 'error') {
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
          <Modal.Title>Subject Information</Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Modal.Body id="subjectdetails">
            <div className="modal-body">
              <div className="row">
                <input type="hidden" {...register('subid')} />

                <div className="col-lg-6 col-md-6 col-12">
                  <div className="form-group">
                    <label>Select Category</label>
                    <select
                      className="form-control form-control-sm"
                      {...register('subcat')}
                    >
                      <option value="0">Select category</option>
                      {catlist && catlist.map((clist) => (
                        <option key={clist.id} value={clist.id}>
                          {clist.catname}
                        </option>
                      ))}
                    </select>
                    {errors.subcat && (
                      <span className="text-danger">
                        <p>{errors.subcat?.message}</p>
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-lg-6 col-md-6 col-12">
                  <div className="form-group">
                    <label>Enter Subject</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Subject"
                      {...register('subname')}
                    />
                    {errors.subname && (
                      <span className="text-danger">
                        <p>{errors.subname?.message}</p>
                      </span>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </Modal.Body>

          <Modal.Footer>
            <Button type="submit" variant="primary">
              Submit
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  )
}

export default SubjectModel