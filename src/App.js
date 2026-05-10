import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState("");

  return (
    <div className="container">
      <h1>Resume Maker App</h1>

      <input
        type="text"
        placeholder="Enter Your Name"
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        placeholder="Enter Skills"
        onChange={(e) => setSkills(e.target.value)}
      />

      <textarea
        placeholder="Enter Education"
        onChange={(e) => setEducation(e.target.value)}
      />

      <div className="resume">
        <h2>{name}</h2>

        <h3>Skills</h3>
        <p>{skills}</p>

        <h3>Education</h3>
        <p>{education}</p>
      </div>
    </div>
  );
}

export default App;
