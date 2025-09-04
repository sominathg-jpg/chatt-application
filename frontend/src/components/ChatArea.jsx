import { useState, useRef, useEffect } from "react";

import { useMessageStore } from "../store/useMessageStore.jsx";

import { useAuthStore } from "../store/useAuthStore.jsx";

const ChatArea = () => {
  const { selectedUser, messages, sendMessage } = useMessageStore();

  const { user } = useAuthStore();

  const [newMessage, setNewMessage] = useState("");

  const messagesEndRef = useRef(null); // Scroll to bottom whenever messages change

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && newMessage.trim() !== "") {
      sendMessage(newMessage);

      setNewMessage("");
    }
  };

  const handleSend = () => {
    if (newMessage.trim() !== "") {
      sendMessage(newMessage);

      setNewMessage("");
    }
  };

  if (!selectedUser)
    return (
      <div className="flex-1 flex items-center justify-center p-4 w-full md:ml-[270px]">
        <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-50 rounded-lg shadow-lg">
          <svg
            className="w-24 h-24 mb-4 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            <path d="M8 8h.01"></path>
            <path d="M12 8h.01"></path>
            <path d="M16 8h.01"></path>
          </svg>
          <p className="text-gray-600 text-lg font-semibold">
            Select a user to start chatting
          </p>
        </div>
      </div>
    );

  return (
    <div className="flex flex-col h-screen  w-[100%] top-0">
      {/* Chat header */} {" "}
      <div className="flex-none p-4 border-b border-gray-300 bg-white">
        {" "}
        <h2 className="text-xl font-semibold text-gray-800">
          Chat with {selectedUser.name} {" "}
        </h2>{" "}
      </div>
      {/* Messages container */} {" "}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-100 flex flex-col gap-2">
        {" "}
        {messages.length === 0 ? (
          <>
            {/* The main container for the chat application, centered on the screen. */}

            <div className="flex items-center justify-center  p-4 font-sans bg-gradient-to-br ">
              {/* The chat container card with a vibrant, glassy feel */}
              <div className="w-full max-w-lg h-[80vh] flex flex-col overflow-hidden transform transition-transform hover:scale-[1.01]">
                {/* Messages display area. This container is scrollable. */}
                <div className="flex-1 p-6 overflow-y-auto space-y-5 flex flex-col-reverse relative">
                  {messages.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                      <div className="relative w-40 h-40 mb-4">
                        {/* The circular background with gradient */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 opacity-80"></div>

                        {/* Custom SVG for the envelope and paper plane */}
                        <svg
                          className="absolute inset-0 w-full h-full p-4"
                          viewBox="0 0 100 100"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {/* Envelope body */}
                          <path
                            d="M10 30 L50 60 L90 30"
                            fill="#8B5CF6"
                            stroke="#8B5CF6"
                            strokeWidth="2"
                            opacity="0.8"
                          />
                          <path
                            d="M10 30 L10 70 A5 5 0 0 0 15 75 L85 75 A5 5 0 0 0 90 70 L90 30 Z"
                            fill="#C4B5FD"
                            opacity="0.9"
                          />
                          <path
                            d="M50 60 L10 70 A5 5 0 0 0 15 75 L50 75 Z"
                            fill="#A78BFA"
                            opacity="0.8"
                          />
                          <path
                            d="M50 60 L90 70 A5 5 0 0 1 85 75 L50 75 Z"
                            fill="#A78BFA"
                            opacity="0.8"
                          />

                          {/* Paper inside the envelope */}
                          <rect
                            x="20"
                            y="40"
                            width="60"
                            height="30"
                            fill="#fff"
                            rx="2"
                          />

                          {/* Paper lines */}
                          <line
                            x1="25"
                            y1="48"
                            x2="75"
                            y2="48"
                            stroke="#E5E7EB"
                            strokeWidth="2"
                          />
                          <line
                            x1="25"
                            y1="55"
                            x2="70"
                            y2="55"
                            stroke="#E5E7EB"
                            strokeWidth="2"
                          />
                          <line
                            x1="25"
                            y1="62"
                            x2="65"
                            y2="62"
                            stroke="#E5E7EB"
                            strokeWidth="2"
                          />

                          {/* Paper airplane */}
                          <path
                            d="M60 20 L75 25 L65 35 Z"
                            fill="#EF4444"
                            className="origin-[67.5px_27.5px] animate-[pulse_2s_infinite] rotate-12"
                          />
                        </svg>
                      </div>

                      {/* Text content */}
                      <h2 className="text-2xl font-bold text-gray-800 mb-1">
                        No Messages Yet
                      </h2>
                      <p className="text-gray-500 font-medium">
                        Currently no new messages
                      </p>
                    </div>
                  ) : (
                    // Reverse the array to show the newest message at the bottom
                    [...messages].reverse().map((message) => (
                      <div
                        key={message.id}
                        className={`flex animate-slide-up-fade-in ${
                          message.sender === "user"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        {/* User icon illustration */}
                        {message.sender === "user" && (
                          <div className="flex items-end">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-6 w-6 text-indigo-500 mr-2"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.93 0 3.5 1.57 3.5 3.5S13.93 12 12 12 8.5 10.43 8.5 8.5 10.07 5 12 5zm0 14.1c-2.73 0-5.26-.8-7.39-2.22l-.11-.06-.06-.03c.69-.73 1.54-1.35 2.5-1.85C9.7 14.36 10.74 14 12 14s2.3.36 3.65.94c.96.5 1.81 1.12 2.5 1.85l-.06.03-.11.06c-2.13 1.42-4.66 2.22-7.39 2.22z" />
                            </svg>
                          </div>
                        )}
                        <div
                          className={`max-w-[75%] px-5 py-3 rounded-2xl shadow-lg transition-colors duration-300 ${
                            message.sender === "user"
                              ? "bg-indigo-500 text-white rounded-br-none"
                              : "bg-gray-200 text-gray-800 rounded-bl-none"
                          }`}
                        >
                          {message.text}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </>
        ) : (
          messages.map((msg) => (
            <div
              key={msg._id}
              className={`p-2 break-words rounded-lg max-w-[70%] ${
                msg.senderId === user.id
                  ? "bg-blue-500 text-white self-end"
                  : "bg-gray-200 text-gray-800 self-start"
              }`}
            >
              {msg.text} {" "}
            </div>
          ))
        )}
        <div ref={messagesEndRef} /> {" "}
      </div>
      {/* Input area */} {" "}
      <div className="flex-none p-4 border-t border-gray-300 bg-white flex items-center gap-2">
        {" "}
        <input
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />{" "}
        <button
          onClick={handleSend}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Send
        </button>{" "}
      </div>{" "}
    </div>
  );
};

export default ChatArea;
