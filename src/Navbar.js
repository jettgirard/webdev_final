
function Navbar({ setPage }) {
    return (
        <nav className="navbar">
            <button onClick={() => setPage(1)}>
                Matching
            </button>

            <button onClick={() => setPage(2)}>
                Messages
            </button>

            <button onClick={() => setPage(3)}>
                Profile
            </button>
        </nav>
    );
}

export default Navbar;
