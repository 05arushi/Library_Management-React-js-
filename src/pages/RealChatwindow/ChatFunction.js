import axios from "axios";

const getReqData = async (libid) => {
    try {
        const response = await axios.get("http://localhost:5000/api/reqdata", {
            params: { Librarian_id: libid }
        });
        return response.data;
    } catch (error) {
        console.log("api error are:", error);
        return "error";
    }
};

const activechat = async (libid) => {
    try {
        const response = await axios.get("http://localhost:5000/api/activechat", {
            params: { Librarian_id: libid }
        });
        return response.data;
    } catch (error) {
        console.log("api error are:", error);
        return "error";
    }
};

const endcurrentchat = async (libid, studentId) => {
    try {
        const response = await axios.post("http://localhost:5000/api/endchat", {
            student_id: studentId,
            Librarian_id: libid,
        });
        return response.data;
    } catch (errors) {
        console.log("errors aree:", errors);
        return "error";
    }
};


const studentchat = async (stdid) => {
    try {
        const response = await axios.get("http://localhost:5000/api/actstuchat", {
            params: { student_id: stdid }
        });
        return response.data;
    } catch (error) {
        console.log("api error are:", error);
        return "error";
    }
};

const getstdchat = async (stuid) => {
  try {
    const response = await axios.get("http://localhost:5000/api/stdchat", {
      params: {
        student_id: stuid,
      }
    });
    const data = response.data;
    if (data)
      return 1;
    else
      return 0;
  } catch (error) {
    console.log("api error are:", error);
    return "error";
  }

}
const insertChatMsg = async(receiver_id,sender_id,position,message) =>{
    try{
        const response = await axios.post("http://localhost:5000/api/insertmsg",{
                sender_id:sender_id,
                receiver_id:receiver_id,
                sender_type :  position,
                message:message,
        })
        return response.data;
    }catch(error){
        console.log("error in inserting the message:",error);
    }

}
const fetchmsghistory = async(receiver_id,sender_id,position)=>{
     try{
        const response = await axios.get("http://localhost:5000/api/msghistory",{
            params:{
                sender_id:sender_id,
                receiver_id:receiver_id,
                sender_type :  position,
            }
        })
        return response.data.msg[0];
    }catch(error){
        console.log("error in inserting the message:",error);
    }

}

export { getReqData, activechat, endcurrentchat, studentchat,getstdchat,insertChatMsg,fetchmsghistory};