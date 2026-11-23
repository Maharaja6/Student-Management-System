import { Link } from "react-router-dom";

function Landing() {
  return (
    <main className="landing-page">
      <header className="landing-nav">
        <Link to="/" className="brand-lockup" aria-label="StudentHub home">
          <span className="brand-mark">S</span>
          <span>Student<span className="brand-accent">Hub</span></span>
        </Link>

        <nav className="landing-nav-actions" aria-label="Main navigation">
          <Link to="/login" className="nav-login">Log in</Link>
          <Link to="/signup" className="button button-primary nav-signup">Create account</Link>
        </nav>
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> SIMPLE. ORGANIZED. SMART.</div>
          <h1>Every student.<br /><span>One clear picture.</span></h1>
          <p className="hero-description">
            A smarter way to manage student records, keep information organized,
            and stay on top of every detail — all from one simple workspace.
          </p>

          <div className="hero-actions">
            <Link to="/login" className="button button-primary button-large">
              Access your dashboard <span aria-hidden="true">→</span>
            </Link>
            <Link to="/signup" className="button button-secondary button-large">
              Create an account
            </Link>
          </div>

          <div className="hero-trust">
            <span className="trust-icon">✓</span>
            Secure admin access
            <span className="trust-divider">•</span>
            Organized student records
          </div>
        </div>

        <div className="hero-visual" aria-label="Student management dashboard preview">
          <div className="visual-glow" />
          <div className="preview-window">
            <div className="preview-topbar">
              <div className="preview-dots"><i /><i /><i /></div>
              <span>STUDENTHUB / OVERVIEW</span>
              <span className="preview-status"><b /> LIVE</span>
            </div>
            <div className="preview-content">
              <div className="preview-sidebar">
                <div className="sidebar-logo">S</div>
                <span className="sidebar-item active">▦</span>
                <span className="sidebar-item">♙</span>
                <span className="sidebar-item">＋</span>
                <span className="sidebar-item sidebar-bottom">⚙</span>
              </div>
              <div className="preview-main">
                <div className="preview-heading">
                  <div><small>MONDAY, YOUR WORKSPACE</small><h3>Dashboard overview</h3></div>
                  <div className="preview-avatar">A</div>
                </div>
                <div className="preview-stat-grid">
                  <div className="preview-stat"><span>Total students</span><strong>248</strong><small>↗ Your records</small></div>
                  <div className="preview-stat"><span>Active courses</span><strong>12</strong><small>Organized in one place</small></div>
                </div>
                <div className="preview-list">
                  <div className="preview-list-head"><strong>Recent student records</strong><span>VIEW ALL</span></div>
                  <div className="preview-student"><span className="student-avatar avatar-purple">AK</span><span><b>Arun Kumar</b><small>Computer Science</small></span><em>ACTIVE</em></div>
                  <div className="preview-student"><span className="student-avatar avatar-blue">PS</span><span><b>Priya Sharma</b><small>Information Technology</small></span><em>ACTIVE</em></div>
                  <div className="preview-student"><span className="student-avatar avatar-green">RV</span><span><b>Rahul Varma</b><small>Data Science</small></span><em>ACTIVE</em></div>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-note"><span className="floating-check">✓</span><span><b>All in one place</b><small>Your records, neatly organized</small></span></div>
        </div>
      </section>

      <section className="landing-features">
        <div className="feature-heading">
          <span className="section-kicker">BUILT FOR CLARITY</span>
          <h2>Everything you need to stay organized.</h2>
          <p>Spend less time managing records and more time focusing on students.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card"><span className="feature-icon feature-indigo">▤</span><h3>Student records</h3><p>Keep student details together in one easy-to-access place.</p></article>
          <article className="feature-card"><span className="feature-icon feature-teal">⌕</span><h3>Quick search</h3><p>Find the student information you need without the extra steps.</p></article>
          <article className="feature-card"><span className="feature-icon feature-amber">♢</span><h3>Secure access</h3><p>Admin sign-in and protected pages help keep your workspace private.</p></article>
        </div>
      </section>

      <footer className="landing-footer">
        <Link to="/" className="footer-brand">StudentHub</Link>
        <span>Student management, made clearer.</span>
      </footer>
    </main>
  );
}

export default Landing;
