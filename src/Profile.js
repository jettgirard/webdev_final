
function Profile({ setPage }) {
    return (
        <div className="profile">
            <h1>My Profile</h1>

            {/* Profile information and preferences */}

            <button onClick={() => setPage(1)}>
                Save Profile
            </button>

            <button onClick={() => setPage(0)}>
                Logout
            </button>
        </div>
    );
}

export default Profile;
