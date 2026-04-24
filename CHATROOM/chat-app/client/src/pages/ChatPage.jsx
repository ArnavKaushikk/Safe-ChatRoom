import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import './ChatPage.css';
import {useNavigate} from "react-router-dom";
const socket = io('http://localhost:3000');

function ChatPage() {

  return (
    <div className="chat-container">
      <div className="chat-header">Chat Room</div>

      <div className="message-area">
        {chatLog.map((msg, index) => (
          <div 
            key={index} 
            className={`message ${msg.me ? 'my-message' : 'their-message'}`}
          >
            {msg.text}
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={sendMessage} className="input-area">
        <input 
          className="chat-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit" className="send-button">Send</button>
      </form>
    </div>
  );
}

export default ChatPage;