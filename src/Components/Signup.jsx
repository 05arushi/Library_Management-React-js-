import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '../utils/validation';

function Signup() {

  useEffect(() => {
    document.title = "Signup - Library Management System";
  }, []);

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [repeatPasswordVisible, setRepeatPasswordVisible] = useState(false);
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const toggleRepeatPasswordVisibility = () => {
    setRepeatPasswordVisible(!repeatPasswordVisible);
  };

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: yupResolver(registerSchema) });

  function onSubmit(data) {
    console.log("formdata is:", data);
    signup(data);
  }

  async function signup(formdata) {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    try {
      const response = await axios.post(`${backendUrl}/api/signup`, formdata);
      console.log("signup response:", response.data);
      if (response.data.errors) {
        Object.entries(response.data.errors).forEach(([key, msg]) => {
          setError(key, { type: 'manual', message: msg });
        });
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Signup error:', error.response.data.errors);
      Object.entries(error.response.data?.errors).forEach(([key, msg]) => {
        setError(key, { type: 'manual', message: msg });
      });
    }
  }

  return (
    <>
      <section className="login-wraper" style={{
        background: 'url(/img/lib_bg.jpg) center no-repeat', backgroundSize: 'cover',
        height: '100vh', width: '100%'
      }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-5 col-lg-6 col-md-9 col-12">
              <div className="loginInfo">
                <div className="brandLogo">
                  <img src="src/img/books.gif" alt="Logo" />
                </div>

                <div className="loginTitle">
                  <h4>Welcome back!</h4>
                  <p>Your gateway of knowledge and imagination</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>

                  <div className='row'>
                    <div className="form-group col-md-6">
                      <label>First Name</label>
                      <div className="IconInput">
                        <input
                          className="form-control"
                          placeholder="Enter Firstname"
                          {...register("fname")} />
                        <i className="material-icons">person</i>
                      </div>
                      <span className="text-danger">
                        {errors.fname && <p>{errors.fname?.message}</p>}
                      </span>
                    </div>

                    <div className="form-group col-md-6">
                      <label>Last Name</label>
                      <div className="IconInput">
                        <input
                          className="form-control"
                          placeholder="Enter Lastname"
                          {...register("lname")} />
                        <i className="material-icons">person</i>
                      </div>
                      <span className="text-danger">
                        {errors.lname && <p>{errors.lname?.message}</p>}
                      </span>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>UserName</label>
                    <div className="IconInput">
                      <input
                        className="form-control"
                        placeholder="Enter Username"
                        {...register("username")} />
                      <i className="material-icons">person</i>
                    </div>
                    <span className="text-danger">
                      {errors.username && <p>{errors.username?.message}</p>}
                    </span>
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <div className="IconInput">
                      <input
                        className="form-control"
                        placeholder="Enter Email"
                        {...register("email")} />
                      <i className="material-icons">mail</i>
                    </div>
                    <span className="text-danger">
                      {errors.email && <p>{errors.email?.message}</p>}
                    </span>
                  </div>

                  <div className="form-group">
                    <label>Phone No.</label>
                    <div className="IconInput">
                      <input
                        className="form-control"
                        placeholder="Enter Phoneno"
                        {...register("phoneno")} />
                      <i className="material-icons">phone</i>
                    </div>
                    <span className="text-danger">
                      {errors.phoneno && <p>{errors.phoneno?.message}</p>}
                    </span>
                  </div>

                  <div className='row'>
                    <div className="form-group col-md-6">
                      <label>Password</label>
                      <div className="IconInput">
                        <input
                          className="form-control"
                          type={passwordVisible ? 'text' : 'password'}
                          placeholder="Enter Password"
                          {...register("password")} />

                        <i className="material-icons pswd-show" onClick={togglePasswordVisibility}
                          style={{ display: passwordVisible ? 'none' : 'block' }}>
                          visibility
                        </i>
                        <i className="material-icons pswd-hide" onClick={togglePasswordVisibility}
                          style={{ display: passwordVisible ? 'block' : 'none' }}>
                          visibility_off
                        </i>
                      </div>
                      <span className="text-danger">
                        {errors.password && <p>{errors.password?.message}</p>}
                      </span>
                    </div>

                    <div className="form-group col-md-6">
                      <label>Repeat Password</label>
                      <div className="IconInput">
                        <input
                          className="form-control"
                          type={repeatPasswordVisible ? 'text' : 'password'}
                          placeholder="Enter Password"
                          {...register("reppassword")} />
                        <i className="material-icons pswd-show" onClick={toggleRepeatPasswordVisibility}
                          style={{ display: repeatPasswordVisible ? 'none' : 'block' }}>
                          visibility
                        </i>
                        <i className="material-icons pswd-hide" onClick={toggleRepeatPasswordVisibility}
                          style={{ display: repeatPasswordVisible ? 'block' : 'none' }}>
                          visibility_off
                        </i>
                      </div>
                      <span className="text-danger">
                        {errors.reppassword && <p>{errors.reppassword?.message}</p>}
                      </span>
                    </div>
                  </div>

                  <div className="loginBtn">
                    <button type="submit" className="btn btn-primary">
                      Signup
                    </button>
                  </div>

                  <p style={{ paddingTop: '20px', textAlign: 'center' }}>Already a user? <Link to="/">Click Here!</Link></p>
                </form>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Signup