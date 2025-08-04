
import io from 'socket.io-client';

const socket = io.connect('http://localhost:3000');

// socket.on("chat", (data) => {
//     console.log("Received from chatbot:", data.message);
//   });
  

export default socket;