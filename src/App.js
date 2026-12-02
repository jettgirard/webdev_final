
import { useState } from "react";

import Landing from "./Landing";
import Matching from "./Matching";
import Messages from "./Messages";
import Profile from "./Profile";
import Navbar from "./Navbar";

function App() {
    const [page, setPage] = useState(0);

    if (page === 0) {
        return <Landing setPage={setPage} />;
    } 
    else if (page === 1) {
        return (
            <>
                <Navbar setPage={setPage} />
                <Matching />
            </>
        );
    } 
    else if (page === 2) {
        return (
            <>
                <Navbar setPage={setPage} />
                <Messages />
            </>
        );
    } 
    else if (page === 3) {
        return (
            <>
                <Navbar setPage={setPage} />
                <Profile setPage={setPage} />
            </>
        );
    }

    return null;
}

export default App;
