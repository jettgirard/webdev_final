
import { useState } from "react";
import "./styles/Matching.css";

function Matching() {
    const [index, setIndex] = useState(0);
    const [requestSent, setRequestSent] = useState(false);
    const [showGroups, setShowGroups] = useState(false);
    const [joinedGroups, setJoinedGroups] = useState([]);

    const riders = [
        {
            name: "Alex",
            age: 23,
            pronouns: "he/him",
            sport: "Snowboarding",
            skill: "Intermediate",
            mountain: "Bridger Bowl",
            terrain: "Terrain Park, Groomers",
            availability: "Weekends",
            about: "I love being outdoors and am looking for someone to ride with on weekends!",
            ridingStyle: "I enjoy taking laps through the terrain park and exploring new runs."
        },
        {
            name: "Sam",
            age: 21,
            pronouns: "she/her",
            sport: "Skiing",
            skill: "Advanced",
            mountain: "Big Sky",
            terrain: "Powder, Trees, Steep Terrain",
            availability: "Weekdays",
            about: "I've been skiing for most of my life and enjoy meeting new people.",
            ridingStyle: "I like challenging terrain and finding fresh powder."
        },
        {
            name: "Taylor",
            age: 22,
            pronouns: "they/them",
            sport: "Snowboarding",
            skill: "Beginner",
            mountain: "Bridger Bowl",
            terrain: "Groomers",
            availability: "Weekends",
            about: "I'm learning how to snowboard and would love to find others to learn with.",
            ridingStyle: "I prefer taking things slow and improving my skills."
        }
    ];

    const groups = [
        {
            id: 1,
            name: "Cindy",
            posted: "Dec 10, 2026",
            date: "Dec 17, 2026",
            skill: "Intermediate",
            mountain: "Bridger Bowl",
            description: "Seeking a group of 3!"
        },
        {
            id: 2,
            name: "Max",
            posted: "Dec 9, 2026",
            date: "Dec 12, 2026",
            skill: "Advanced",
            mountain: "Big Sky",
            description: "Looking for buddies to hit the park with."
        },
        {
            id: 3,
            name: "Abraham",
            posted: "Dec 8, 2026",
            date: "Dec 22, 2026",
            skill: "Beginner",
            mountain: "Bridger Bowl",
            description: "Just learning, want to find a group."
        }
    ];

    function nextRider() {
        setIndex((index + 1) % riders.length);
    }

    function sendRequest() {
        setRequestSent(true);
    }

    function backToMatching() {
        setRequestSent(false);
        nextRider();
    }

    function joinGroup(id) {
        if (!joinedGroups.includes(id)) {
            setJoinedGroups([...joinedGroups, id]);
        }
    }

    const rider = riders[index];

    const skillLevels = {
        Beginner: 15,
        Intermediate: 50,
        Advanced: 90
    };

    // Message request confirmation
    if (requestSent) {
        return (
            <div className="matching-page">
                <div className="request-confirmation">
                    <h1>Message Request Sent!</h1>

                    <div className="snowflake">
                        ❄
                    </div>

                    <p>
                        Your request to chat with {rider.name}
                        {" "}has been sent.
                    </p>

                    <button
                        onClick={() => setRequestSent(false)}
                    >
                        Undo
                    </button>

                    <button onClick={backToMatching}>
                        Back to Matching
                    </button>
                </div>
            </div>
        );
    }

    // Group posts
    if (showGroups) {
        return (
            <div className="matching-page">
                <h1>Group Posts</h1>
                <p className="matching-subtitle">
                    Find a group to ride with!
                </p>

                <div className="group-posts">
                    {groups.map(group => (
                        <div
                            className="group-post"
                            key={group.id}
                        >
                            <h2>{group.name}</h2>

                            <p>
                                <strong>Date Posted:</strong>
                                {" "}{group.posted}
                            </p>

                            <p>
                                <strong>Trip Date:</strong>
                                {" "}{group.date}
                            </p>

                            <p>
                                <strong>Skill Level:</strong>
                                {" "}{group.skill}
                            </p>

                            <p>
                                <strong>Location:</strong>
                                {" "}{group.mountain}
                            </p>

                            <p>{group.description}</p>

                            <button
                                disabled={joinedGroups.includes(group.id)}
                                onClick={() => joinGroup(group.id)}
                            >
                                {joinedGroups.includes(group.id)
                                    ? "Joined!"
                                    : "Join Group"}
                            </button>
                        </div>
                    ))}
                </div>

                <button onClick={() => setShowGroups(false)}>
                    Back to Matching
                </button>
            </div>
        );
    }

    // Main matching page
    return (
        <div className="matching-page">

            <h1>Find a Riding Partner</h1>

            <div className="matching-card">

                <div className="rider-header">

                    <div className="rider-avatar">
                        <svg viewBox="0 0 100 100">
                            <circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <circle
                                cx="50"
                                cy="35"
                                r="17"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                d="M18 82 Q18 53 50 53 Q82 53 82 82"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                        </svg>
                    </div>

                    <div className="rider-information">
                        <h2>{rider.name}, {rider.age}</h2>

                        <p>
                            Pronouns: {rider.pronouns}
                        </p>

                        <p>
                            {rider.mountain}
                        </p>

                        <div className="sport-options">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={rider.sport === "Skiing"}
                                    disabled
                                />
                                Ski
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={rider.sport === "Snowboarding"}
                                    disabled
                                />
                                Snowboard
                            </label>
                        </div>
                    </div>
                </div>

                <div className="skill-section">
                    <h3>Skill Level</h3>

                    <div className="skill-bar">
                        <div
                            className="skill-fill"
                            style={{
                                width: `${skillLevels[rider.skill]}%`
                            }}
                        />

                        <div
                            className="skill-marker"
                            style={{
                                left: `${skillLevels[rider.skill]}%`
                            }}
                        />
                    </div>

                    <div className="skill-labels">
                        <span>Beginner</span>
                        <span>Intermediate</span>
                        <span>Advanced</span>
                    </div>
                </div>

                <div className="rider-details">

                    <div>
                        <h3>Terrain Preference</h3>
                        <p>{rider.terrain}</p>
                    </div>

                    <div>
                        <h3>Availability</h3>
                        <p>{rider.availability}</p>
                    </div>

                    <div className="full-section">
                        <h3>About Me</h3>
                        <p>{rider.about}</p>
                    </div>

                    <div className="full-section">
                        <h3>Riding Style</h3>
                        <p>{rider.ridingStyle}</p>
                    </div>

                </div>
            </div>

            <div className="matching-actions">

                <div className="matching-action">
                    <button
                        className="action-button pass-button"
                        onClick={nextRider}
                        aria-label="No Thanks"
                    >
                        ✕
                    </button>

                    <span>No Thanks</span>
                </div>

                <div className="matching-action">
                    <button
                        className="action-button group-button"
                        onClick={() => setShowGroups(true)}
                        aria-label="Browse Group Posts"
                    >
                        👥
                    </button>

                    <span>Group Posts</span>
                </div>

                <div className="matching-action">
                    <button
                        className="action-button chat-button"
                        onClick={sendRequest}
                        aria-label="Request to Chat"
                    >
                        💬
                    </button>

                    <span>Request to Chat</span>
                </div>

            </div>
        </div>
    );
}

export default Matching;
