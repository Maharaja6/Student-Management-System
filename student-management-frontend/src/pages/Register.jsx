
import { useState } from "react";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const studentData = {
      name: name,
      email: email,
      age: Number(age),
      course: course
    };

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "https://student-management-system-oyus.onrender.com/students",
        studentData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Student registered successfully!");

      setName("");
      setEmail("");
      setAge("");
      setCourse("");

    } catch (error) {
      if (error.response?.status === 409) {
        alert(error.response.data.detail);
      } else {
        console.log(error);
        alert("Registration failed!");
      }
    }
  };

  return (
    <div>
      <h1>Register Student</h1>

      <form onSubmit={handleSubmit} className="register-form">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          min="1"
          max="100"
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit" className="register-btn">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
