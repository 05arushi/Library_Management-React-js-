import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import { passwardChangeSchema } from '../utils/validation';


function Changepassword() {

    const userId = useSelector(state => state.auth.userProfile.id);
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const token = queryParams.get('token');

    const [password, setPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [existsData, setexistsData] = useState('');
    const [showtoast, setshowtoast] = useState(false);

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(passwardChangeSchema),
        context: { isTokenLogin: !userId }
    }
    );

    const toggleVisibility = (type) => {
        if (type === 'current') setShowCurrent(!showCurrent);
        else setShowNew(!showNew);
    };

    const updatePassword = async (data) => {
        const formdata = {
            enrollid: existsData?.enrollment_id,
            studentid: userId,
            newpsw: data.newpsw,
            password: data.password
        };
        console.log(formdata, "formdata");
        const backendUrl = import.meta.env.VITE_BACKEND_URL;
        try {
            const res = await axios.post(`${backendUrl}/api/verifypsw`, formdata);
            console.log(res.data);
            setshowtoast(true);
            if (res.data.sucess) {
                toast.success(res.data.sucess);
            } else if (res.data.error) {
                toast.error(res.data.error);
                Object.entries(response.data?.errors).forEach(([key, msg]) => {
                    setError(key, { type: 'manual', message: msg });
                });
            }
        } catch (error) {
            console.log(error);
            Object.entries(error.response.data?.errors).forEach(([key, msg]) => {
                setError(key, { type: 'manual', message: msg });
            });
        }
    };

    const fetchdata = async (token) => {
        const backendUrl = import.meta.env.VITE_BACKEND_URL;
        try {
            const response = await axios.post(`${backendUrl}/api/changepass`, { token: token });
            console.log(response.data);
            setexistsData(response.data.exitsdata);
        } catch (errors) {
            console.log(errors);
        }
    }

    useEffect(() => {
        if (token) fetchdata(token);
    }, [token]);

    return (
        <>
            <Toaster position="top-right" />
            <div className="login-wraper" style={{
                background: "url('/img/lib_bg.jpg') center no-repeat", backgroundSize: "cover",
                height: "100vh", width: "100%"
            }}>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-xl-5 col-lg-6 col-md-9 col-12">
                            <div className="loginInfo">
                                <div className="brandLogo">
                                    <img src="/img/books.gif" alt="" />
                                </div>
                                {existsData ?
                                    <form onSubmit={handleSubmit(updatePassword)}>
                                        <div id="PasswordChangeSection">
                                            <div className="loginTitle">
                                                <h4>Welcome!</h4>
                                                <p><b>{existsData?.first_name ? existsData?.first_name : userId}</b></p>
                                                <p>Change your Password!</p>
                                            </div>
                                            <input
                                                type="hidden"
                                                name={userId ? "enrollid" : "studentid"}
                                                value={userId || existsData.id} />

                                            {!userId && (
                                                <div className="form-group">
                                                    <label htmlFor="password">Current Password</label>
                                                    <div className="IconInput">
                                                        <input
                                                            type={showCurrent ? "text" : "password"}

                                                            className="form-control"
                                                            placeholder="Enter Current Password"
                                                            {...register('password')}

                                                        />
                                                        <i
                                                            className="material-icons pswd-show"
                                                            onClick={() => toggleVisibility('current')}
                                                            style={{ cursor: 'pointer' }}
                                                        >
                                                            {showCurrent ? 'visibility_off' : 'visibility'}
                                                        </i>
                                                    </div>
                                                    <p className="text-danger">{errors.password?.message}</p>
                                                </div>
                                            )}

                                            <div className="form-group">
                                                <label htmlFor="newpsw">New Password</label>
                                                <div className="IconInput">
                                                    <input
                                                        type={showNew ? "text" : "password"}
                                                        {...register('newpsw')}
                                                        className="form-control"
                                                        placeholder="Enter New Password"
                                                    />
                                                    <i
                                                        className="material-icons pswd-show"
                                                        onClick={() => toggleVisibility('new')}
                                                        style={{ cursor: 'pointer' }}>
                                                        {showNew ? 'visibility_off' : 'visibility'}
                                                    </i>
                                                </div>
                                                <p className="text-danger">{errors.newpsw?.message}</p>
                                            </div>

                                            <div className="loginBtn">
                                                <button type="submit" className="btn btn-primary">
                                                    Change
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                    : <div style={{ textAlign: 'center' }}>
                                        <img src="/img/error.png" alt="" style={{ display: 'inline-block' }} />
                                        <h4><b>Whoops! That's an expired link.</b></h4>
                                        <p>Make another request to get the link</p>
                                    </div>}

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Changepassword