import React, { useState } from "react";

// One row per user: id, name, age, sport, skill, mountain, message, time.
// The grid fills top to bottom, then left to right, so every 2 users make 1 column.
const conversations = [
    [1, "Alex", 23, "Snowboarding", "Intermediate", "Bridger Bowl", "Anyone want to ride some trees tomorrow?", "9:42 AM"],
    [2, "Sam", 21, "Skiing", "Advanced", "Big Sky", "Heading to Big Sky this weekend!", "9:15 AM"],
    [3, "Taylor", 22, "Snowboarding", "Beginner", "Bridger Bowl", "Anyone know some good beginner runs?", "Yesterday"],
    [4, "Jordan", 24, "Skiing", "Intermediate", "Big Sky", "Looking for someone to ski groomers with!", "Yesterday"],
    [5, "Morgan", 20, "Snowboarding", "Advanced", "Bridger Bowl", "Park laps anyone?", "Monday"],
    [6, "Casey", 25, "Skiing", "Beginner", "Big Sky", "Would love to find someone to ski with!", "Monday"],
    [7, "Riley", 22, "Skiing", "Advanced", "Bridger Bowl", "Hiking the Ridge Saturday, who's in?", "Sunday"],
    [8, "Jamie", 21, "Snowboarding", "Intermediate", "Big Sky", "Need a buddy for some blue runs!", "Sunday"],
    [9, "Avery", 23, "Skiing", "Intermediate", "Bridger Bowl", "First chair tomorrow?", "Sunday"],
    [10, "Quinn", 24, "Snowboarding", "Advanced", "Big Sky", "Chasing powder this week!", "Saturday"],
    [11, "Drew", 20, "Snowboarding", "Beginner", "Bridger Bowl", "Still learning to link turns, anyone else?", "Saturday"],
    [12, "Parker", 25, "Skiing", "Beginner", "Big Sky", "Looking for chill runs and hot chocolate.", "Friday"]
].map(([id, name, age, sport, skill, mountain, message, time]) => ({
    id, name, age, sport, skill, mountain, message, time
}));

const ROWS = 2;
const VISIBLE_COLUMNS = 3;
const TOTAL_COLUMNS = Math.ceil(conversations.length / ROWS);
const LAST_START = Math.max(0, TOTAL_COLUMNS - VISIBLE_COLUMNS);

const arrowStyle = (disabled) => ({
    flexShrink: 0,
    width: 50,
    height: 50,
    borderRadius: "50%",
    border: "1px solid #ccc",
    background: "#fff",
    color: "#222",
    fontSize: 22,
    cursor: disabled ? "default" : "pointer",
    opacity: disabled ? 0.3 : 1
});

function Messages() {
    const [selectedChat, setSelectedChat] = useState(null);
    const [messages, setMessages] = useState({});
    const [newMessage, setNewMessage] = useState("");
    const [startColumn, setStartColumn] = useState(0);

    const visibleConversations = conversations.slice(
        startColumn * ROWS,
        (startColumn + VISIBLE_COLUMNS) * ROWS
    );

    const sendMessage = () => {
        if (newMessage.trim() === "" || selectedChat === null) return;

        setMessages(prev => ({
            ...prev,
            [selectedChat]: [
                ...(prev[selectedChat] || []),
                { text: newMessage, sender: "You" }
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

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button
                    type="button"
                    aria-label="Show previous users"
                    style={arrowStyle(startColumn === 0)}
                    disabled={startColumn === 0}
                    onClick={() => setStartColumn(col => Math.max(0, col - 1))}
                >
                    ‹
                </button>

                <div
                    className="conversation-list"
                    style={{
                        flex: 1,
                        minWidth: 0,
                        display: "grid",
                        gridTemplateColumns: `repeat(${VISIBLE_COLUMNS}, minmax(0, 1fr))`,
                        gridTemplateRows: `repeat(${ROWS}, auto)`,
                        gridAutoFlow: "column",
                        gap: 12
                    }}
                >
                    {visibleConversations.map((chat) => (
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

                <button
                    type="button"
                    aria-label="Show more users"
                    style={arrowStyle(startColumn === LAST_START)}
                    disabled={startColumn === LAST_START}
                    onClick={() => setStartColumn(col => Math.min(LAST_START, col + 1))}
                >
                    ›
                </button>
            </div>

            {activeConversation && (
                <div className="chat-window">
                    <h2>Chat with {activeConversation.name}</h2>

                    <p>
                        {activeConversation.sport} | {activeConversation.skill} | {activeConversation.mountain}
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