
import { motion } from "framer-motion";
import "./App.css";

const skills = [
  { title: "Programming", items: ["Python", "C Programming"] },
  { title: "Data Science", items: ["Data Analysis", "Data Visualization", "Statistics — Learning"] },
  { title: "Cyber Security", items: ["Security Fundamentals", "Network Security — Learning"] },
  { title: "AI & Machine Learning", items: ["Artificial Intelligence", "Machine Learning — Learning"] },
  { title: "Web Development", items: ["HTML", "CSS", "JavaScript"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code"] }
];

function App() {
  return (
    <main className="portfolio">
      <nav className="navbar">
        <a className="logo" href="#home">TAMAL<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="contact-btn" href="#contact">Let's Talk ↗</a>
      </nav>

      <a href="#kai" className="floating-kai">✦ Chat with KAI</a>

      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p className="eyebrow">WELCOME TO MY DIGITAL WORLD</p>

          <h1>
            Hi, I'm <span>Tamal.</span>
          </h1>

          <h2>BCA Student | Future Tech Creator</h2>

          <p className="description">
            I'm a first-year BCA student specializing in Data Science
            and Cyber Security. I'm passionate about Python, Artificial
            Intelligence and building meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work ↗
            </a>
            <a href="#about" className="secondary-btn">
              About Me
            </a>
          </div>

          <div className="socials">
            <span>PYTHON</span>
            <span>AI</span>
            <span>DATA SCIENCE</span>
            <span>CYBER SECURITY</span>
          </div>
        </motion.div>

        <motion.div
          className="globe-wrap"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <div className="globe">
            <div className="globe-line line-one"></div>
            <div className="globe-line line-two"></div>
            <div className="globe-line line-three"></div>
            <div className="globe-core">T</div>
          </div>
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="globe-label">DIGITAL EXPLORER</div>
        </motion.div>
      </section>

      <section className="about section" id="about">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h2>Curiosity Into <span>Creation.</span></h2>
        <p className="section-description">
          I'm Tamal, a first-year BCA student specializing in Data Science
          and Cyber Security. I enjoy learning how intelligent systems work,
          exploring data, and building practical projects using Python and
          modern web technologies. My goal is to grow my skills in AI,
          Data Science and Cyber Security while creating useful technology.
        </p>
        <div className="about-note">
          <span className="status-dot"></span>
          Currently learning, experimenting and building.
        </div>
      </section>

      <section className="skills section" id="skills">
        <p className="eyebrow">MY TECHNOLOGY TOOLKIT</p>
        <h2>Skills & <span>Expertise.</span></h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <span className="card-number">0{index + 1}</span>
              <h3>{skill.title}</h3>
              <div className="skill-tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="projects section" id="projects">
        <p className="eyebrow">SELECTED WORK</p>
        <h2>Featured <span>Projects.</span></h2>

        <div className="project-grid">
          <motion.div
            className="project-card"
            whileHover={{ y: -8 }}
          >
            <div className="project-icon">✦</div>
            <p className="project-type">AI • PYTHON</p>
            <h3>KAI — AI Assistant</h3>
            <p>
              A personal AI assistant built with Python, Streamlit
              and Groq, designed to help users interact with AI.
            </p>
            <a href="#kai">Explore KAI ↗</a>
          </motion.div>
        </div>
      </section>

      <section className="kai-chat section" id="kai">
        <p className="eyebrow">MY PERSONAL AI ASSISTANT</p>
        <h2>Meet <span>KAI.</span></h2>
        <p className="section-description">
          Ask questions and explore my AI assistant.
        </p>

       
<div className="kai-frame">
  <iframe
    src="https://kai-mdtamalhaque.streamlit.app/?embed=true"
    title="KAI AI Chatbot"
    width="100%"
    height="850"
    style={{
      border: "none",
      borderRadius: "16px",
      width: "100%",
      minHeight: "850px"
    }}
    allow="microphone; autoplay"
  />
</div>

      </section>

      <footer id="contact">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
        <h2>Let's Build Something <span>Amazing.</span></h2>
        <p>Learning today. Building tomorrow.</p>
        <p className="copyright">© 2026 Tamal. All rights reserved.</p>
      </footer>
    </main>
  );
}

export default App;
