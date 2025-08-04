import React, { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { returnbk, getissuebkdata, issuesuggestions } from '../utils/authapi';

function Issuebook() {

    useEffect(() => {
        document.title = "IssueBook - Library Management System";
    }, []);

    const uid = useSelector(state => state.auth.userProfile?.id);
    const token = useSelector(state => state.auth.token);

    const [Issuebookdata, SetIssuebookdata] = useState([]);
    const [Bookreturned, SetBookreturned] = useState();

    const returnbook = async (id, token) => {
        try {
            const res = await returnbk(id, token);
            console.log(res.data);
            if (res.data.status === 'success') {
                toast.success("Book Returned");
            } else if (res.data.status == 'error') {
                toast.error("Book cann't be returned");
            }
            SetBookreturned(res.data);
        } catch (Error) {
            console.log(Error)
        }
    }

    const suggestions = async (selectopt, uid, token) => {
        const fdata = {
            uid, selectopt
        }
        try {
            const res = await issuesuggestions(fdata, token);
            console.log("suggetsiion data", res.data);
            SetIssuebookdata(res.data);
        } catch (error) {
            console.error(error);
        }
    }

    const fetchdata = async (uid, token, tech = 'laravel') => {
        try {
            const res = await getissuebkdata(uid, token, tech);
            console.log("issued book data", res.data);
            SetIssuebookdata(res.data);
        } catch (Error) {
            console.error(Error);
        }
    }

    useEffect(() => {
        fetchdata(uid, token);
    }, [Bookreturned])


    return (
        <>
            <Toaster position="top-right" />

            <div className="row">
                <div className="col-lg-12">
                    <div className="pageTitle">
                        <h2>
                            <div className="TitleIcon">
                                <i className="material-icons">article</i>
                            </div>
                            <span>Book History</span>
                        </h2>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-12">
                    <div className="card">
                        <div className="card-header">
                            <h6>
                                Books List
                                <OverlayTrigger
                                    placement="top"
                                    overlay={
                                        <Tooltip id="tooltip-help">
                                            Displays Book list to which a Book that are issued to the student.
                                        </Tooltip>
                                    }>
                                    <i className="material-icons custom-tooltip">help</i>
                                </OverlayTrigger>
                            </h6>
                            <div className="btn-box rightItems">
                                <div className="custom-select">
                                    <select
                                        className="form-control"
                                        id="showbooks"
                                        name="status"
                                        onChange={(e) => suggestions(e.target.value, uid, token)}
                                    >
                                        <option value="issuebk" defaultValue>
                                            Issued Books
                                        </option>
                                        <option value="returnbk">Returned Books</option>
                                        <option value="rejectedbk">Rejected Requests</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="card-body">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="table-responsive table-verticalScrolled">
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    {Issuebookdata && Issuebookdata.columns && Issuebookdata.columns.length > 0 && (
                                                        Issuebookdata.columns.map((col, index) => (
                                                            <th key={index}>{col}</th>
                                                        ))
                                                    )}
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {Issuebookdata && Issuebookdata.data && Issuebookdata.data.length > 0 ? (
                                                    Issuebookdata.data.map((row) => (
                                                        <tr key={row.id}>
                                                            {'book_name' in row ? <td>{row.book_name}</td> : null}

                                                            {/* Book Publisher */}
                                                            {'book_pub' in row ? <td>{row.book_pub}</td> : null}

                                                            {/* Book Author */}
                                                            {'book_author' in row ? <td>{row.book_author}</td> : null}

                                                            {/* Issue Date */}
                                                            {'issue_date' in row ? <td>{row.issue_date}</td> : null}

                                                            {/* Return Date */}
                                                            {'return_date' in row ? <td>{row.return_date}</td> : null}

                                                            {/* Status (button) */}
                                                            {'status' in row ? (
                                                                <td>
                                                                    <div className="action-btns">
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-danger"
                                                                            onClick={() => returnbook(row.req_id, token)}
                                                                        >
                                                                            Return
                                                                        </button>
                                                                    </div>
                                                                </td>
                                                            ) : null}
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="4" className="text-center">No request available</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Issuebook