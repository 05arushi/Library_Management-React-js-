import React,{useState,useEffect} from 'react';
import {Link} from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { showcartcount,notifydata,markread} from '../utils/authapi';
import { useSelector,useDispatch } from 'react-redux';
import { setLogout} from '../redux/slice/authSlice';
import toast from 'react-hot-toast';
import { persistor } from '../redux/store';

function Header({userdata}) {

  const dispatch = useDispatch();
  const token = useSelector(state =>state.auth.token);
  const [isLoading, setIsLoading] = useState(true);
  const [cartitems,Setcartitems] = useState(0);
  const [notifycount,Setnotifycount] = useState(0);
  const [notifstatus,Setnotifstatus] =  useState(0);
  
  const [userphoto,Setuserphoto] = useState(userdata?.photo || 'profile.png');
  const imgBaseUrl = "http://127.0.0.1:8000/img/";
  const photoUrl = userphoto ? imgBaseUrl + userphoto :'profile.png';

  const navigate = useNavigate();

  const cartcount =async(studentid,token)=>{
    try{
      const res = await showcartcount(studentid,token);
      console.log("notification dataaaaaaaa",res.data);
      Setcartitems(res.data);
    }catch(error){
      console.error(error);
    }
  }

  const markRead = async(notifyid,token)=>{
    try{
      const res = await markread(notifyid,token);
      console.log("notification status",res.data);
      Setnotifstatus(res.data);
    }catch(error){
      console.error(error);
    }
  }

  const notification = async(formdata,token)=>{
    try{
      const res = await notifydata(formdata,token);
      Setnotifycount(res.data);
    }catch(error){
      console.error(error);
    }
  }

  useEffect(() => {
    console.log("Header data:",userdata);
    if (userdata) {
      setIsLoading(false);
    }
    if(userdata?.position == "student" || userdata?.position == "Librarian"){
      cartcount(userdata?.id,token);
    }
    const role = userdata?.position
    const id = userdata?.id
    const formdata ={
      role,id
    }
    notification(formdata,token);
  }, [userdata,notifstatus]);

  const handleSignOut = async() => {
    try{
      // const res = await logout(token);
      // console.log(res.data);
      localStorage.removeItem("access_token");
      //this is not working the setLogout
      persistor.purge();
      dispatch(setLogout());
      navigate("/");
    }catch(error){
      console.log("error in signout",error);
      toast.error("error occured while logging out");
    }
  };

  return (
    <>
      <header>
        <div className="header-navigation">
          <div className="brandLogo d-lg-none">
            <a href="/dashboard">
              <img src="/img/books.gif" alt="" />
            </a>
          </div>

          <div className="menu-navigation">
            <button type="button" className="toggleSwitch" onClick={() => sidebarSwitch()}>
              <span></span>
              <span></span>
              <span></span>
            </button>

            <ul className="menu-items">
              {/* Notification Dropdown */}
              <li className="dropdown">
                {/* Commented out the conditional rendering based on role */}
                  <button className="iconBox dropdown-toggle d-none d-md-flex" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">
                    <i className="material-icons">notifications</i>
                    <span className="noty-counter" id="notificationcount">{notifycount?.notifycount}</span>
                  </button>

                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="Notifications">
                  <li className="title">Notifications</li>

                  <li>
                    <div id="notifydata" className="overflow-auto" style={{ maxHeight: '200px' }}>
                    {(notifycount?.notifications && notifycount.notifications.length > 0) ? (
                       notifycount?.notifications.map((notify) => (
                        <a
                          key={notify.id}
                          className="dropdown-item border"
                          onClick={() => markRead(notify.id,token)}>
                          <div className="icon-btn border">
                            <i className="material-icons">mail</i>
                          </div>
                          <div className="details">
                            <h6>{notify.notify_header}</h6>
                            <p>{notify.notify_body}</p>
                          </div>
                        </a>
                      ))
                      
                      ) : (
                        <a className="dropdown-item border">
                          <div className="icon-btn">
                            <i className="material-icons">notifications_off</i>
                          </div>
                          <div className="details">
                            <h6>No notification</h6>
                            <p>nothing to show</p>
                          </div>
                        </a>
                      )}
                  </div>
                  </li>

                      {/* //make the notification page */}
                  <li className="footer" style={{ display: 'flex', alignItems: 'center' }} 
                   onClick={() => navigate('/app/viewnotify')}>
                    See All Notifications
                    <div className="icon-btn" style={{ marginLeft: '8px' }}>
                      <i className="material-icons" style={{ fontSize: '20px' }}>east</i>
                    </div>
                  </li>
                </ul>
              </li>
              
              {/* Cart Button (Only for Students) */}
              {userdata?.position === 'student' && (
                <li className="dropdown">
                  <a href="/app/viewcartpage" className="iconBox" type="button">
                    <i className="material-icons">shopping_cart</i>
                    <span className="noty-counter" id="cartcount">{cartitems}</span>
                  </a>
                </li>
              )}

              {/* Profile Dropdown */}
              <li className="dropdown profile-dropdown">
                <button className="profileMenu-box dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false" data-bs-auto-close="outside">
                  <div className="profile-menu">
                    <img src={photoUrl} alt="" />
                  </div>
                </button>

                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="ProfileInfo">
                  {/* Commented out user data */}
                  <li className="title">
                      {userdata?.username || userdata?.enrollment_id}
                    <span>{userdata?.email || 'Email'}</span>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/app/myprofile">
                        <div className="icon-btn green-icon">
                          <i className="material-icons">person</i>
                        </div>
                        <div className="details">
                          <h6>My Profile</h6>
                        </div>
                    </Link>
                  </li>

                  <li>
                    <a className="dropdown-item" onClick={handleSignOut}>
                      <div className="icon-btn red-icon">
                        <i className="material-icons">power_settings_new</i>
                      </div>
                      <div className="details">
                        <h6>Sign out</h6>
                      </div>
                    </a>
                  </li>

                </ul>
              </li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
