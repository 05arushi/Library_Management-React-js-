import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { profiledt, changepass, homeapi, upprofile } from '../utils/authapi';
import toast, { Toaster } from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { setUser } from '../redux/slice/authSlice';
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { profileSchema } from '../utils/validation';

function Profile() {

  useEffect(() => {
    document.title = "Profile - Library Management System";
  }, []);

  const dispatch = useDispatch();
  const udata = useSelector(state => state.auth?.userProfile);
  //console.log("udata is:",udata);
  const urole = useSelector(state => state.auth?.userProfile?.position);
  const uid = useSelector(state => state.auth?.userProfile?.id);
  const token = useSelector(state => state.auth.token);

  const [profiledata, setprofileData] = useState(null);
  const [showtoast, setshowtoast] = useState('');
  const [course, setcourse] = useState('');

  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      id: uid,
      fname: "",
      lname: "",
      email: "",
      image: null
    },
  });


  const fetchData = async () => {
    try {
      const res = await profiledt(uid, token);
      setprofileData(res.data.myprofile);
      reset({
        fname: res.data.myprofile.first_name || '',
        lname: res.data.myprofile.last_name || '',
        email: res.data.myprofile.email || '',
        image: null
      });
      const apires = await homeapi({ urole, uid }, token);
      setcourse(apires.data.course);
    } catch (error) {
      console.log(error);
    }
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append('id', uid);
      formData.append('fname', data.fname);
      formData.append('lname', data.lname);
      formData.append('email', data.email);
      if (data.image) {
        formData.append('image', data.image);
      }
      const res = await upprofile(formData, token);
      if (res.status === 200) {
        toast.success("Profile updated successfully");
        dispatch(setUser(res.data.user));
      } else {
        toast.error("Failed to update profile");
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred");
    }
  };


  const reqlink = async () => {
    try {
      const res = await changepass(uid, token, 'react');
      console.log(res);
      setshowtoast(res.data);
      if (res.data.status == 404) {
        toast.success("Error occured");
      } else if (res.data.status == 200) {
        toast.error("Request send");
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData(uid, token);
  }, [uid, token]);



  return (
    <>
      <Toaster position="top-right" />
      <div className="row">
        <div className="col-lg-12">
          <div className="pageTitle">
            <h2>
              <div className="TitleIcon">
                <i className="material-icons">manage_accounts</i>
              </div>
              <span>Profile Setting</span>
            </h2>
          </div>
        </div>
      </div>


      <form className="card" onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="card-header"><h6>Account Settings</h6></div>
        <div className="card-body">
          <div className="row">
            {/* First Name */}
            <div className="col-lg-6 col-md-6 col-12">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  {...register('fname')}
                  className="form-control"
                  placeholder="Enter First Name"
                  readOnly={urole === 'student'}
                />
                <p className="text-danger">{errors.fname?.message}</p>
              </div>
            </div>

            {/* Last Name */}
            <div className="col-lg-6 col-md-6 col-12">
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  {...register('lname')}
                  className="form-control"
                  placeholder="Enter Last Name"
                  readOnly={urole === 'student'}
                />
                <p className="text-danger">{errors.lname?.message}</p>
              </div>
            </div>

            {/* Enrollment ID (student only) */}
            {urole === 'student' && (
              <div className="col-lg-6 col-md-6 col-12">
                <div className="form-group">
                  <label>Enrollment Id</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profiledata?.enrollment_id || ''}
                    readOnly
                  />
                </div>
              </div>
            )}

            {/* Course (student only) */}
            {urole === 'student' && (
              <div className="col-lg-6 col-md-6 col-12">
                <div className="form-group">
                  <label>Course</label>
                  <input
                    type="text"
                    className="form-control"
                    value={course || ''}
                    readOnly
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="col-lg-6 col-md-6 col-12">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  {...register('email')}
                  className="form-control"
                  placeholder="Enter Email"
                  readOnly={urole === 'student'}
                />
                <p className="text-danger">{errors.email?.message}</p>
              </div>
            </div>

            {/* Phone No (student only) */}
            {urole === 'student' ? (
              <div className="col-lg-6 col-md-6 col-12">
                <div className="form-group">
                  <label>Phone No</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profiledata?.phone_no || ''}
                    readOnly
                  />
                </div>
              </div>
            ) : (
              <div className="col-lg-6 col-md-6 col-12">
                <div className="form-group">
                  <label>Upload Image</label>
                  <Controller
                    name="image"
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
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="col-lg-12">
              <div className="btn-box">
                {urole === 'student' ? (
                  <button type="button" className="btn btn-primary" onClick={reqlink}>
                    Change Password
                  </button>
                ) : (
                  <>
                    <button type="submit" className="btn btn-primary">Save</button>
                    <button type="button" className="btn btn-outline-primary" onClick={() => fetchData()}>Cancel</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  )
}

export default Profile