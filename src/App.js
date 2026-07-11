import "./App.css";
import profile from "./profile.jpg.jpeg";

function App() {
  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Eishu Jain</h2>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <img
          src={profile}
          alt="Eishu Jain"
          className="profile-img"
        />

        <h1>Hi, I'm Eishu Jain</h1>

        <h3>BCA Student | React Learner | Aspiring Full Stack Developer</h3>

        <p>
          Passionate about building responsive websites and learning modern web
          technologies.
        </p>

        <a href="/resume.pdf" download>
          <button>Download Resume</button>
        </a>
      </section>

      {/* About */}
      <section id="about" className="card">
        <h2>About Me</h2>

        <p>
          Hello! I'm Eishu Jain, pursuing BCA at VIPS. I enjoy learning React,
          JavaScript, APIs, SQL and Git while building real-world projects.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="card">
        <h2>Skills</h2>

        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>SQL</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>DBMS</span>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="card">
        <h2>Projects</h2>

        <div className="project">
          <h3>Personal Portfolio Website</h3>
          <p>Built using React with responsive design.</p>
        </div>

        <div className="project">
          <h3>CA Compliance App</h3>
          <p>
            A React-based web application developed during my internship for
            compliance-related tasks.
          </p>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="card">
        <h2>Education</h2>

        <p>
          Bachelor of Computer Applications (BCA)
          <br />
          Vivekananda Institute of Professional Studies (VIPS)
          <br />
          2025 – Present
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="card">
        <h2>Contact</h2>

        <p>📧 Email: eishu0607@gmail.com</p>

        <p>
          💻 GitHub:{" "}
          <a
            href="https://github.com/eishu0607-cmd"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub
          </a>
        </p>

        <p>
          💼 LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/eishujain"
            target="_blank"
            rel="noreferrer"
          >
            Visit LinkedIn
          </a>
        </p>
      </section>
    </div>
  );
}

export default App;