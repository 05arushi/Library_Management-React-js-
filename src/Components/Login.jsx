import React, { useState,useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser, setIsAuthenticated, setToken } from '../redux/slice/authSlice';
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../utils/validation';

function Login() {

  useEffect(() => {
    document.title = "Login - Library Management System";
  }, []);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: yupResolver(loginSchema) });

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const onSubmit = (data) => {
    login(data);
  };

  async function login(formdata) {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    try {
      const response = await axios.post(`${backendUrl}/api/logindata`, formdata);
      console.log(response, 'resppp')
      if (response.status == 200) {
        console.log("login response:", response.data);
        //setting the acess_token that persist in the browser
        const token = response.data.access_token;
        localStorage.setItem("access_token", token);
        //settingimg the data into the store slice
        dispatch(setToken(response.data.access_token));
        dispatch(setIsAuthenticated(true));
        dispatch(setUser(response.data.user));
        //after successful login it will redirect to all the other pages of the website
        navigate('/app');
      } else {
        //setting the error in the login
        Object.entries(response.data?.errors).forEach(([key, msg]) => {
          setError(key, { type: 'manual', message: msg });
        });
      }
    } catch (error) {
      console.error('Login error:', error.response.data.errors);
      Object.entries(error.response.data?.errors).forEach(([key, msg]) => {
        setError(key, { type: 'manual', message: msg });
      });
    }
  }


  return (
    <>
      <section className="login-wraper" style={{
        background: 'url(/img/lib_bg.jpg) center no-repeat', backgroundSize: 'cover',
        height: "100vh", width: "100%"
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
                  <h3>SignIn</h3>
                  <p>Happy to see you again!</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="form-group">
                    <label>Enrollment Id / Username</label>
                    <div className="IconInput">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Userid"
                        {...register('loginid')}
                        autoComplete="current-loginid"
                      />
                      <i className="material-icons">person</i>
                    </div>
                    <span className="text-danger">
                      {errors.loginid && <p>{errors.loginid?.message}</p>}
                    </span>
                  </div>

                  <div className="form-group">
                    <label>Password</label>
                    <div className="IconInput">
                      <input type={passwordVisible ? 'text' : 'password'}
                        className="form-control"
                        placeholder="Enter Password"
                        {...register('password')}
                        autoComplete="current-password" />
                      <i className="material-icons pswd-show"
                        onClick={togglePasswordVisibility}
                        style={{ display: passwordVisible ? 'none' : 'block' }}>
                        visibility
                      </i>
                      <i className="material-icons pswd-hide"
                        onClick={togglePasswordVisibility}
                        style={{ display: passwordVisible ? 'block' : 'none' }}
                      >
                        visibility_off
                      </i>
                    </div>
                    <span className="text-danger">
                      {errors.password && <p>{errors.password?.message}</p>}
                    </span>
                  </div>

                  <div className="loginBtn">
                    <button type="submit" className="btn btn-primary">
                      Login
                    </button>
                  </div>

                  <p style={{ paddingTop: '20px', textAlign: 'center' }}>
                    For new Admin <Link to="/signup">Click Here!</Link>
                  </p>
                </form>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Login