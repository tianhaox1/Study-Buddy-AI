// src/App.js
import React, { useState } from "react";
import axios from "axios";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    const userMsg = { sender: "user", text: input };
    setMessages([...messages, userMsg]);
    setInput("");

    const res = await axios.post("http://127.0.0.1:8000/chat", { message: input });
    const botMsg = { sender: "bot", text: res.data.reply };
    setMessages(prev => [...prev, botMsg]);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Study Buddy Bot: Data Structures</h1>
      <div style={{ height: 300, overflowY: "auto", border: "1px solid #ccc", marginBottom: 10 }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{ textAlign: msg.sender === "user" ? "right" : "left" }}>
            <strong>{msg.sender === "user" ? "You" : "Bot"}:</strong> {msg.text}
          </div>
        ))}
      </div>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && sendMessage()}
        style={{ width: "80%", marginRight: 10 }}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
