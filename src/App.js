import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

import Landing from "./Landing";
import Matching from "./Matching";
import Messages from "./Messages";
import Profile from "./Profile";
import Navbar from "./Navbar";

function App() {
  const [page, setPage] = useState(0);
  const [user, setUser] = useState(null);
  const [isNewUser, setIsNewUser] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setUser(data.session.user);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === "SIGNED_OUT") {
        setIsNewUser(false);
        setPage(0);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  function handleAuthSuccess({ user: authedUser, isNewUser: createdAccount }) {
    setUser(authedUser);
    setIsNewUser(Boolean(createdAccount));
  }

  function handleProfileSaved() {
    // Once saved to Supabase, treat subsequent visits to Profile as an existing profile
    setIsNewUser(false);
    setPage(1);
  }

  if (page === 0) {
    return <Landing setPage={setPage} onAuthSuccess={handleAuthSuccess} />;
  } else if (page === 1) {
    return (
      <>
        <Navbar setPage={setPage} />
        <Matching />
      </>
    );
  } else if (page === 2) {
    return (
      <>
        <Navbar setPage={setPage} />
        <Messages />
      </>
    );
  } else if (page === 3) {
    return (
      <>
        <Navbar setPage={setPage} />
        <Profile
          setPage={setPage}
          user={user}
          isNewUser={isNewUser}
          onProfileSaved={handleProfileSaved}
        />
      </>
    );
  }

  return null;
}

export default App;