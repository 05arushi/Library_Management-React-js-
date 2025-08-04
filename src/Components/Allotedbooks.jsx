import React, { useEffect, useState } from 'react'
import axios from 'axios'
import RequestedbookModel from './RequestedbookModel';
import { allotbkdata, allotbookmodel } from '../utils/authapi';
import { useSelector } from 'react-redux';

function Allotedbooks() {

  useEffect(() => {
    document.title = "AllotedBooks - Library Management System";
  }, []);

  const [allotbookdata, setallotbooks] = useState([]);
  const [bookDetails, setBookDetails] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const token = useSelector(state => state.auth.token);

  const closeModal = () => setIsModalOpen(false);

  const fetchData = async (token) => {
    try {
      const res = await allotbkdata(token);
      console.log("alloted books are :", res);
      if (res.data && res.data.data && Array.isArray(res.data.data)) {
        setallotbooks(res.data.data);
      } else {
        console.error("Expected an array in response, but got:", res.data);
        setallotbooks([]);
      }
      console.log(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData(token);
  }, []);

  const getModel = async (id, token) => {
    try {
      const res = await allotbookmodel(id, token);
      console.log(res);
      setBookDetails(res.data);
      setIsModalOpen(true);
    } catch (error) {
      console.error(error);
    }
  }


  return (
    <>
      <div className="row">
        <div className="col-lg-12">
          <div className="pageTitle">
            <h2>
              <div className="TitleIcon">
                <i className="material-icons">collections_bookmark</i>
              </div>
              <span>Alloted Books</span>
            </h2>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header">
              <h6>
                Alloted Books List
                <i
                  className="material-icons custom-tooltip"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-custom-class="custom-tooltip"
                  data-bs-title="Displays the Allotted Book to the Students">
                  help
                </i>
              </h6>
            </div>

            <div className="card-body">
              <div className="row">
                <div className="col-lg-12">
                  <div className="table-responsive table-verticalScrolled">
                    <table className="table table-bordered">
                      <thead>
                        <tr>
                          <th>Book Name</th>
                          <th>Student EnrollmentId</th>
                          <th>Course</th>
                          <th>Category</th>
                          <th className="text-end">More Details</th>
                        </tr>
                      </thead>

                      <tbody>
                        {allotbookdata.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="text-center">
                              No available books.
                            </td>
                          </tr>
                        ) : (
                          allotbookdata.map((item) => (
                            <tr key={item.id}>
                              <td>{item.book_name}</td>
                              <td>{item.enrollment_id}</td>
                              <td>{item.course_name}</td>
                              <td>{item.catname}</td>
                              <td>
                                <div className="action-btns">
                                  <button
                                    type="button"
                                    className="btn btn-sm iconBtn btn-primary"
                                    onClick={() => getModel(item.id, token)}>
                                    <i className="material-icons">info</i>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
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

      {isModalOpen && (
        <RequestedbookModel
          isOpen={isModalOpen}
          closeModal={closeModal}
          bookDetails={bookDetails}
        />
      )}
    </>
  )
}

export default Allotedbooks