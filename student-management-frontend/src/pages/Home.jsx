import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get(
      "https://student-management-system-oyus.onrender.com/students",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <main className="dashboard-page">
      <section className="dashboard-welcome">
        <div>
          <span className="section-kicker">YOUR WORKSPACE</span>
          <h1>Dashboard overview</h1>
          <p>Here’s a quick look at your student management workspace.</p>
        </div>
        <Link to="/register" className="button button-primary dashboard-add-button">
          <span>＋</span> Add a student
        </Link>
      </section>

      <section className="dashboard-stats">
        <article className="dashboard-stat-card">
          <div className="stat-icon stat-icon-indigo">♙</div>
          <div><span className="stat-label">TOTAL STUDENTS</span><strong>{students.length}</strong><small>Records in your workspace</small></div>
        </article>
        <article className="dashboard-stat-card">
          <div className="stat-icon stat-icon-teal">▤</div>
          <div><span className="stat-label">RECORD MANAGEMENT</span><strong>Simple</strong><small>View, edit and organize</small></div>
        </article>
      </section>

      <section className="dashboard-lower-grid">
        <article className="dashboard-panel">
          <div className="panel-heading"><div><span className="section-kicker">GET THINGS DONE</span><h2>Quick actions</h2></div></div>
          <div className="quick-action-list">
            <Link to="/register" className="quick-action">
              <span className="quick-action-icon quick-icon-indigo">＋</span>
              <span><b>Register a student</b><small>Add a new student record</small></span>
              <span className="quick-arrow">→</span>
            </Link>
            <Link to="/students" className="quick-action">
              <span className="quick-action-icon quick-icon-teal">⌕</span>
              <span><b>View student records</b><small>Search, edit or remove records</small></span>
              <span className="quick-arrow">→</span>
            </Link>
          </div>
        </article>

        <article className="dashboard-note-panel">
          <span className="note-sparkle">✦</span>
          <span className="section-kicker">STAY ORGANIZED</span>
          <h2>All your student details, in one place.</h2>
          <p>Use your workspace to keep records clear, updated, and easy to find.</p>
          <Link to="/students">Explore students <span>→</span></Link>
        </article>
      </section>
    </main>
  );
}

export default Home;
