import React, { useState } from "react";

const conversations = [
    {
        id: 1,
        name: "Alex",
        age: 23,
        sport: "Snowboarding",
        skill: "Intermediate",
        mountain: "Bridger Bowl",
        message: "Anyone want to ride some trees tomorrow?",
        time: "9:42 AM"
    },
    {
        id: 2,
        name: "Sam",
        age: 21,
        sport: "Skiing",
        skill: "Advanced",
        mountain: "Big Sky",
        message: "Heading to Big Sky this weekend!",
        time: "9:15 AM"
    },
    {
        id: 3,
        name: "Taylor",
        age: 22,
        sport: "Snowboarding",
        skill: "Beginner",
        mountain: "Bridger Bowl",
        message: "Anyone know some good beginner runs?",
        time: "Yesterday"
    },
    {
        id: 4,
        name: "Jordan",
        age: 24,
        sport: "Skiing",
        skill: "Intermediate",
        mountain: "Big Sky",
        message: "Looking for someone to ski groomers with!",
        time: "Yesterday"
    },
    {
        id: 5,
        name: "Morgan",
        age: 20,
        sport: "Snowboarding",
        skill: "Advanced",
        mountain: "Bridger Bowl",
        message: "Park laps anyone?",
        time: "Monday"
    },
    {
        id: 6,
        name: "Casey",
        age: 25,
        sport: "Skiing",
        skill: "Beginner",
        mountain: "Big Sky",
        message: "Would love to find someone to ski with!",
        time: "Monday"
    }
];

function Messages() {
    const [selectedChat, setSelectedChat] = useState(null);
    const [messages, setMessages] = useState({});
    const [newMessage, setNewMessage] = useState("");

    const sendMessage = () => {
        if (newMessage.trim() === "" || selectedChat === null) return;

        setMessages(prev => ({
            ...prev,
            [selectedChat]: [
                ...(prev[selectedChat] || []),
                {
                    text: newMessage,
                    sender: "You"
                }
            ]
        }));

        setNewMessage("");
    };

    const activeConversation = conversations.find(
        chat => chat.id === selectedChat
    );

    return (
        <div className="messages">
            <h1>Messages</h1>

            <div className="conversation-list">
                {conversations.map((chat) => (
                    <button
                        key={chat.id}
                        type="button"
                        className={`message-bubble ${
                            selectedChat === chat.id ? "active" : ""
                        }`}
                        onClick={() => {
                            setSelectedChat(chat.id);
                            setNewMessage("");
                        }}
                    >
                        <div className="message-info">
                            <strong>{chat.name}, {chat.age}</strong>
                            <span> {chat.time}</span>
                        </div>

                        <p>{chat.message}</p>

                        <small>
                            {chat.sport} | {chat.skill} | {chat.mountain}
                        </small>
                    </button>
                ))}
            </div>

            {activeConversation && (
                <div className="chat-window">
                    <h2>Chat with {activeConversation.name}</h2>

                    <p>
                        {activeConversation.sport} | 
                        {activeConversation.skill} | 
                        {activeConversation.mountain}
                    </p>

                    <div className="chat-history">
                        <div className="received-message">
                            {activeConversation.message}
                        </div>

                        {(messages[selectedChat] || []).map((msg, index) => (
                            <div
                                key={index}
                                className={
                                    msg.sender === "You"
                                        ? "sent-message"
                                        : "received-message"
                                }
                            >
                                {msg.text}
                            </div>
                        ))}
                    </div>

                    <div className="chat-input">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") sendMessage();
                            }}
                        />

                        <button onClick={sendMessage}>
                            Send
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Messages;
