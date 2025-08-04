import React from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

function RequestedbookModel({ isOpen, closeModal, bookDetails }) {
    
  if (!isOpen) return null;

  return (
   <>
     <Modal
      show={isOpen}
      onHide={closeModal}
      size="lg"
      centered>
      <Modal.Header closeButton>
        <Modal.Title>Requested Book Info</Modal.Title>
      </Modal.Header>

      <Modal.Body id="bookdetails">
        <Form id="bookdetailsform">
          <div className="modal-body">
            <div className="row">
              {/* Hidden fields for IDs */}
              <input type="hidden" name="reqbookid" id="reqbookid" value={bookDetails.reqbookid} />
              <input type="hidden" name="bookid" id="bookid" value={bookDetails.bookid} />

              <h4 className="model-header">Student Details</h4>

              <div className="col-lg-6 col-md-6 col-12">
                <div className="form-group">
                  <Form.Label><b>Student Name</b></Form.Label>
                  <p>{bookDetails.first_name} {bookDetails.last_name}</p>
                </div>
              </div>

              <div className="col-lg-6 col-md-6 col-12">
                <div className="form-group">
                  <Form.Label><b>Student EnrollmentID</b></Form.Label>
                  <p>{bookDetails.enrollment_id}</p>
                </div>
              </div>

              <h4 className="model-header">Book Details</h4>

              <div className="col-lg-6 col-md-6 col-12 border">
                <div className="form-group">
                  <Form.Label><b>Book Name</b> (Avl.Quantity: {bookDetails.book_quantity})</Form.Label>
                  <p>{bookDetails.book_name}</p>
                </div>
              </div>

              <div className="col-lg-6 col-md-6 col-12 border">
                <div className="form-group">
                  <Form.Label><b>Course</b></Form.Label>
                  <p>{bookDetails.course_name}</p>
                </div>
              </div>

              <div className="col-lg-6 col-md-6 col-12 border">
                <div className="form-group">
                  <Form.Label><b>Category</b></Form.Label>
                  <p>{bookDetails.catname}</p>
                </div>
              </div>

              <div className="col-lg-6 col-md-6 col-12 border">
                <div className="form-group">
                  <Form.Label><b>Subject</b></Form.Label>
                  <p>{bookDetails.sub_name}</p>
                </div>
              </div>

              <div className="col-lg-6 col-md-6 col-12 border">
                <div className="form-group">
                  <Form.Label><b>Publisher</b></Form.Label>
                  <p>{bookDetails.book_pub}</p>
                </div>
              </div>

              <div className="col-lg-6 col-md-6 col-12 border">
                <div className="form-group">
                  <Form.Label><b>Author</b></Form.Label>
                  <p>{bookDetails.book_author}</p>
                </div>
              </div>
            </div>
          </div>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="primary" onClick={closeModal}>
          Alloted
        </Button>
      </Modal.Footer>
    </Modal>
  </>
  )
}

export default RequestedbookModel