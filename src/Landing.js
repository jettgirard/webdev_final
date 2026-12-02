
function Landing({ setPage }) {
    return (
        <div className="landing">
            <h1>SlopeMates</h1>
            <p>Find your next riding partner.</p>

            <input type="text" placeholder="Username" />
            <input type="password" placeholder="Password" />

            <button onClick={() => setPage(3)}>
                Login
            </button>

            <button onClick={() => setPage(1)}>
                Create Account
            </button>
        </div>
    );
}

export default Landing;
