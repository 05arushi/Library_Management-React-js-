import React, { useState, useEffect } from 'react';
import { Tooltip, OverlayTrigger, Button } from 'react-bootstrap';
import axios from 'axios';
import SubjectModel from './SubjectModel';
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { subjectdata, submodel, delsubdata } from '../utils/authapi';

function Subject() {

  useEffect(() => {
    document.title = "Subject - Library Management System";
  }, []);

  const [subdata, setsubjectdata] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subdetails, setsubdetails] = useState([]);
  const closeModel = () => setIsModalOpen(false);
  const [delsubject, setdelsubject] = useState(false);

  const token = useSelector(state => state.auth.token);

  const fetchData = async (token) => {

    try {
      const res = await subjectdata(token);
      if (res.data && Array.isArray(res.data)) {
        setsubjectdata(res.data);
      } else {
        console.error("Expected an array in response, but got:", res.data);
        setsubjectdata([]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getmodel = async (id, token) => {
    try {
      const res = await submodel(id, token);
      setsubdetails(res.data);
      setIsModalOpen(true);
      console.log(res);
    } catch (error) {
      console.error(error);
    }
  }

  const deletesubject = async (id, token) => {
    try {
      const res = await delsubdata(id, token);
      setdelsubject(res.data);
      if (res.data == false) {
        toast.error("Subject cannot be deleted");
      } else if (res.data == true) {
        toast.success("delete succesfully");
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchData(token);
  }, [isModalOpen, delsubject]);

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
              <span>All Subjects</span>
            </h2>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header">
              <h6>
                Subject List
                <OverlayTrigger
                  placement="top"
                  overlay={
                    <Tooltip id="tooltip-help">
                      Displays Subject to which a Book belongs. Update status and edit subjects of the books.
                    </Tooltip>
                  }>
                  <i className="material-icons custom-tooltip">help</i>
                </OverlayTrigger>
              </h6>
              <div className="btn-box rightItems">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => getmodel(0, token)}>
                  <i className="material-icons">add</i>
                  Add New
                </button>
              </div>
            </div>

            <div className="card-body">
              <div className="row">
                <div className="col-lg-12">
                  <div className="table-responsive table-verticalScrolled">
                    <table className="table table-bordered">
                      <thead>
                        <tr>
                          <th>Category</th>
                          <th>Subjects</th>
                          <th className="text-end">Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {subdata.map((sub) => (
                          <tr key={sub.sub_id}>
                            <td>{sub.catname}</td>
                            <td>{sub.subname}</td>
                            <td>
                              <div className="action-btns">
                                <button
                                  type="button"
                                  className="btn btn-sm iconBtn btn-primary"
                                  onClick={() => getmodel(sub.sub_id, token)}>
                                  <i className="material-icons">edit</i>
                                </button>

                                <button
                                  type="button"
                                  className="btn btn-sm iconBtn btn-danger"
                                  onClick={() => deletesubject(sub.sub_id, token)}>
                                  <i className="material-icons">delete</i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <SubjectModel
          isOpen={isModalOpen}
          closeModal={closeModel}
          subdetails={subdetails}
        />)}
    </>
  )

}


export default Subject