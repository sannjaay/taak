import React, { useEffect, useRef } from 'react'
import Navbar from './Componenets/Navbar'
import { io } from 'socket.io-client';

function App() {
  const [text, setText] = React.useState('');
  const [messages, setMessages] = React.useState([]);
  const [myId, setMyId] = React.useState(null);
  const socketRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    socketRef.current = io("http://localhost:3000");

    socketRef.current.on('connect', () => {
      setMyId(socketRef.current.id);
    });

    socketRef.current.on('server-message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    const trimmed = text.trim();
    if (!trimmed || !socketRef.current) return;
    const message = { text: trimmed };
    socketRef.current.emit('user-message', message);
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="sticky top-0 z-50">
        <Navbar />
      </div>
      <div
        className="flex-1 overflow-y-auto"
        ref={containerRef}
      >
        <div className="flex flex-col justify-end min-h-full">
          {messages.map((message, index) => {
            const isObject = message && typeof message === 'object';
            const textToShow = isObject ? message.text : message;
            const fromId = isObject ? message.from : null;
            const isMine = myId && fromId === myId;

            return (
              <div key={index} className={`flex ${isMine ? 'justify-end':'justify-start'}`}>
                <div
                  className={`p-4 m-4 border-2 rounded-lg max-w-[60%] whitespace-normal wrap-break-word ${isMine ? 'bg-[#8ec5ff]' : 'bg-white text-black'}`}
                >
                  {textToShow}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-end">
        <div className="flex flex-row sticky bottom-0 p-4 bg-white w-[40%] rounded-l-lg mx-4 my-2">
          <input 
            type="text" 
            value={text} 
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full p-2 border-e-indigo-950 border"
            placeholder="Type your message..."
          />
          <button onClick={sendMessage} className="border-2 p-2  bg-[#8ec5ff]"> Send </button>
        </div>
      </div>
    </div>
  )
}

export default App
