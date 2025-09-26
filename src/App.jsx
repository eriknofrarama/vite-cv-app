import React from "react";
import CVHeader from "./components/CVHeader";
import CVCard from "./components/CVCard";
import CVFooter from "./components/CVFooter";
import "./App.css"; // styling utama

function App() {
  const cvData = {
    name: "Erik Nofra Rama",
    title: "Full Stack Developer",
    email: "erik@gmail.com",
    phone: "+62 812-3456-7890",
    about:
      "Saya adalah seorang developer dengan pengalaman dalam React, Node.js, dan Cloud Engineering.",
    skills: ["React", "JavaScript", "Node.js", "HTML", "CSS"],
    experience: [
      {
        company: "PT Jayabana Sinergi Utama",
        role: "HSE Officer",
        year: "2024 - Sekarang",
      },
      {
        company: "Diskominfo Kota Pariaman",
        role: "Web Developer",
        year: "2023",
      },
    ],
  };

  return (
    <div className="cv-container">
      <CVHeader name={cvData.name} title={cvData.title} />
      <CVCard data={cvData} />
      <CVFooter email={cvData.email} phone={cvData.phone} />
    </div>
  );
}

export default App;
