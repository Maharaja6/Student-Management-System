import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const loginData = {
      username: username,
      password: password
    };

    try {
      const response = await axios.post(
        "https://student-management-system-oyus.onrender.com/admin/login",
        loginData
      );

      localStorage.setItem("token", response.data.access_token);
      console.log("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      setErrorMessage(
        error.response?.status === 401
          ? "Incorrect username or password. Please try again."
          : "Unable to log in right now. Please check the server and try again."
      );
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

      <section className="auth-layout login-layout">
        <div className="auth-aside">
          <span className="section-kicker">WELCOME BACK</span>
          <h1>Your student workspace is just one step away.</h1>
          <p>Sign in to manage student records, review information, and keep everything moving smoothly.</p>
          <div className="auth-aside-points">
            <span><b>✓</b> Manage student information</span>
            <span><b>✓</b> Search and update records</span>
            <span><b>✓</b> A clear view of your workspace</span>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-heading">
            <span className="auth-card-icon">↗</span>
            <span className="section-kicker">ADMIN WORKSPACE</span>
            <h2>Welcome back</h2>
            <p>Enter your credentials to continue.</p>
          </div>

          <form onSubmit={handleLogin} className="auth-form">
            <label htmlFor="login-username">Username</label>
            <input
              id="login-username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            {errorMessage && <div className="form-message form-error" role="alert">{errorMessage}</div>}

            <button type="submit" className="button button-primary auth-submit">Log in <span>→</span></button>
          </form>

          <p className="auth-switch">Don't have an account? <Link to="/signup">Sign up</Link></p>
          <Link to="/" className="back-home">← Back to home</Link>
        </div>
      </section>
    </main>
  );
}

export default Login;
