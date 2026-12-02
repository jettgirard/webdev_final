
function Landing({ setPage }) {
    function handleLogin(event) {
        event.preventDefault();
        const username = document.getElementById("usernameInput").value;
        localStorage.setItem("savedUsername", username);
        setPage(3);
    }

    return (
        <div className="landing">
            <img src="images/logo.png" class="logo" alt="SlopeMates Logo" />
            <h1>SlopeMates</h1>
            <p>Find your next riding partner.</p>

            <form id="login-form" onSubmit={handleLogin}>
                <input type="text" id="usernameInput" placeholder="Username" />
                <input type="password" placeholder="Password" />
                <button type="submit">Login</button>
            </form>

            <button onClick={() => setPage(1)}>
                Create Account
            </button>
        </div>
    );
}

export default Landing;
