import ChatBot from "react-chatbotify";
import chatFlow from "./Chatflow";
import styleOptions from "./ThemeOptions";
import React, { useState, useEffect } from 'react';
import socket from './socket';
import { generatePath } from "react-router-dom";

const ChatbotWidget = ({ position }) => {
  const [flow, setFlow] = useState(null);


  const settings = React.useMemo(() => {
    const baseSettings = {
      isOpen: true,
      general: {
        primaryColor: '#004C3A',
        secondaryColor: '#4CA1FA',
        fontFamily: 'Arial, sans-serif',
        embedded: false,
        showFooter: false
      },
      audio: {
        disabled: true,
      },
      chatHistory: {
        storageKey: "concepts_settings"
      },
      notification: {
        disabled: position !== "Librarian",
      },
      header: {
        title: "Biblio",
        showAvatar: true,
        titleStyle: {
          fontSize: "20px",
          fontWeight: "bold",
          color: "#ffffff"
        }
      },
      headerStyle: {
        backgroundColor: "#004C3A"
      },
      tooltip: {
        mode: "DISABLE"
      },
      chatButton: {
        icon: "url('/img/books.gif')",
      }
    };
    return baseSettings;
  }, [position]);


  // Update chatbot flow when student message changes
  useEffect(() => {
   if (position === "student") {
      setFlow(chatFlow());
    }
  }, [position]);

  // Check connection status
  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected to server with id:", socket.id);
    });
    return () => {
      socket.off("connect");
    };
  }, []);

  if (!flow) return null;

  return (
    <ChatBot
      // key={JSON.stringify(flow)}
      settings={settings}
      styles={styleOptions}
      flow={flow}
    />
  );
};

export default ChatbotWidget;
