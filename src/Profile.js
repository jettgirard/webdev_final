import React, { useState, useEffect } from "react";
import "./styles/Profile.css";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const type = ["Snowboard", "Ski", "Snowboard & Ski"];
const mountains = ["Big Sky", "Bridger"];
const terrain = ["Groomers", "Trees", "Park", "Ridge"];

function Profile({ setPage }) {

    // Personal information
    const [name, setName] = useState(() => {
        return localStorage.getItem("profileName") ?? "Gerald Johnson";
    });

    const [age, setAge] = useState(() => {
        return localStorage.getItem("profileAge") ?? "26";
    });

    const [pronouns, setPronouns] = useState(() => {
        return localStorage.getItem("profilePronouns") ?? "He/Him";
    });

    const [bio, setBio] = useState(() => {
        return localStorage.getItem("profileBio") ??
            "I’m Gerald, a 26-year-old intermediate skier looking " +
            "for reliable slope buddies to hit the mountain with " +
            "on my days off. Since I work full time, I try to make " +
            "the most of every free weekend or day off I get on " +
            "the snow. I much prefer skiing with a partner or " +
            "small group rather than going solo—it's safer, more " +
            "fun, and great for keeping the energy up on the lifts. " +
            "I’m most comfortable cruising blue runs and " +
            "occasionally dipping into manageable blacks, so " +
            "I’d love to team up with folks around an intermediate " +
            "pace where nobody feels rushed or held back. Before " +
            "we meet at the base, I’m always down to chat briefly " +
            "about our game plan, safety, and which runs we want " +
            "to tackle.";
    });

    useEffect(() => {
        localStorage.setItem("profileName", name);
        localStorage.setItem("profileAge", age);
        localStorage.setItem("profilePronouns", pronouns);
        localStorage.setItem("profileBio", bio);
    }, [name, age, pronouns, bio]);

    // Type preference
    const [selectedType, setSelectedType] = useState(() => {
        return localStorage.getItem("profileType") || "Snowboard";
    });

    useEffect(() => {
        localStorage.setItem("profileType", selectedType);
    }, [selectedType]);

    const activeTypeIndex = type.indexOf(selectedType);

    // Skill level preference
    const [skillLevel, setSkillLevel] = useState(() => {
        return localStorage.getItem("profileSkillLevel") || "Beginner";
    });

    useEffect(() => {
        localStorage.setItem("profileSkillLevel", skillLevel);
    }, [skillLevel]);

    const activeIndex = LEVELS.indexOf(skillLevel);

    // Mountain preference
    const [selectedMountain, setSelectedMountain] = useState(() => {
        return localStorage.getItem("profileMountain") || "Big Sky";
    });

    useEffect(() => {
        localStorage.setItem("profileMountain", selectedMountain);
    }, [selectedMountain]);

    const activeMountainIndex = mountains.indexOf(selectedMountain);

    // Terrain preference
    const [selectedTerrain, setSelectedTerrain] = useState(() => {
        return localStorage.getItem("profileTerrain") || "Groomers";
    });

    useEffect(() => {
        localStorage.setItem("profileTerrain", selectedTerrain);
    }, [selectedTerrain]);

    const activeTerrainIndex = terrain.indexOf(selectedTerrain);

    // Save profile
    function saveProfile() {
        if (!name.trim()) {
            alert("Please enter your name.");
            return;
        }

        if (
            !age ||
            !Number.isInteger(Number(age)) ||
            Number(age) < 18 ||
            Number(age) > 120
        ) {
            alert("Please enter a valid age between 18 and 120.");
            return;
        }

        setPage(1);
    }

    return (
        <div className="profile">

            <h1>My Profile</h1>

            <div id="profile_holder">

                {/* Profile Picture */}
                <div className="box">
                    <img
                        src="images/Gerald.png"
                        alt="Profile"
                        id="profile_picture"
                    />
                </div>

                {/* Personal Information */}
                <div className="box" id="profile_right_items">

                    <div className="personal-information">

                        <label>
                            Name:
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                maxLength={60}
                            />
                        </label>

                        <label>
                            Age:
                            <input
                                type="number"
                                min="18"
                                max="120"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                            />
                        </label>

                        <label>
                            Pronouns:
                            <input
                                type="text"
                                value={pronouns}
                                onChange={(e) => setPronouns(e.target.value)}
                                maxLength={30}
                            />
                        </label>

                    </div>

                    {/* Sport Preference */}
                    <div className="preferences">
                        <p>
                            Sport: <strong>{selectedType}</strong>
                        </p>

                        <div className="stage-bar">
                            <div
                                className="stage-slider"
                                style={{
                                    width: `${100 / type.length}%`,
                                    transform: `translateX(${activeTypeIndex * 100}%)`
                                }}
                            />

                            {type.map((t) => (
                                <button
                                    key={t}
                                    type="button"
                                    className={`stage-option ${selectedType === t ? "active" : ""}`}
                                    onClick={() => setSelectedType(t)}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Skill Level */}
                    <div className="preferences">
                        <p>
                            Skill Level: <strong>{skillLevel}</strong>
                        </p>

                        <div className="stage-bar">
                            <div
                                className="stage-slider"
                                style={{
                                    width: `${100 / LEVELS.length}%`,
                                    transform: `translateX(${activeIndex * 100}%)`
                                }}
                            />

                            {LEVELS.map((level) => (
                                <button
                                    key={level}
                                    type="button"
                                    className={`stage-option ${skillLevel === level ? "active" : ""}`}
                                    onClick={() => setSkillLevel(level)}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Mountain Preference */}
                    <div className="preferences">
                        <p>
                            Mountain: <strong>{selectedMountain}</strong>
                        </p>

                        <div className="stage-bar">
                            <div
                                className="stage-slider"
                                style={{
                                    width: `${100 / mountains.length}%`,
                                    transform: `translateX(${activeMountainIndex * 100}%)`
                                }}
                            />

                            {mountains.map((mountain) => (
                                <button
                                    key={mountain}
                                    type="button"
                                    className={`stage-option ${selectedMountain === mountain ? "active" : ""}`}
                                    onClick={() => setSelectedMountain(mountain)}
                                >
                                    {mountain}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Terrain Preference */}
                    <div className="preferences">
                        <p>
                            Terrain: <strong>{selectedTerrain}</strong>
                        </p>

                        <div className="stage-bar">
                            <div
                                className="stage-slider"
                                style={{
                                    width: `${100 / terrain.length}%`,
                                    transform: `translateX(${activeTerrainIndex * 100}%)`
                                }}
                            />

                            {terrain.map((t) => (
                                <button
                                    key={t}
                                    type="button"
                                    className={`stage-option ${selectedTerrain === t ? "active" : ""}`}
                                    onClick={() => setSelectedTerrain(t)}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                </div>

                {/* About Me Section */}
                <div id="aboutMe" className="box">

                    <h2>About Me</h2>

                    <textarea
                        id="profile_bio"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell other riders about yourself..."
                        aria-label="About Me"
                        maxLength={1500}
                        rows={10}
                    />

                    <p className="character-count">
                        {bio.length} / 1500 characters
                    </p>

                </div>

            </div>

            {/* Profile Buttons */}
            <div className="profile-buttons">

                <button onClick={saveProfile}>
                    Save Profile
                </button>

                <button
                    className="logout-button"
                    onClick={() => setPage(0)}
                >
                    Logout
                </button>

            </div>

        </div>
    );
}

export default Profile;