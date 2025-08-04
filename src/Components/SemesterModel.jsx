import React, { useState, useEffect, useRef } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { Modal, Button, Form } from 'react-bootstrap';
import Select from 'react-select';
import { useSelector } from 'react-redux';
import { getSemester, dynamicsemester, upsemesterdata } from '../utils/authapi';
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { semesterSchema } from '../utils/validation';

function SemesterModel({ isOpen, closeModal, semdetails }) {
  useEffect(() => {
    console.log("semester details are:",semdetails);
  }, [semdetails])
  

  const [semList, setSemList] = useState([]);
  const [showtoast, settoastdata] = useState('');
  const isFirstRun = useRef(true);

  const token = useSelector(state => state.auth.token);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    watch,
    setError,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(semesterSchema),
    defaultValues: {
      semid: semdetails.semid || 0,
      coursename: semdetails.selcourseid || '',
      semnum: semdetails.semnum || 0,
      totalcat: semdetails.maxcat || 0,
      catoptions: semdetails.catids || []
    }
  });



  const selectedCourseId = watch('coursename');
  const maxcat = watch('totalcat');
  const courseList = semdetails.courselist || [];
  const catOptionsRaw = semdetails.catdata || [];

  const catOptions = catOptionsRaw.map(catopt => ({ value: catopt.id, label: catopt.catname }));

  useEffect(() => {
    if (semdetails.semid > 0 && semdetails.catids?.length > 0 && catOptions.length > 0) {
      console.log
      setValue('catoptions', semdetails.catids);
    }
  }, [catOptions, semdetails.catids, setValue]);

  useEffect(() => {
    console.log('outside')
    if (selectedCourseId && semdetails.semid == 0) {
     console.log('inside')
      getSemester(selectedCourseId, token)
        .then(res => setSemList(res.data))
        .catch(console.error);
    }
  }, [selectedCourseId, token]);
  console.log(semList,'semmmm')
  useEffect(() => {
    if (semdetails.semid > 0 && selectedCourseId && isFirstRun.current) {
      dynamicsemester(selectedCourseId, token)
        .then(res => setSemList(res.data))
        .catch(console.error);
      isFirstRun.current = false;
    }
  }, [semdetails.semid, selectedCourseId, token]);

  useEffect(() => {
    if (semdetails.semnum) {
      console.log("semdetails.semnum=", Number(semdetails.semnum))
    }
  }, [semdetails.semnum, setValue]);

  const updateinsert = async (data, token) => {
    try {
      const res = await upsemesterdata(data, token);
      settoastdata(res.data.status);
    } catch (error) {
      console.error(error);
      settoastdata('error');
      if (error.response && error.response.data.errors) {
        Object.entries(error.response.data.errors).forEach(([key, msg]) => {
          setError(key, { type: 'manual', message: msg });
        });
        toast.error("Enter details correctly");
      }
    }
  }


  const onSubmit = async (data) => {
    await updateinsert(data, token);
    setTimeout(() => {
      closeModal();
    }, 1500);
  }

  useEffect(() => {
    if (showtoast === 'Inserted') {
      toast.success("Data added successfully");
    } else if (showtoast === 'Updated') {
      toast.success("Update Successful");
    } else if (showtoast === 'error') {
      toast.error("An error occurred");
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
          <Modal.Title>Semester Information</Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Modal.Body id="semdetails">
            <div className="modal-body">
              <div className="row">
                <input type="hidden" {...register('semid')} />

                <div className="col-lg-6 col-md-6 col-12">
                  <div className="form-group">
                    <label>Select Course </label>

                    <select
                      className="form-control form-control-sm"
                      {...register('coursename')}
                      value={watch('coursename') || ''}
                      onChange={(e) => {
                        setValue('coursename', e.target.value);
                        getSemester(e.target.value, token).then(res => setSemList(res.data));
                      }}
                    >
                      <option value="0" >Select course</option>
                      {courseList.map((clist) => (
                        <option key={clist.id} value={clist.id}>
                          {clist.course_abb}
                        </option>
                      ))}
                    </select>
                    {errors.coursename && (
                      <span className="text-danger">
                        <p>{errors.coursename?.message}</p>
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-lg-6 col-md-6 col-12">
                  <div className="form-group">
                    <label>Select Semester</label>
                    <select
                      className="form-control form-control-sm"
                      {...register('semnum')}
                      value={watch('semnum') || ''}
                      onChange={(e) => {
                        setValue('semnum', e.target.value);
                      }}
                    >
                      <option value="">Select semester</option>
                      {semList && semList.map(sem => (
                        <option key={sem.id} value={sem.id}>
                          {sem.name}
                        </option>
                      ))}
                    </select>

                    {errors.semnum && (
                      <span className="text-danger">
                        <p>{errors.semnum?.message}</p>
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-lg-6 col-md-6 col-12">
                  <div className="form-group">
                    <label>Minimum Category</label>

                    <input
                      type="number"
                      className="form-control"
                      placeholder="Enter maximum category"
                      {...register('totalcat')}
                      value={watch('totalcat') || ''}
                      onChange={(e) => setValue('totalcat', Number(e.target.value))}
                    />
                    {errors.totalcat && (
                      <span className="text-danger">
                        <p>{errors.totalcat?.message}</p>
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-lg-6 col-md-6 col-12">
                  <div className="form-group">
                    <label>Select Categories</label>

                    <Controller
                      name="catoptions"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          isMulti
                          options={catOptions}
                          value={catOptions.filter(opt =>
                            field.value.includes(opt.value)
                          )}
                          onChange={(selected) => {
                            if (selected.length <= maxcat) {
                              field.onChange(selected.map(opt => opt.value));
                            } else {
                              toast.error(`You can select max ${maxcat} categories`);
                            }
                          }}
                          classNamePrefix="select"
                          placeholder="Select categories"
                          menuPortalTarget={document.body}
                          styles={{
                            menuPortal: base => ({ ...base, zIndex: 9999 }),
                            menu: base => ({ ...base, maxHeight: 250, overflowY: 'auto' })
                          }}
                        />
                      )}
                    />
                    {errors.catoptions && (
                      <span className="text-danger">
                        <p>{errors.catoptions?.message}</p>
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

export default SemesterModel;
