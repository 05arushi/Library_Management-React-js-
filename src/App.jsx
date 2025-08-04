import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Components/Sidebar';
import Header from './Components/Header';
import './index.css';
import ChatbotWidget from './chatbot/ChatbotWidget';
import { useSelector } from 'react-redux';
import { BeatLoader } from "react-spinners";
import { setLoadingHandler } from "./utils/commonApi";
import Chatwindow from './pages/RealChatwindow/Chatwindow';
import axios from 'axios';

const getchatreq = async (libid) => {
  try {
    const response = await axios.get("http://localhost:5000/api/reqcount", {
      params: {
        Librarian_id: libid,
      }
    });
    const data = response.data;
    return data;
  } catch (error) {
    console.log("api error are:", error);
    return "error";
  }
}

const getstdchat = async (stuid) => {
  try {
    const response = await axios.get("http://localhost:5000/api/stdchat", {
      params: {
        student_id: stuid,
      }
    });
    const data = response.data;
    console.log("student req data is:",data);
    if (data)
      return 1;
    else
      return 0;
  } catch (error) {
    console.log("api error are:", error);
    return "error";
  }

}

const App = () => {
  const [loading, setLoading] = useState(false);
  const [showbot, setshowbot] = useState(true);
  const [ShowWindow, setShowWindow] = useState(false);
  const [reqCount, SetreqCount] = useState(0);

  const udata = useSelector(state => state.auth);
  const authuser = udata.isAuthenticated;
  const navigate = useNavigate();

  useEffect(() => {
    if (!authuser) {
      navigate('/');
      return;
    }
  }, [authuser]);

  useEffect(() => {
    setLoadingHandler(setLoading);
  }, []);


  if (!authuser) return null;

  const userdata = udata.userProfile;
  const userpos = udata.userProfile?.position;
  const userId = udata.userProfile?.id;
  const userRole = udata.userProfile?.role;

  useEffect(() => {
    if (userpos != "student")
      setshowbot(false);
  }, [])

  useEffect(() => {
    if (userpos != "student") {
      const fetchRequestCount = async () => {
        const reqcount = await getchatreq(userId);
        SetreqCount(reqcount || 0);
      };
      fetchRequestCount();
    } else {
      const fetchRequestCount = async () => {
        const reqcount = await getstdchat(userId);
        SetreqCount(reqcount || 0);
      };
      fetchRequestCount();
    }
  }, [userId, userpos]);

  return (
    <div id="mainLayout">
      {loading && (
        <div className="spinner-overlay">
          <BeatLoader color="#36D7B7" />
        </div>
      )}

      <Sidebar position={userpos} />
      <Header userdata={userdata} />
      <div className="mainBody">
        <main>
          <Outlet context={{ userId, userRole }} />

          {/* for chatbot */}
          {showbot && <ChatbotWidget position={userpos} />}


          {ShowWindow && (
            <div
              style={{
                position: 'fixed',
                bottom: '65px',
                right: '20px',
                zIndex: 9999,
              }}
            >
              <Chatwindow onClose={() => setShowWindow(false)} />
            </div>
          )}


          {(
            <div style={{
              position: 'fixed',
              bottom: '157px',
              right: '30px',
              zIndex: 1000,
              height: '20px',
              borderRadius: '20px',
              background: '#ff0000',
              fontSize: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              padding: '5px',
              fontWeight: 500
            }}>

              {/* Notification counter */}
              {reqCount && (
                <span>
                  {reqCount}
                </span>
              )}

              < img
                src="/img/msg.png"
                alt="Chat Icon"
                onClick={() => setShowWindow(prev => !prev)}
                title={ShowWindow ? 'Close Chat' : 'Open Chat'}
                style={{
                  position: 'fixed',
                  bottom: '105px',
                  right: '30px',
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  cursor: 'pointer',
                  zIndex: 1000,
                }}
              />
            </div>
          )}

        </main>
      </div >
    </div >
  );

};

export default App;