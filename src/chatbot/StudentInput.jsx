import React, { useState } from "react";
import socket from "./socket";

const StudentInput = ({ setConversation }) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    // Emit to librarian
    socket.emit("student-msg", { message: input });

    // Optionally store locally (if needed)
    setConversation?.({ sender: "student", message: input });

    setInput("");
  };

  return (
    <div style={{ padding: "10px", display: "flex", alignItems: "center" }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask your question..."
        style={{
          flex: 1,
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ccc"
        }}
      />
      <button
        onClick={handleSend}
        style={{
          marginLeft: "8px",
          padding: "8px 16px",
          backgroundColor: "#4CA1FA",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer"
        }}
      >
        Send
      </button>
    </div>
  );
};

export default StudentInput;
