import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function SignUp() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      await axios.post("https://student-management-system-oyus.onrender.com/admin/register", {
        username: username,
        password: password
      });

      setSuccessMessage("Your account has been created. Please log in.");
      setTimeout(() => navigate("/login"), 900);
    } catch (error) {
      if (error.response?.status === 409) {
        setErrorMessage("That username is already taken. Please choose another.");
      } else {
        setErrorMessage(
          error.response?.data?.detail || "Unable to create your account. Please try again."
        );
      }
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />

      <Link to="/" className="auth-brand">
        <span className="brand-mark">S</span>
        <span>Student<span className="brand-accent">Hub</span></span>
      </Link>

      <section className="auth-layout signup-layout">
        <div className="auth-aside">
          <span className="section-kicker">GET STARTED</span>
          <h1>Build a more organized student workspace.</h1>
          <p>Create your admin account to manage student records from one secure, easy-to-use dashboard.</p>
          <div className="auth-aside-points">
            <span><b>✓</b> One place for student information</span>
            <span><b>✓</b> Simple record management</span>
            <span><b>✓</b> Protected admin workspace</span>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-heading">
            <span className="auth-card-icon">✦</span>
            <span className="section-kicker">CREATE YOUR ACCOUNT</span>
            <h2>Sign up</h2>
            <p>Enter your details to get started.</p>
          </div>

          <form onSubmit={handleSignUp} className="auth-form">
            <label htmlFor="signup-username">Username</label>
            <input
              id="signup-username"
              type="text"
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />

            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />

            <label htmlFor="signup-confirm-password">Confirm password</label>
            <input
              id="signup-confirm-password"
              type="password"
              placeholder="Enter your password again"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />

            {errorMessage && <div className="form-message form-error" role="alert">{errorMessage}</div>}
            {successMessage && <div className="form-message form-success" role="status">{successMessage}</div>}

            <button type="submit" className="button button-primary auth-submit">Create account <span>→</span></button>
          </form>

          <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
          <Link to="/" className="back-home">← Back to home</Link>
        </div>
      </section>
    </main>
  );
}

export default SignUp;
