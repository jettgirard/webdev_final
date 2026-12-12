import { useState } from "react";
import { supabase } from "./supabaseClient";

function Landing({ setPage, onAuthSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setStatusMessage("");
    setLoading(true);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });

        if (error) {
          setErrorMessage(error.message);
          return;
        }

        // When email confirmation is off, data.session exists immediately
        if (data.session) {
          onAuthSuccess?.({ user: data.user, isNewUser: true });
          setPage(3);
        } else {
          setStatusMessage(
            "Account created! Check your email to confirm your address, then log in."
          );
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          setErrorMessage(error.message);
          return;
        }

        onAuthSuccess?.({ user: data.user, isNewUser: false });
        setPage(3);
      }
    } catch (err) {
      setErrorMessage("Something went wrong while contacting authentication.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="landing">
      <img src="images/logo.png" className="logo" alt="SlopeMates Logo" />
      <h1>SlopeMates</h1>
      <p>Find your next riding partner.</p>

      <form id="login-form" onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <button type="submit" disabled={loading}>
          {loading
            ? "Please wait..."
            : isSignUp
            ? "Create Account"
            : "Login"}
        </button>
      </form>

      {errorMessage && <p role="alert">{errorMessage}</p>}
      {statusMessage && <p>{statusMessage}</p>}

      <button
        type="button"
        onClick={() => {
          setIsSignUp((prev) => !prev);
          setErrorMessage("");
          setStatusMessage("");
        }}
      >
        {isSignUp
          ? "Already have an account? Login"
          : "Need an account? Create Account"}
      </button>
    </div>
  );
}

export default Landing;