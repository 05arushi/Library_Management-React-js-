import React, { useEffect, useState, useRef } from 'react';
import "./ChatWindow.css";
import { useSelector } from 'react-redux';
import axios from 'axios';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import socket from '../../chatbot/socket';
import {
    getReqData,
    activechat,
    endcurrentchat,
    studentchat,
    getstdchat,
    insertChatMsg,
    fetchmsghistory
} from "./ChatFunction";

const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

function Chatwindow({ onClose }) {
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [showRequest, SetshowRequest] = useState(true);
    const [activeChat, SetactiveChat] = useState(false);
    const [endUser, SetendUser] = useState("");
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([{ from: "bot", text: "You can chat here!.." }]);
    const [infomsg, setinfo] = useState(["you can chat here!..."]);

    const userId = useSelector(state => state.auth.userProfile.id);
    const position = useSelector(state => state.auth.userProfile.position);
    const chatEndRef = useRef(null);
    const hasInitialized = useRef(false);
    const executedRef = useRef(false);

    const handleAccept = async (studentId, libid) => {
        try {
            const response = await axios.post("http://localhost:5000/api/acceptreq", {
                student_id: studentId,
                Librarian_id: libid
            });
            const data = response.data;
            if (data.success) {
                SetshowRequest(false);
                SetactiveChat(true);
                // Adding a new info message somewhere in your flow
                setinfo(prev => [...prev, "Your Chat is starting...!"]);
            }
            return data.success;
        } catch (errors) {
            console.log("errors areee:", errors);
        }
    };


    const handleDecline = async (studentId, libid) => {
        try {
            const response = await axios.post("http://localhost:5000/api/declinereq", {
                student_id: studentId,
                Librarian_id: libid
            });
            const data = response.data;
            if (data.success) {
                setinfo(prev => [...prev, "Request is declined!"]);
            }
            return data.success;
        } catch (errors) {
            console.log("errors areee:", errors);
        }
    };

    useEffect(() => {
        const atvchat = async () => {
            if (executedRef.current || activeChat) return;
            executedRef.current = true;

            let avtChat;
            let sender_id;
            let receiver_id;

            if (position !== 'student') {
                avtChat = await activechat(userId);
                if (avtChat.success) {
                    SetendUser(avtChat.id);
                    //fetching the message from the database and displaying it 
                    sender_id = userId;
                    receiver_id = avtChat.id;
                    const msghistory = await fetchmsghistory(receiver_id, sender_id, position);
                    console.log("msg history is:", msghistory);
                    if (msghistory.length > 0) {
                        msghistory.forEach(msg => {
                            const from = msg.sender_type === "student" ? "user" : "bot";
                            setMessages(prev => [...prev, { from, text: msg.message }]);
                        });
                    } else {
                        setMessages(prev => [...prev, {
                            from: "bot",
                            text: avtChat.student,
                            type: "activeChatIntro"
                        }]);

                    }
                    SetactiveChat(true);
                    return;
                }
                if (showRequest) {
                    const reqdata = await getReqData(userId);
                    if (reqdata.length === 0) {
                        setinfo(prev => ["No Chat Request Currently"]);
                    } else {
                        reqdata.forEach((req) => {
                            setMessages(prev => [...prev, {
                                from: 'bot',
                                type: "chatRequest",
                                id: req.student_id,
                                text: req
                            }]);
                        });
                        SetshowRequest(false);
                    }
                }
            } else {
                avtChat = await studentchat(userId);
                if (avtChat.success) {
                    SetendUser(avtChat.id);
                    sender_id = userId;
                    receiver_id = avtChat.id;
                    const msghistory = await fetchmsghistory(receiver_id, sender_id, position);
                    console.log("msg history is:", msghistory);
                    if (msghistory.length > 0) {
                        msghistory.forEach(msg => {
                            const from = msg.sender_type === "student" ? "user" : "bot";
                            setMessages(prev => [...prev, { from, text: msg.message }]);
                        });
                    } else {
                        setMessages(prev => [...prev, {
                            from: "bot",
                            text: avtChat.Librarian,
                            type: "activeStudentChat"
                        }]);
                    }
                    SetactiveChat(true);
                    return;
                }
                if (showRequest) {
                    setinfo(prev => ["Currently No Chats"]);
                    SetshowRequest(false);
                }
            }
        };
        atvchat();
    }, [userId, showRequest, activeChat]);


    useEffect(() => {
        if (position === "student") {
            const studchat = async () => {
                const startconvo = await getstdchat(userId);
                if (startconvo) {
                    SetshowRequest(false);
                }
            }
            studchat();
        }
    }, [userId])

    const receiveEvent = position === "student" ? "receive-librarian-msg" : "receive-student-msg";

    useEffect(() => {
        const handleReply = (replyText) => {
            setMessages(prev => {
                const updated = prev.filter(msg => !msg.isTyping);
                return [...updated, { from: "bot", text: replyText }];
            });
        };

        socket.on(receiveEvent, handleReply);

        return () => {
            socket.off(receiveEvent, handleReply);
        };
    }, [receiveEvent]);

    const sendMessage = async () => {
        if (input.trim() === "") return;

        //Just to check if the chat is ended or not every time
        let avtChat;
        let receiver_id;
        if (position === "student") {
            avtChat = await studentchat(userId);
        } else {
            avtChat = await activechat(userId);
        }
        if (!avtChat.success) {
            setinfo(prev => [...prev, "Disconnected"]);
            return;
        } else {
            // to insert the chat messages in the database
            receiver_id = avtChat.id;
        }
        //insert the chat message in the database
        const sender_id = userId;

        const senderEvent = position === "student" ? "student-msg" : "librarian-msg";

        const typingMessage = {
            from: "bot",
            type: "typing",
            isTyping: true,
            id: "__typing__"
        };

        setMessages(prev => {
            const filtered = prev.filter(msg => !msg.isTyping);
            return [...filtered, { from: "user", text: input }, typingMessage];
        });

        //inserting chat message in the database
        await insertChatMsg(receiver_id, sender_id, position, input);
        //emmmiting the message
        socket.emit(senderEvent, input);
        setInput('');
    };

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="chat-window">
            <div className="chat-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <img
                        src="./img/Support.png"
                        alt="Chat Icon"
                        style={{
                            width: '29px',
                            height: '29px',
                            marginRight: '8px',
                        }}
                    />
                    <div>
                        <div style={{ fontWeight: 'bold' }}>Live Chat</div>
                        <p style={{ margin: 0, fontSize: '12px' }}>You can live chat here</p>
                    </div>
                </div>

                {onClose && (
                    <img
                        src="./img/x-button.png"
                        alt="Close"
                        onClick={onClose}
                        title="Close"
                        style={{
                            width: '24px',
                            height: '25px',
                            cursor: 'pointer',
                        }}
                    />
                )}
            </div>


            <div className="chat-body" style={{ position: 'relative' }}>
                {activeChat && (
                    <button
                        onClick={() => {
                            const sender = position === "student" ? endUser : userId;
                            const receiver = position === "student" ? userId : endUser;

                            endcurrentchat(sender, receiver);
                            SetactiveChat(false);
                            setSnackbarOpen(true);
                            setinfo(prev => [...prev, "Chat ended."]);
                        }}
                        className="btn btn-danger"
                        style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            zIndex: 1,
                        }}>
                        End Chat
                    </button>
                )}

                <Snackbar
                    open={snackbarOpen}
                    autoHideDuration={5000}
                    onClose={() => setSnackbarOpen(false)}
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                    sx={{
                        position: 'absolute',
                        width: '70%',
                        top: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 10,
                    }}
                >
                    <Alert onClose={() => setSnackbarOpen(false)} severity="info" sx={{ width: '100%', backgroundColor: 'red' }}>
                        Chat ended.
                    </Alert>
                </Snackbar>

                {infomsg && infomsg.map((info, i) => (
                    <div
                        key={i}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '10px 0',
                        }}
                    >
                        <div className="chat-info"></div>
                        <span
                            style={{
                                color: 'grey',
                                fontSize: '14px',
                                whiteSpace: 'nowrap',
                                margin: '0 10px',
                            }}
                        >
                            {info}
                        </span>
                        <div className="chat-info"></div>
                    </div>
                ))}


                {messages.map((msg, i) => (
                    <div
                        key={i}
                        style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            flexDirection: msg.from === "user" ? "row-reverse" : "row",
                            gap: '8px',
                            marginBottom: '8px'
                        }}
                    >
                        <img
                            src={msg.from === "user" ? "./img/userimg.jpg" : "./img/adminimg.png"}
                            alt="avatar"
                            style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '50%',
                                objectFit: 'cover'
                            }}
                        />

                        <div className={`chat-message ${msg.from === "user" ? "user" : "bot"}`}>
                            {msg.type === "typing" ? (
                                <div className="typing-indicator">
                                    <span className="dot"></span>
                                    <span className="dot"></span>
                                    <span className="dot"></span>
                                </div>
                            ) : (msg.type === "activeChatIntro" || msg.type === "activeStudentChat") ? (
                                <span>
                                    You are chatting with <span style={{ color: 'yellow', fontWeight: 'bold' }}>{msg.text}</span>
                                </span>
                            ) : msg.type === "chatRequest" ? (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <p style={{ margin: 0 }}>{msg.text.first_name} {msg.text.last_name}</p>
                                    <button type="button" onClick={() => {
                                        SetendUser(msg.text.student_id);
                                        handleAccept(msg.text.student_id, userId);
                                    }}
                                        className="btn btn-primary">
                                        <i className="material-icons">check</i>
                                    </button>
                                    <button type="button" onClick={() => handleDecline(msg.text.student_id, userId)} className="btn btn-danger">
                                        <i className="material-icons">cancel</i>
                                    </button>
                                </div>
                            ) : (
                                msg.text
                            )}
                        </div>
                    </div>
                ))}


                <div ref={chatEndRef} />
            </div>

            <div className="chat-input">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Type a message..."
                />
                <button onClick={sendMessage}>Send</button>
            </div>
        </div>
    );
}

export default Chatwindow;
