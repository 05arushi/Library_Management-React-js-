import React from 'react';
import { Modal,Button,Form } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { cancelbkreq,approvebkreq} from '../utils/authapi';
import  { toast,Toaster }  from 'react-hot-toast';

function BookreqModel({isOpen,closeModal,  bkreq}) {
    
  const token = useSelector(state =>state.auth.token);
  

    const cancelreq =async(reqbk_id,bookid,token)=>{
        const formdata = {
            reqbk_id,bookid
        };
        try{
            const res= await cancelbkreq(formdata,token);
            if(res.data.status === "success"){
                toast.success("Book request cancelled");
            }else if(res.data.status === "error"){
                toast.error("Request cann't be cancelled");
            }
        }catch(errors){
            console.log('errors are',errors);
        }
        setTimeout(() => {
            closeModal();
        }, 1500);
    }

    const approvereq = async(reqbk_id,bookid,token)=>{
        const formdata = {
            reqbk_id,bookid
        };
        try{
            const res= await approvebkreq(formdata,token);
             if(res.data.status === "success"){
                toast.success("Request Approved");
            }else if(res.data.status === "error"){
                toast.error("Request cann't be Approved");
            }

        }catch(errors){
            console.log('errors are',errors);
        }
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
        <Modal.Title>Requested Book Info</Modal.Title>
      </Modal.Header>

      <Modal.Body id="bookdetails">
        <Form id="bookdetailsform">
         <div className="modal-body">
        <div className="row">
          <input type="hidden" name="reqbookid" id="reqbookid" value={bkreq?.req_id} />
          <input type="hidden" name="bookid" id="bookid" value={bkreq?.id} />
          <input type="hidden" name="role" id="role" value={bkreq?.role} />

          <h4 className="model-header">User Details</h4>

          <div className="col-lg-6 col-md-6 col-12">
            <div className="form-group">
              <label><b>User Name</b></label>
              <p>{bkreq?.first_name} {bkreq?.last_name}</p>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-12">
            <div className="form-group">
              <label><b>Student EnrollmentID/Staff Username</b></label>
              <p>{bkreq?.usrid}</p>
            </div>
          </div>

          <h4 className="model-header">Book Details</h4>

          <div className="col-lg-6 col-md-6 col-12 border">
            <div className="form-group">
              <label>
                <b>Book Name</b> (Avl.Quantity: {bkreq?.book_quantity})
              </label>
              <p>{bkreq?.book_name}</p>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-12 border">
            <div className="form-group">
              <label><b>Course</b></label>
              <p>{bkreq?.course_name}</p>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-12 border">
            <div className="form-group">
              <label><b>Category</b></label>
              <p>{bkreq?.catname}</p>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-12 border">
            <div className="form-group">
              <label><b>Subject</b></label>
              <p>{bkreq?.sub_name}</p>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-12 border">
            <div className="form-group">
              <label><b>Publisher</b></label>
              <p>{bkreq?.book_pub}</p>
            </div>
          </div>

          <div className="col-lg-6 col-md-6 col-12 border">
            <div className="form-group">
              <label><b>Author</b></label>
              <p>{bkreq?.book_author}</p>
            </div>
          </div>
        </div>
      </div>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline-primary" onClick={() => cancelreq(bkreq?.req_id,bkreq?.id,token)}>
         Deny
        </Button>
        <Button variant="primary" onClick={()=>approvereq(bkreq?.req_id,bkreq?.id,token)}>
         Approve
        </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default BookreqModel