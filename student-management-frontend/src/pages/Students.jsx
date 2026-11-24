
import { useState, useEffect } from "react";
import axios from "axios";

function Students() {
  const [students, setStudents] = useState([]);

  const [editId, setEditId] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const [search, setSearch] = useState("");

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "https://student-management-system-oyus.onrender.com/students",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleEdit = (student) => {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);
    setAge(student.age);
    setCourse(student.course);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const updatedData = {
      name,
      email,
      age: Number(age),
      course
    };

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `https://student-management-system-oyus.onrender.com/students/${editId}`,
        updatedData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Student updated successfully!");

      setEditId(null);
      setName("");
      setEmail("");
      setAge("");
      setCourse("");

      fetchStudents();

    } catch (error) {
      if (error.response?.status === 409) {
        alert(error.response.data.detail);
      } else {
        console.log(error);
        alert("Update failed!");
      }
    }
  };

  const handleDelete = async (studentId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `https://student-management-system-oyus.onrender.com/students/${studentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Student deleted successfully!");

      fetchStudents();

    } catch (error) {
      console.log(error);
      alert("Delete failed!");
    }
  };

  return (
    <div className="container">
      <h1>Students List</h1>

      <input
        type="text"
        placeholder="Search student by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {students
        .filter((student) =>
          student.name.toLowerCase().includes(search.toLowerCase())
        ).length === 0 ? (
          <p>No students found!</p>
        ) : (
          students
            .filter((student) =>
              student.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((student) => (
              <div className="student-card" key={student.id}>
                <h3>{student.name}</h3>
                <p>Email: {student.email}</p>
                <p>Age: {student.age}</p>
                <p>Course: {student.course}</p>

                <button
                  className="edit-btn"
                  onClick={() => handleEdit(student)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>

                <hr />
              </div>
            ))
        )}

      {editId !== null && (
        <div>
          <h2>Edit Student</h2>

          <form onSubmit={handleUpdate}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
            />

            <input
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              required
            />

            <button type="submit">Update Student</button>

            <button
              type="button"
              onClick={() => setEditId(null)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Students;
