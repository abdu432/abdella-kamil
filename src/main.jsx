import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const Icon = ({ name, size = 20 }) => {
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 21h14" />
      </>
    ),
    github: (
      <>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.28-.36 6.72-1.61 6.72-7.25A5.65 5.65 0 0 0 19.22 3.3 5.3 5.3 0 0 0 19.08.3S17.9-.08 15 1.8a13.4 13.4 0 0 0-6 0C6.1-.08 4.92.3 4.92.3a5.3 5.3 0 0 0-.14 3A5.65 5.65 0 0 0 3.28 7.3c0 5.63 3.44 6.88 6.72 7.25A4.8 4.8 0 0 0 9 18v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
    mail: (
      <>
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-10 7L2 7" />
      </>
    ),
    code: (
      <>
        <path d="m8 9-5 3 5 3" />
        <path d="m16 9 5 3-5 3" />
        <path d="m14 5-4 14" />
      </>
    ),
    external: (
      <>
        <path d="M15 3h6v6" />
        <path d="M10 14 21 3" />
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    check: <path d="m20 6-11 11-5-5" />,
    menu: (
      <>
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h16" />
      </>
    ),
    close: (
      <>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
};

const skills = [
  {
    group: "Frontend",
    items: [
      "React.js",
      "JavaScript ES6+",
      "HTML5 & CSS3",
      "Responsive Design",
      "REST API Integration",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "JWT Authentication",
      "RESTful APIs",
      "MVC Architecture",
    ],
  },
  {
    group: "Data & Tools",
    items: ["MongoDB", "Mongoose", "Git & GitHub", "Postman", "Vite & npm"],
  },
];

const projects = [
  {
    index: "01",
    title: "Trackly — Job Application Tracker",
    type: "Full-stack  productivity and job-management",
    description:
      "A responsive full-stack application for organizing job applications, tracking progress, and managing the job-search process from one focused dashboard.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    tone: "violet",
    github: "https://github.com/abdu432/",
    live: "#",
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const copyEmail = () => {
    navigator.clipboard?.writeText("hello@yourname.dev");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="app">
      <div className="noise" />
      <header className={scrolled ? "scrolled" : ""}>
        <nav className="container">
          <a href="#home" className="logo" aria-label="Home">
            <span>AK</span>
            <i>.</i>
          </a>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["About", "Skills", "Projects", "Contact"].map((item) => (
              <a key={item} onClick={closeMenu} href={`#${item.toLowerCase()}`}>
                {item}
              </a>
            ))}
            <a className="nav-cta" href="/resume.html" download>
              Résumé <Icon name="download" size={16} />
            </a>
          </div>
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </nav>
      </header>

      <main>
        <section id="home" className="hero container">
          <div className="hero-glow" />
          <div className="hero-copy reveal">
            <div className="eyebrow">
              <span className="status-dot" /> Available for junior roles
            </div>
            <h1>
              I build ideas into
              <br />
              <span>useful products.</span>
            </h1>
            <p className="hero-lead">
              Hi, I’m <strong>Abdella Kamil</strong> — a junior MERN stack developer
              turning complex problems into fast, friendly, and scalable web
              experiences.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn primary">
                Explore my work <Icon name="arrow" />
              </a>
              <a href="#contact" className="btn secondary">
                Let’s talk
              </a>
            </div>
            <div className="social-row">
              <a
                href="https://github.com/abdu432"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Icon name="github" />
              </a>
              <a
                href="https://linkedin.com/in/abdella-kamil-13465342a"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Icon name="linkedin" />
              </a>
              <span></span>
              <small>Addis Ababa, Ethiopia</small>
            </div>
          </div>
          <div
            className="hero-visual reveal delay-1"
            aria-label="Code illustration"
          >
            <div className="orbit orbit-one">
              <span>R</span>
            </div>
            <div className="orbit orbit-two">
              <span>JS</span>
            </div>
            <div className="code-window">
              <div className="window-top">
                <i />
                <i />
                <i />
                <b>developer.js</b>
              </div>
              <pre>
                <code>
                  <em>const</em> developer = {"{"}
                  {`\n`} name: <q>'Abdella Kamil'</q>,{`\n`} stack: [
                  <q>'MongoDB'</q>,{`\n`} <q>'Express'</q>, <q>'React'</q>,{" "}
                  <q>'Node'</q>],{`\n`} focus: <q>'Building with purpose'</q>,
                  {`\n`} ready: <strong>true</strong>
                  {`\n`}
                  {"}"};
                </code>
              </pre>
              <div className="code-status">
                <Icon name="check" size={15} /> Build successful
              </div>
            </div>
          </div>
        </section>

        <section className="marquee-wrap" aria-hidden="true">
          <div className="marquee">
            MONGODB <b>✦</b> EXPRESS.JS <b>✦</b> REACT.JS <b>✦</b> NODE.JS{" "}
            <b>✦</b> JAVASCRIPT <b>✦</b> MONGODB <b>✦</b> EXPRESS.JS <b>✦</b>{" "}
            REACT.JS <b>✦</b> NODE.JS <b>✦</b>
          </div>
        </section>

        <section id="about" className="section container about-grid">
          <div>
            <div className="section-label">
              <span>01</span> About me
            </div>
            <h2>
              Curious by nature.
              <br />
              <span>Driven by craft.</span>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              I’m an aspiring full-stack developer based in Addis Ababa, focused
              on the MERN ecosystem. I enjoy understanding how products work end
              to end—from thoughtful interfaces to reliable APIs and clean data
              models.
            </p>
            <p>
              I learn by building, asking better questions, and improving every
              iteration. I’m looking for a junior role where I can contribute,
              receive honest feedback, and grow alongside an experienced team.
            </p>
            <div className="stats">
              <div>
                <strong>2+</strong>
                <span>Complete projects</span>
              </div>
              <div>
                <strong>1+</strong>
                <span>Year learning</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Curiosity</span>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section container">
          <div className="section-heading">
            <div>
              <div className="section-label">
                <span>02</span> My toolkit
              </div>
              <h2>
                Tools I use to <span>build.</span>
              </h2>
            </div>
            <p>
              I choose practical technologies that help me ship maintainable,
              responsive products.
            </p>
          </div>
          <div className="skill-grid">
            {skills.map((skill, i) => (
              <article className="skill-card" key={skill.group}>
                <div className="skill-icon">
                  <Icon
                    name={i === 0 ? "code" : i === 1 ? "external" : "github"}
                  />
                </div>
                <h3>{skill.group}</h3>
                <ul>
                  {skill.items.map((item) => (
                    <li key={item}>
                      <span /> {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="section-label">
                  <span>03</span> Selected work
                </div>
                <h2>
                  Projects with <span>purpose.</span>
                </h2>
              </div>
              <p>
                Practice projects that solve real problems and demonstrate
                full-stack thinking.
              </p>
            </div>
            <div className="project-list">
              {projects.map((p) => (
                <article className="project" key={p.title}>
                  <div className={`project-art ${p.tone}`}>
                    <span className="project-number">{p.index}</span>
                    <div className="browser-card">
                      <div className="browser-bar">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="mock-nav">
                        <b>{p.title}</b>
                        <span />
                        <span />
                      </div>
                      <div className="mock-body">
                        <div className="mock-side" />
                        <div className="mock-content">
                          <b />
                          <span />
                          <span />
                          <div>
                            <i />
                            <i />
                            <i />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="project-info">
                    <small>{p.type}</small>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <div className="tags">
                      {p.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a href={p.github} target="_blank" rel="noreferrer">
                        <Icon name="github" size={18} /> Source code
                      </a>
                      <a href={p.live}>
                        <Icon name="external" size={18} /> Live preview
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact container">
          <div className="contact-inner">
            <div className="section-label">
              <span>04</span> Get in touch
            </div>
            <h2>
              Have an opportunity?
              <br />
              <span>Let’s build something.</span>
            </h2>
            <p>
              I’m currently open to junior developer roles, internships,
              freelance projects, and conversations with people who care about
              good software.
            </p>
            <div className="contact-actions">
              <a href="mailto:abdellakamil7@gmail.com" className="btn primary">
                <Icon name="mail" /> Say hello
              </a>
              <button onClick={copyEmail} className="copy-btn">
                {copied ? "Copied!" : "abdellakamil7@gmail.com"}
              </button>
            </div>
            <div className="contact-meta">
              <span>
                <Icon name="location" size={17} /> Addis Ababa, Ethiopia
              </span>
              <span>
                <i /> Available now
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <a href="#home" className="logo">
            <span>YN</span>
            <i>.</i>
          </a>
          <p>Designed & built with React — © 2026 Your Name</p>
          <div>
            <a href="https://github.com/abdu432/">
              <Icon name="github" />
            </a>
            <a href="https://linkedin.com/in/abdella-kamil-13465342a">
              <Icon name="linkedin" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
