

import React, { useState } from 'react';
import {
  FaPython, FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGithub, FaGitAlt
} from 'react-icons/fa';
import { SiMongodb } from 'react-icons/si';
import { AiFillMail, AiFillPhone, AiFillLinkedin, AiFillHome } from 'react-icons/ai';

const App = () => {
  const [activeSection, setActiveSection] = useState('about');

  const SectionButton = ({ name }) => (
    <button
      onClick={() => setActiveSection(name)}
      className={`btn btn-outline-warning m-2 px-3 rounded-pill fw-medium ${
        activeSection === name ? 'active shadow animate__animated animate__pulse' : ''
      }`}
    >
      {name.charAt(0).toUpperCase() + name.slice(1)}
    </button>
  );

  return (
    <div className="bg-light text-dark min-vh-100">
      {/* Header */}
      <header className="text-center py-5 animate__animated animate__fadeInDown">
        <img
          src="./profile.jpeg"
          alt="Varshini S"
          className="rounded-circle border border-warning shadow"
          style={{ width: '100px', height: '100px', objectFit: 'cover' }}
        />
        <h1 className="mt-3 text-warning fw-bold">VARSHINI S</h1>
        <div className="d-flex flex-column align-items-center gap-1 mt-2 text-muted small animate__animated animate__fadeIn">
          <p><AiFillMail /><a href="mailto:varshinisakthivel18@gmail.com" className="text-decoration-underline"></a> varshinisakthivel18@gmail.com</p>
          <p><AiFillPhone /> 6380997220</p>
          <p><AiFillLinkedin /> <a href="https://www.linkedin.com/in/varshini-s-/" className="text-decoration-underline">linkedin.com/in/varshinis</a></p>
          <p><FaGithub /> <a href="https://github.com/Varsha-hub-create" className="text-decoration-underline">github.com/Varsha-hub-create</a></p>
          <p><AiFillHome /> Dharmapuri, Tamil Nadu</p>
        </div>
      </header>

      {/* Nav Buttons */}
      <nav className="d-flex justify-content-center flex-wrap mb-4 animate__animated animate__fadeInUp">
        <SectionButton name="about" />
        <SectionButton name="skills" />
        <SectionButton name="projects" />
        <SectionButton name="certifications" />
      </nav>

      {/* Main Content */}
      <main className="container pb-5">
        {activeSection === 'about' && (
          <section className="animate__animated animate__fadeIn">
            <h2 className="text-warning fw-bold">Career Objective</h2>
            <p>
              B.Tech graduate in Information Technology (CGPA 9.33/10) and fresher ready to learn fast and contribute across the stack, from feature builds 
to bug fixes. Built and shipped three end-to-end projects — a JWT-secured event booking platform, a real-time weather app, and an NLP-driven 
task assistant — and completed a 3-month full-stack internship at One to Infinity delivering front-end and back-end features into production.`133`
            </p>

            <h2 className="text-warning fw-bold mt-4">Education</h2>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">B.Tech IT, SNS College of Engineering – CGPA: 9.33/10 (2022–2026)</li>
              <li className="list-group-item">Higher Secondary School, Avvaiyar Govt Girls HSS – 86% (2021–2022)</li>
              <li className="list-group-item">Secondary School, Avvaiyar Govt Girls HSS – 79.4% (2019–2020)</li>
            </ul>
          </section>
        )}

        {activeSection === 'skills' && (
  <section className="animate__animated animate__zoomIn">
    <h2 className="text-warning fw-bold text-center mb-4">Skills</h2>
    <div className="row g-4 text-center">
      {[
        { icon: <FaPython size={36} />, label: 'Python' },
        { icon: <SiMongodb size={36} />, label: 'MongoDB' },
        { icon: <FaReact size={36} />, label: 'React' },
        { icon: <FaNodeJs size={36} />, label: 'Node.js' },
        { icon: <FaHtml5 size={36} />, label: 'HTML' },
        { icon: <FaCss3Alt size={36} />, label: 'CSS' },
        { icon: <FaGithub size={36} />, label: 'GitHub' },
        { icon: <FaGitAlt size={36} />, label: 'Git' }
      ].map((skill, i) => (
        <div className="col-6 col-sm-3" key={i}>
          <div className="p-3 border rounded shadow-sm hover-shadow animate__animated animate__fadeInUp">
            {skill.icon}
            <p className="mt-2">{skill.label}</p>
          </div>
        </div>
      ))}
    </div>

            <div className="row row-cols-1 row-cols-md-2 g-3 mt-4">
  {/* Spreadsheet */}
  <div className="d-flex align-items-center gap-3 animate__animated animate__fadeInLeft">
    <img src="./excel.png" alt="Excel Icon" width="40" height="40" className="rounded shadow-sm" />
    <p className="mb-0"><strong>Spreadsheet:</strong> MS Excel</p>
  </div>

  {/* Platforms */}
  <div className="d-flex align-items-center gap-3 animate__animated animate__fadeInRight">
    <img src="./platform.jpg" alt="VS Code Icon" width="40" height="40" className="rounded shadow-sm" />
    <p className="mb-0"><strong>Platforms:</strong> VS Code, Jupyter</p>
  </div>

  {/* Languages */}
  <div className="d-flex align-items-center gap-3 animate__animated animate__fadeInLeft">
    <img src="./language.png" alt="Languages Icon" width="40" height="40" className="rounded shadow-sm" />
    <p className="mb-0"><strong>Languages:</strong> Tamil, English, Telugu</p>
  </div>

  {/* Soft Skills */}
  <div className="d-flex align-items-center gap-3 animate__animated animate__fadeInRight">
    <img src="./softskills.jpg" alt="Soft Skills Icon" width="40" height="40" className="rounded shadow-sm" />
    <p className="mb-0"><strong>Soft Skills:</strong> Teamwork, Problem Solving</p>
  </div>
</div>

          </section>
        )}

       {activeSection === 'projects' && (
  <section className="animate__animated animate__fadeInLeft">
    <h2 className="text-warning fw-bold mb-4 text-center">Projects</h2>
    <div className="row g-4">
      {/* Project 1 */}
      <div className="col-md-4">
        <div className="card h-100 shadow-sm animate__animated animate__zoomIn">
          <img
            src="./voice.jpg" 
            alt="AI Assistant Project"
            className="card-img-top"
            style={{ height: '180px', objectFit: 'cover' }}
          />
          <div className="card-body">
            <h5 className="card-title text-warning">AI-Assistant using Python</h5>
            <p className="card-text text-muted">
              Python-based chatbot for NLP and intelligent suggestions. (Mar–Apr 2023)
            </p>
          </div>
        </div>
      </div>

      {/* Project 2 */}
      <div className="col-md-4">
        <div className="card h-100 shadow-sm animate__animated animate__zoomIn">
          <img
            src="./recipe.jpg" // 👉 Replace with actual image path
            alt="Recipe Finder Project"
            className="card-img-top"
            style={{ height: '180px', objectFit: 'cover' }}
          />
          <div className="card-body">
            <h5 className="card-title text-warning">Recipe Finder using React</h5>
            <p className="card-text text-muted">
              Built using React, MongoDB, and integrated APIs. (Aug–Sep 2024)
            </p>
          </div>
        </div>
      </div>

      {/* Project 3 */}
      <div className="col-md-4">
        <div className="card h-100 shadow-sm animate__animated animate__zoomIn">
          <img
            src="./book.jpg" // 👉 Replace with actual image path
            alt="Book Shelf Project"
            className="card-img-top"
            style={{ height: '180px', objectFit: 'cover' }}
          />
          <div className="card-body">
            <h5 className="card-title text-warning">Book-Shelf using React</h5>
            <p className="card-text text-muted">
              Full-stack book manager with CRUD using React & MongoDB. (Jan–Feb 2025)
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
)}

       {activeSection === 'certifications' && (
  <section className="animate__animated animate__fadeInRight">
    <h2 className="text-warning fw-bold mb-3">Certifications & Patents</h2>
    <ul className="list-group">
      {/* Patent */}
      <li className="list-group-item d-flex align-items-center gap-3 animate__animated animate__fadeInLeft">
        <img src="./iot.jpg" alt="Patent Icon" width="30" height="30" />
        <span><strong>Patent:</strong> IoT-Enhanced Obstacle Detection</span>
      </li>

      {/* Excel Certificate */}
      <li className="list-group-item d-flex align-items-center gap-3 animate__animated animate__fadeInRight">
        <img src="./excel.png" alt="Excel Certificate Icon" width="30" height="30" />
        <span><strong>Certification:</strong> MS Excel – Simplilearn</span>
      </li>

      {/* Mythonova Certificate */}
      <li className="list-group-item d-flex align-items-center gap-3 animate__animated animate__fadeInLeft">
        <img src="./hack.png" alt="Python Icon" width="30" height="30" />
        <span><strong>Certification:</strong> Mythonova – IIIT Sri City</span>
      </li>

      {/* AI Masterclass */}
      <li className="list-group-item d-flex align-items-center gap-3 animate__animated animate__fadeInRight">
        <img src="./ml.jpg" alt="AI Icon" width="30" height="30" />
        <span><strong>Masterclass:</strong> 30 Days AI – NoviTech</span>
      </li>
    </ul>
  </section>
)}

      </main>

      <footer className="bg-dark text-light text-center py-3 mt-5">
        © 2025 Varshini S — Built with React, Bootstrap & Animate.css
      </footer>
    </div>
  );
};

export default App;
