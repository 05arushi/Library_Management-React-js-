import React,{useState,useEffect} from 'react';
import axios from 'axios';
import toast, { Toaster }  from 'react-hot-toast';
import { useSelector } from 'react-redux';
import {markread,delnotify,notifcount} from '../utils/authapi';

function Viewnotify() {

    const urole = useSelector (state =>state.auth?.userProfile?.position);
    const uid = useSelector (state =>state.auth?.userProfile?.id);
    const [notifycount,Setnotifycount] = useState([]);
    const [showtoast,settoastdata] = useState(false);
    const [notifyread,Setnotifyread] = useState(false);

    const token = useSelector(state =>state.auth.token);

    const onMarkRead =async(id,token)=>{
    try{
      const res = await markread(id,token);
      Setnotifyread(res.data);
    }catch(error){
      console.error(error);
    }
    }

    const onDelete =async(id,token) =>{
        try{
          const res = await delnotify(id,token);
          settoastdata(true);
          console.log(res.data);
          if(res.data == 1){
            toast.success("Notification deleted successfully");
          }else if(res.data == 0){
            toast.error("Notification cann't be deleted");
          }
        }catch(error){
          console.error(error);
        }
    }

    const notification = async(role,id,token)=>{
        const formdata ={
          role,id
        }
        try{
          const res = await notifcount(formdata,token);
          Setnotifycount(res.data);
        }catch(error){
          console.error(error);
        }
    }

    useEffect(() => {
        notification(urole,uid,token);
    }, [showtoast,notifyread])
      
    
    console.log("notifycount",notifycount);
  return (
    <>
    <Toaster position="top-right" />
     <div className="row">
               <div className="col-lg-12">
                  <div className="pageTitle">
                     <h2>
                        <div className="TitleIcon">
                           <i className="material-icons">notifications_active</i>
                        </div>
                        <span>Notifications</span>
                     </h2>
                  </div>
               </div>
        </div>

        <div className="row">
      <div className="col-lg-12">
        <div className="card">
          <div className="card-header">
            <h6>All Notifications</h6>
          </div>

          <div className="card-body">
            <div className="row">
              <ul>
                {notifycount?.notifications && notifycount?.notifications.length > 0 ? (notifycount?.notifications.map((notif) => (
                  <li
                    key={notif.id}
                    className="backcolor"
                    onClick={() => onMarkRead(notif.id,token)}
                    style={{ display: 'flex', alignItems: 'center' }}
                  >
                    <i
                      className="material-icons"
                      style={{ color: '#199a86' }}
                    >
                      {notif.is_read === 0 ? 'notifications' : 'notifications_none'}
                    </i>

                    <div className="details" style={{ marginLeft: '10px' }}>
                      <h6>{notif.notify_header}</h6>
                      <p>{notif.notify_body} 📣</p>
                    </div>

                    <div
                      className="iconBox"
                      type="button"
                      style={{ marginLeft: 'auto', cursor: 'pointer' }}
                      onClick={(e) => {
                        e.stopPropagation(); // prevent triggering markRead
                        onDelete(notif.id,token);
                      }}
                    >
                      <i className="material-icons">delete</i>
                    </div>
                  </li>
                ))):(
                    <div className="no-notification" style={{ display: 'flex', alignItems: 'center', padding: '1rem' }}>
                        <div className="icon-btn">
                            <i className="material-icons" style={{ color: '#199a86' }}>notifications_off</i>
                        </div>
                        <div className="details" style={{ marginLeft: '10px' }}>
                            <h6>No Notifications</h6>
                            <p>Nothing to show</p>
                        </div>
                    </div>
                )}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>

    </>
  )
}

export default Viewnotify