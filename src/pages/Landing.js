
import { useState } from "react";
import "../styles/Landing.css";

const solutions = [
  {
    number: "01",
    icon: "◈",
    title: "UI/UX & Product Design",
    description:
      "Designing intuitive digital experiences through user research, wireframes, prototypes and responsive design systems.",
    tags: ["UI/UX", "Prototyping", "Design Systems"]
  },
  {
    number: "02",
    icon: "⌘",
    title: "Software Engineering",
    description:
      "Building scalable web applications, APIs, enterprise platforms and software products.",
    tags: ["Java", "React", "APIs"]
  },
  {
    number: "03",
    icon: "▦",
    title: "Database Engineering",
    description:
      "Designing reliable data architectures, relational databases, optimized queries and secure data systems.",
    tags: ["PostgreSQL", "SQLite", "Data Modeling"]
  },
  {
    number: "04",
    icon: "▣",
    title: "Mobile Applications",
    description:
      "Developing practical Android and iOS experiences with mobile-first thinking and reliable architecture.",
    tags: ["Android", "Java", "Mobile UX"]
  },
  {
    number: "05",
    icon: "△",
    title: "Game Development",
    description:
      "Creating interactive experiences, gameplay systems and immersive digital environments.",
    tags: ["Unity", "Game Design", "WebGL"]
  },
  {
    number: "06",
    icon: "▤",
    title: "Digital Learning",
    description:
      "Creating educational platforms, technical learning materials, ebooks and practical tutoring experiences.",
    tags: ["LMS", "Ebooks", "Tutoring"]
  }
];

const projects = [
  {
    name: "ONET LMS",
    category: "Web Application",
    description:
      "A learning management platform designed to support digital learning, educational resources and learner management.",
    technologies: ["React", "JavaScript", "PostgreSQL"],
    status: "Platform",
    number: "01",
    link: ""
  },
  {
    name: "Talk To Football",
    category: "Android Application",
    description:
      "A local football arena management solution focused on bookings, payment recording and faster attendance verification.",
    technologies: ["Java", "Android", "SQLite"],
    status: "Pilot MVP",
    number: "02",
    link: ""
  },
  {
    name: "InterviewGuider",
    category: "Android Application",
    description:
      "An Android application providing structured interview guidance and professional document-building capabilities.",
    technologies: ["Java", "Android"],
    status: "Live V1",
    number: "03",
    link: ""
  },
  {
    name: "Ochako",
    category: "Game Development",
    description:
      "An interactive WebGL game development project exploring immersive browser-based experiences.",
    technologies: ["Unity", "WebGL"],
    status: "Prototype",
    number: "04",
    link: ""
  },
  {
    name: "FireSafe",
    category: "Interactive Technology",
    description:
      "A Unity-based interactive safety simulation prototype.",
    technologies: ["Unity", "C#"],
    status: "Prototype",
    number: "05",
    link: ""
  }
];

const capabilities = [
  "Software Architecture",
  "Frontend Engineering",
  "Backend Development",
  "Database Design",
  "Mobile Engineering",
  "Interactive Experiences"
];

export default function Landing({ goToLogin }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navigateTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
    closeMenu();
  };

  return (
    <main className="onet-site">

      {/* NAVIGATION */}
      <header className="onet-header">
        <div className="onet-nav">

          <a href="#home" className="onet-brand">
            <span className="brand-symbol">N</span>
            <span>ONET<span className="brand-dot">.</span></span>
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={`onet-nav-links ${menuOpen ? "open" : ""}`}>
            <button onClick={() => navigateTo("solutions")}>
              Solutions
            </button>

            <button onClick={() => navigateTo("projects")}>
              Projects
            </button>

            <button onClick={() => navigateTo("experience")}>
              Work
            </button>

            <button onClick={() => navigateTo("academy")}>
              Academy
            </button>

            <button onClick={() => navigateTo("about")}>
              About
            </button>

            <button onClick={() => navigateTo("contact")}>
              Contact
            </button>

            <button
              className="mobile-signin"
              onClick={() => {
                closeMenu();
                goToLogin();
              }}
            >
              Sign In →
            </button>
          </nav>

          <button
            className="onet-signin"
            onClick={goToLogin}
          >
            Sign In <span>↗</span>
          </button>

        </div>
      </header>

      {/* HERO */}
      <section className="onet-hero" id="home">

        <div className="hero-grid"></div>

        <div className="hero-content">

          <div className="eyebrow">
            <span className="status-dot"></span>
            Empowering learning through technology and innovation.
          </div>

          <h1>
            Engineering ideas.
            <br />
            <span>Building possibilities.</span>
          </h1>

          <p className="hero-description">
            We design and engineer digital solutions that
            solve real-world problems. From software systems
            and mobile applications to interactive experiences
            and digital learning.
          </p>

          <div className="hero-actions">

            <button
              className="button-dark"
              onClick={() => navigateTo("projects")}
            >
              Explore Our Work <span>↗</span>
            </button>

            <button
              className="button-light"
              onClick={() => navigateTo("contact")}
            >
              Discuss a Project
            </button>

          </div>

          <div className="hero-bottom">
            <span>ENGINEERING DIGITAL FUTURES</span>
            <span>01 / INNOVATION</span>
          </div>

        </div>
      </section>

      {/* CAPABILITIES STRIP */}
      <section className="capabilities-strip">
        <div className="section-container capabilities-content">
          {capabilities.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="onet-section" id="solutions">

        <div className="section-container">

          <div className="section-heading">

            <div>
              <span className="section-label">
                WHAT WE DO
              </span>

              <h2>
                Technology built
                <br />
                around real needs.
              </h2>
            </div>

            <p>
              Combining engineering, design and innovation
              to create practical digital products and
              sustainable technology solutions.
            </p>

          </div>

          <div className="solutions-grid">

            {solutions.map((solution) => (
              <article
                className="solution-card"
                key={solution.number}
              >

                <div className="solution-top">
                  <span className="solution-icon">
                    {solution.icon}
                  </span>

                  <span className="solution-number">
                    {solution.number}
                  </span>
                </div>

                <h3>{solution.title}</h3>

                <p>{solution.description}</p>

                <div className="solution-tags">
                  {solution.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects-section" id="projects">

        <div className="section-container">

          <div className="section-heading">

            <div>
              <span className="section-label">
                SELECTED WORK
              </span>

              <h2>
                Ideas turned
                <br />
                into real products.
              </h2>
            </div>

            <p>
              A selection of software products, engineering
              experiments and interactive solutions.
            </p>

          </div>

          <div className="projects-grid">

            {projects.map((project) => (
              <article
                className="project-card"
                key={project.number}
              >

                <div className="project-visual">
                  <span className="project-visual-number">
                    {project.number}
                  </span>

                  <span className="project-visual-name">
                    {project.name}
                  </span>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <div className="project-information">

                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Explore Project ↗
                    </a>
                  ) : (
                    <span className="project-link project-coming">
                      Project link coming soon
                    </span>
                  )}

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* EMPLOYMENT */}
      <section className="experience-section" id="experience">

        <div className="section-container">

          <span className="section-label">
            PROFESSIONAL JOURNEY
          </span>

          <div className="section-heading">

            <h2>
              Experience.
              <br />
              Contribution.
              <br />
              Growth.
            </h2>

            <p>
              A record of professional experience,
              collaboration and contributions across
              technology and software engineering.
            </p>

          </div>

          <div className="experience-placeholder">

            <div className="experience-icon">✦</div>

            <div>
              <h3>Professional Experience</h3>

              <p>
                Company profiles, positions, employment
                periods, technical responsibilities and
                key contributions will be presented here.
              </p>
            </div>

            <span className="experience-arrow">↗</span>

          </div>

          <p className="experience-note">
            Employment history and professional achievements
            will be populated with verified experience.
          </p>

        </div>
      </section>

      {/* ACADEMY */}
      <section className="academy-section" id="academy">

        <div className="section-container">

          <div className="academy-content">

            <div>
              <span className="section-label">
                ONET ACADEMY
              </span>

              <h2>
                Knowledge is
                <br />
                built to be shared.
              </h2>

              <p>
                Explore practical technical resources,
                educational materials and opportunities
                to develop your technology skills.
              </p>

              <button
                className="button-dark"
                onClick={goToLogin}
              >
                Access Learning Platform ↗
              </button>
            </div>

            <div className="academy-options">

              <article>
                <span>01 / LIBRARY</span>
                <h3>Digital Library</h3>
                <p>
                  Ebooks, programming guides and
                  downloadable technical resources.
                </p>
                <span className="academy-arrow">↗</span>
              </article>

              <article>
                <span>02 / TRAINING</span>
                <h3>Technical Tutoring</h3>
                <p>
                  Practical guidance in programming,
                  databases and software engineering.
                </p>
                <span className="academy-arrow">↗</span>
              </article>

              <article>
                <span>03 / LEARNING</span>
                <h3>Online Learning</h3>
                <p>
                  Structured learning experiences,
                  exercises and educational programmes.
                </p>
                <span className="academy-arrow">↗</span>
              </article>

            </div>

          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="onet-section about-section" id="about">

        <div className="section-container about-content">

          <div>
            <span className="section-label">
              ABOUT ONET
            </span>

            <h2>
              Beyond technology.
              <br />
              Towards impact.
            </h2>
          </div>

          <p>
            ONET brings together software engineering,
            digital innovation and knowledge sharing.
            Our approach is centred on understanding
            challenges, engineering thoughtful solutions
            and creating technology that makes a difference.
          </p>

        </div>

      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">

        <div className="section-container contact-content">

          <span className="section-label">
            HAVE AN IDEA?
          </span>

          <h2>
            Let's build
            <br />
            something meaningful.
          </h2>

          <p>
            Have a software project, collaboration idea
            or learning opportunity? Let's start a conversation.
          </p>

          <a
            href="mailto:contact@onet.example"
            className="button-white"
          >
            Start a Conversation ↗
          </a>

          <span className="contact-note">
            Replace the example contact address with your
            official ONET contact email before publishing.
          </span>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="onet-footer">

        <div className="section-container footer-content">

          <div>
            <a href="#home" className="onet-brand footer-brand">
              <span className="brand-symbol">N</span>
              <span>ONET<span className="brand-dot">.</span></span>
            </a>

            <p>
              Technology. Innovation. Learning.
            </p>
          </div>

          <div className="footer-links">
            <button onClick={() => navigateTo("solutions")}>
              Solutions
            </button>

            <button onClick={() => navigateTo("projects")}>
              Projects
            </button>

            <button onClick={() => navigateTo("experience")}>
              Work
            </button>

            <button onClick={() => navigateTo("academy")}>
              Academy
            </button>

            <button onClick={() => navigateTo("contact")}>
              Contact
            </button>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} ONET. All rights reserved.</span>
            <span>Designed with purpose. Engineered with precision.</span>
          </div>

        </div>

      </footer>

    </main>
  );
}
