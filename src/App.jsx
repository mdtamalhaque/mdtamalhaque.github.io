

import { motion } from "framer-motion";
import "./App.css";
import "./App.css";

function App() {
  return (
    <main className="portfolio">
      <nav className="navbar">
        <h2>TAMAL<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="contact-btn">Let's Talk ↗</button>
      </nav>
<a href="#kai" className="floating-kai">
  🤖 Chat with KAI
</a>
      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="eyebrow">WELCOME TO MY DIGITAL SPACE</p>

          <h1>Hi, I'm <span>Tamal.</span></h1>

          <h2>Building the Future with Code.</h2>

          <p className="description">
            I'm a developer passionate about Python,
            Artificial Intelligence and creating digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              
            </a>

            <a href="#about" className="secondary-btn">
              About Me
            </a>
          </div>

         <div className="socials">Python | AI | Developer</div>
        </motion.div>

        <motion.div
          className="orb"
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <div className="orb-inner">T</div>
        </motion.div>
      </section>

      <section className="about" id="about">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h2>Turning Ideas Into Reality.</h2>
        <p>Learning, building and exploring the world of technology.</p>
      </section>

      <section className="projects" id="projects">

      <section className="skills" id="skills">
        <p className="eyebrow">WHAT I KNOW</p>
        <h2>My Skills</h2>
        <div className="skills-grid">
          <div className="skill-card">Python</div>
          <div className="skill-card">C Programming</div>
          <div className="skill-card">Artificial Intelligence</div>
          <div className="skill-card">HTML & CSS</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React</div>
        </div>
      </section>

        <p className="eyebrow">MY WORK</p>
        <h2>Featured Projects</h2>

        <div className="project-card">
         
          <h3>KAI – AI Chatbot</h3>
          <p>An AI assistant built using Python and Groq.</p>
          <span>Python · AI · Groq</span>
        </div>
      </section>

<section className="kai-chat" id="kai">
  <p className="eyebrow">MEET MY AI ASSISTANT</p>
  <h2>Chat with KAI</h2>
  <p>My personal AI assistant, powered by Python and Groq.</p>
  <iframe
   src="https://kai-mdtamalhaque.streamlit.app/?embed=true"
    title="KAI AI Chatbot"
    width="100%"
    height="600"
    style={{ border: "none", borderRadius: "15px" }}
  />
</section>

      <footer id="contact">
        <h2>Let's Build Something Amazing.</h2>
        <p>© 2026 Tamal. All rights reserved.</p>
      </footer>
    </main>
  );
}

export default App;
