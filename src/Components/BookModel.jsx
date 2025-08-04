import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { Modal, Button, Form } from 'react-bootstrap';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { booksemopt, bookcatopt, bksuboptions, upbkdata } from '../utils/authapi';
import { useForm, Controller} from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { bookSchema } from '../utils/validation';

function BookModel({ isOpen, closeModal, bookdetails }) {

  const token = useSelector(state => state.auth.token);

  const {
    register,
    watch,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(bookSchema),
    defaultValues: {
      bookid: bookdetails.bookid || 0,
      bookname: bookdetails.bookname || '',
      pubname: bookdetails.pubname || '',
      auname: bookdetails.auname || '',
      quant: bookdetails.bookquant ? bookdetails.bookquant.toString() : '',
      selcourse: bookdetails.selcourse || '',
      selsem: bookdetails.selsem || '',
      selcat: bookdetails.selcat || '',
      selsub: bookdetails.selsub || '',
      imgpath: null,
    }
  });

  const [semesterList, setsemesterList] = useState(bookdetails.tsem || []);
  const [categoryList, setcategoryList] = useState(bookdetails.scat || []);
  const [subjectList, setsubjectList] = useState(bookdetails.sub || []);

  useEffect(() => {
    if (isOpen && bookdetails) {
      reset({
        ...bookdetails,
        quant: bookdetails.bookquant?.toString() || '',
        imgpath: null
      });
    }
  }, [isOpen, reset, bookdetails]);


  const selectedCourse = watch("selcourse");
  const selectedSemester = watch("selsem");
  const selectedCategory = watch("selcat");

  useEffect(() => {
    if (selectedCourse) getselsem(selectedCourse, token);
  }, [selectedCourse]);

  useEffect(() => {
    if (selectedCourse && selectedSemester) getselcat(selectedCourse, selectedSemester, token);
  }, [selectedSemester]);

  useEffect(() => {
    if (selectedCategory) getselsub(selectedCategory, token);
  }, [selectedCategory]);

  const getselsem = async (courseid, token) => {
    try {
      const res = await booksemopt(courseid, token);
      setsemesterList(res.data);
    } catch (errors) {
      console.error(errors);
    }
  }

  const getselcat = async (courseid, semnum, token) => {
    const formdata = {
      courseid, semnum
    }
    try {
      const res = await bookcatopt(formdata, token);
      setcategoryList(res.data);
    } catch (errors) {
      console.error(errors);
    }
  }

  const getselsub = async (catid, token) => {
    try {
      const res = await bksuboptions(catid, token);
      setsubjectList(res.data);
    } catch (errors) {
      console.error(errors);
    }
  }

  const insertupdate = async (data, token) => {
    const formDataToSend = new FormData();
    for (const key in data) {
      formDataToSend.append(key, data[key]);
    }
    try {
      const res = await upbkdata(formDataToSend, token);
      console.log(res.data);
      if (res.data.status === "success") {
        toast.success("data added Successfully");
      } else if (res.data.status === "error") {
        toast.error("oops!Some error occured");
      }
    } catch (error) {
      console.error('Book error:', error.response.data.errors);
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
    }, 1500);
  }


  return (
    <>
      <Toaster position="top-right" />
      <Modal
        show={isOpen}
        onHide={closeModal}
        size="lg"
        centered>
        <Modal.Header closeButton>
          <Modal.Title>Book Details</Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Modal.Body id="bookdetails">
            <div className="modal-body">
              <div className='row'>

                <div className="modal-body">
                  <div className="row">
                    <input type="hidden" {...register("bookid")} />

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="form-group">
                        <label>Book Name</label>
                        <input
                          type="text"
                          name="bookname"
                          className="form-control"
                          placeholder="Enter book name"
                          {...register("bookname")}
                        />
                        {errors.bookname && (
                          <span className="text-danger">
                            <p>{errors.bookname?.message}</p>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="form-group">
                        <label>Select Course</label>
                        <div className="custom-select addData">
                          <select
                            className="form-control form-control-sm"
                            {...register("selcourse")}
                          >
                            <option value="0">Select course</option>
                            {bookdetails.courselist && bookdetails.courselist.map((course) => (
                              <option key={course.id} value={course.id}>
                                {course.course_abb}
                              </option>
                            ))}
                          </select>
                          <a href="/app/courses" target="_blank" rel="noopener noreferrer" className="adjustplus">
                            <i className="material-icons">add_circle</i>
                          </a>
                        </div>
                        {errors.selcourse && (
                          <span className="text-danger">
                            <p>{errors.selcourse?.message}</p>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="form-group">
                        <label>Select Semester</label>
                        <div className="custom-select addData">
                          <select
                            className="form-control form-control-sm"
                            {...register("selsem")}
                          >
                            <option value="0">Select semester</option>
                            {semesterList && semesterList.map((sem) => (
                              <option key={sem.id} value={sem.id}>
                                {sem.name}
                              </option>
                            ))}
                          </select>
                          <a href="/app/semester" target="_blank" className="adjustplus">
                            <i className="material-icons">add_circle</i>
                          </a>
                        </div>
                        {errors.selsem && (
                          <span className="text-danger">
                            <p>{errors.selsem?.message}</p>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="form-group">
                        <label>Select Category</label>
                        <div className="custom-select addData">
                          <select
                            className="form-control form-control-sm"
                            {...register("selcat")}
                          >
                            <option value="0">Select category</option>
                            {categoryList && categoryList.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.name}
                              </option>
                            ))}
                          </select>
                          <a href="/app/bookcategory" target="_blank" className="adjustplus">
                            <i className="material-icons">add_circle</i>
                          </a>
                        </div>
                        {errors.selcat && (
                          <span className="text-danger">
                            <p>{errors.selcat?.message}</p>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="form-group">
                        <label>Select Subject</label>
                        <div className="custom-select addData">
                          <select
                            className="form-control form-control-sm"
                            {...register("selsub")}>
                            <option value="0">Select Subject</option>
                            {subjectList && subjectList.map((sub) => (
                              <option key={sub.id} value={sub.id}>
                                {sub.name}
                              </option>
                            ))}
                          </select>
                          <a href="/app/booksubject" target="_blank" className="adjustplus">
                            <i className="material-icons">add_circle</i>
                          </a>
                        </div>
                        {errors.selsub && (
                          <span className="text-danger">
                            <p>{errors.selsub?.message}</p>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="form-group">
                        <label>Publisher</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter publisher name"
                          {...register("pubname")}
                        />
                        {errors.pubname && (
                          <span className="text-danger">
                            <p>{errors.pubname?.message}</p>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="form-group">
                        <label>Author</label>
                        <input
                          type="text"
                          {...register("auname")}
                          className="form-control"
                          placeholder="Enter author name"
                        />
                        {errors.auname && (
                          <span className="text-danger">
                            <p>{errors.auname?.message}</p>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="form-group">
                        <label>Quantity</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter quantity"
                          {...register("quant")}
                        />
                        {errors.quant && (
                          <span className="text-danger">
                            <p>{errors.quant?.message}</p>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="form-group">
                        <label>Upload Book Image</label>
                        <Controller
                          name="imgpath"
                          control={control}
                          render={({ field }) => (
                            <input
                              type="file"
                              accept="image/*"
                              className="form-control"
                              onChange={(e) => field.onChange(e.target.files[0])}
                            />
                          )}
                        />
                        {/* <input
                          type="file"
                          {...register("imgpath")}
                          accept="image/*"
                          onChange={(e) => setValue("imgpath", e.target.files[0])} /> */}
                        {errors.imgpath && (
                          <span className="text-danger">
                            <p>{errors.imgpath?.message}</p>
                          </span>
                        )}
                      </div>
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

export default BookModel