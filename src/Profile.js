import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import "./styles/Profile.css";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const type = ["Snowboard", "Ski", "Snowboard & Ski"];
const mountains = ["Big Sky", "Bridger"];
const terrain = ["Groomers", "Trees", "Park", "Ridge"];

const DEFAULT_AVATAR = "images/Gerald.png";

function Profile({ setPage, user, isNewUser, onProfileSaved }) {
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // Personal information (blank by default for new sign-ups)
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [pronouns, setPronouns] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState(DEFAULT_AVATAR);

  // Preference states (empty until selected or loaded from DB)
  const [selectedType, setSelectedType] = useState("");
  const [skillLevel, setSkillLevel] = useState("");
  const [selectedMountain, setSelectedMountain] = useState("");
  const [selectedTerrain, setSelectedTerrain] = useState("");

  const activeTypeIndex = type.indexOf(selectedType);
  const activeIndex = LEVELS.indexOf(skillLevel);
  const activeMountainIndex = mountains.indexOf(selectedMountain);
  const activeTerrainIndex = terrain.indexOf(selectedTerrain);

  function resetToBlankProfile() {
    setName("");
    setAge("");
    setPronouns("");
    setBio("");
    setAvatarUrl(DEFAULT_AVATAR);
    setSelectedType("");
    setSkillLevel("");
    setSelectedMountain("");
    setSelectedTerrain("");
  }

  useEffect(() => {
    let isCancelled = false;

    async function loadUserProfile() {
      if (!user?.id) {
        resetToBlankProfile();
        setLoadingProfile(false);
        return;
      }

      setLoadingProfile(true);

      // If user just signed up, start with a blank customizable profile
      if (isNewUser) {
        resetToBlankProfile();
        setLoadingProfile(false);
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("name, age, pronouns, avatar_url, sport, skill_level, mountain, terrain, bio")
        .eq("id", user.id)
        .maybeSingle();

      if (isCancelled) return;

      if (error) {
        console.error("Error loading profile:", error.message);
        resetToBlankProfile();
        setLoadingProfile(false);
        return;
      }

      if (!data) {
        // Signed-in user has no saved profile row yet -> show blank profile
        resetToBlankProfile();
        setLoadingProfile(false);
        return;
      }

      // Populate saved profile values
      setName(data.name ?? "");
      setAge(data.age !== null && data.age !== undefined ? String(data.age) : "");
      setPronouns(data.pronouns ?? "");
      setAvatarUrl(data.avatar_url || DEFAULT_AVATAR);
      setSelectedType(data.sport ?? "");
      setSkillLevel(data.skill_level ?? "");
      setSelectedMountain(data.mountain ?? "");
      setSelectedTerrain(Array.isArray(data.terrain) && data.terrain.length > 0 ? data.terrain[0] : "");
      setBio(data.bio ?? "");
      setLoadingProfile(false);
    }

    loadUserProfile();

    return () => {
      isCancelled = true;
    };
  }, [user, isNewUser]);

  async function handleAvatarChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file (PNG, JPG, WebP, etc.).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be 5 MB or smaller.");
      return;
    }

    if (!user?.id) {
      alert("You must be signed in to upload a profile picture.");
      return;
    }

    setUploadingAvatar(true);

    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const filePath = `${user.id}/avatar.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

      // Append timestamp so the browser renders the newly uploaded image immediately
      setAvatarUrl(`${data.publicUrl}?t=${Date.now()}`);
    } catch (err) {
      console.error("Avatar upload failed:", err.message);
      alert("Could not upload profile picture: " + err.message);
    } finally {
      setUploadingAvatar(false);
      event.target.value = "";
    }
  }

  async function saveProfile() {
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

    if (!user?.id) {
      alert("You must be signed in to save your profile.");
      return;
    }

    setSaving(true);

    // Strip any ?t=... cache-busting query string before storing in Postgres
    const cleanAvatarUrl = avatarUrl ? avatarUrl.split("?")[0] : null;

    const payload = {
      id: user.id,
      name: name.trim(),
      age: Number(age),
      pronouns: pronouns.trim() || null,
      avatar_url: cleanAvatarUrl,
      sport: selectedType || null,
      skill_level: skillLevel || null,
      mountain: selectedMountain || null,
      terrain: selectedTerrain ? [selectedTerrain] : [],
      bio: bio.trim() || null,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase.from("profiles").upsert(payload);

    setSaving(false);

    if (error) {
      console.error("Error saving profile:", error.message);
      alert("Could not save profile: " + error.message);
      return;
    }

    if (onProfileSaved) {
      onProfileSaved();
    } else {
      setPage(1);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setPage(0);
  }

  return (
    <div className="profile">
      <h1>My Profile</h1>

      {loadingProfile ? (
        <div className="box">
          <p>Loading profile...</p>
        </div>
      ) : (
        <div id="profile_holder">
          {/* Profile Picture */}
          <div
            className="box"
            style={{
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <img
              src={avatarUrl || DEFAULT_AVATAR}
              alt="Profile"
              id="profile_picture"
            />

            <label className="profile-buttons" style={{ marginTop: 0 }}>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                disabled={uploadingAvatar || loadingProfile}
                style={{ display: "none" }}
              />
              <span
                role="button"
                tabIndex={0}
                style={{
                  display: "inline-block",
                  padding: "10px 18px",
                  borderRadius: "8px",
                  backgroundColor: "#397da8",
                  color: "white",
                  fontSize: "14px",
                  cursor: uploadingAvatar ? "not-allowed" : "pointer",
                }}
              >
                {uploadingAvatar ? "Uploading..." : "Change Photo"}
              </span>
            </label>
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
                Sport: <strong>{selectedType || "Not selected"}</strong>
              </p>

              <div className="stage-bar">
                {activeTypeIndex >= 0 && (
                  <div
                    className="stage-slider"
                    style={{
                      width: `${100 / type.length}%`,
                      transform: `translateX(${activeTypeIndex * 100}%)`,
                    }}
                  />
                )}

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
                Skill Level: <strong>{skillLevel || "Not selected"}</strong>
              </p>

              <div className="stage-bar">
                {activeIndex >= 0 && (
                  <div
                    className="stage-slider"
                    style={{
                      width: `${100 / LEVELS.length}%`,
                      transform: `translateX(${activeIndex * 100}%)`,
                    }}
                  />
                )}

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
                Mountain: <strong>{selectedMountain || "Not selected"}</strong>
              </p>

              <div className="stage-bar">
                {activeMountainIndex >= 0 && (
                  <div
                    className="stage-slider"
                    style={{
                      width: `${100 / mountains.length}%`,
                      transform: `translateX(${activeMountainIndex * 100}%)`,
                    }}
                  />
                )}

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
                Terrain: <strong>{selectedTerrain || "Not selected"}</strong>
              </p>

              <div className="stage-bar">
                {activeTerrainIndex >= 0 && (
                  <div
                    className="stage-slider"
                    style={{
                      width: `${100 / terrain.length}%`,
                      transform: `translateX(${activeTerrainIndex * 100}%)`,
                    }}
                  />
                )}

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
      )}

      {/* Profile Buttons */}
      <div className="profile-buttons">
        <button
          type="button"
          onClick={saveProfile}
          disabled={saving || loadingProfile || uploadingAvatar}
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;