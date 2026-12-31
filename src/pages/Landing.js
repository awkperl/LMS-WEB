
import { useState } from "react";
import "../styles/Landing.css";

const solutions = [
  {
    number: "01",
    icon: "◈",
    title: "UI/UX & Product Design",
    description:
      "Imagine a customer visiting your website and immediately knowing where to go, what to do and how to get what they need.",
    tags: ["UI/UX", "Prototyping", "Design Systems"]
  },
  {
    number: "02",
    icon: "⌘",
    title: "Software Engineering",
    description:
      "Imagine replacing scattered paperwork, repetitive tasks and disconnected processes with one system that brings everything together.",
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
      "Imagine carrying a useful solution in your pocket, ready whenever you need it. No complicated process. Just open the app and get things done.",
    tags: ["Android", "Java", "Mobile UX"]
  },
  {
    number: "05",
    icon: "△",
    title: "Game Development",
    description:
      "Imagine stepping into a world where you don't just watch what happens; you interact, explore, make decisions and become part of the experience.",
    tags: ["Unity", "Game Design", "WebGL"]
  },
  {
    number: "06",
    icon: "▤",
    title: "Digital Learning",
    description:
      "Imagine struggling with a technical concept today, then confidently applying it to build something tomorrow.",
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
      "An arena where fans can book, receive access codes and enter without the delays of manual ticket checking.",
    technologies: ["Java", "Android", "SQLite"],
    status: "Pilot MVP",
    number: "02",
    link: ""
  },
  {
    name: "InterviewGuider",
    category: "Android Application",
    description:
      "Preparing for your next career opportunity with useful interview guidance and tools for building your professional documents.",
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
      "Explore a game-based approach to interactive safety experiences.",
    technologies: ["Unity", "C#"],
    status: "Prototype",
    number: "05",
    link: ""
  }
  
];

const capabilities = [
  "Software Architecture",
  "AI/Machine Learning",
  "Computer Networking",
  "Database Design",
  "Mobile Engineering",
  "Interactive Experiences"
];
/* =========================================
   PROFESSIONAL EXPERIENCE
   Add future employment here
========================================= */

const workExperience = [
  {
    id: "01",
    company: "TrakAnalytica",
    website: "https://trakanalytica.com",
    position: "UI/UX Designer",
    type: "Professional Experience",
    period: "Current",
    description:
      "Contributing to the design of digital experiences with a focus on user interfaces, usability and creating intuitive interactions between people and technology.",
    responsibilities: [
      "UI/UX Design",
      "User Experience",
      "Interface Design",
      "Digital Product Design"
    ]
  }
];

/* =========================================
   ACADEMY RESOURCES
   Add future learning resources here
========================================= */

const academyResources = [
  {
    id: "01",
    category: "DIGITAL LIBRARY",
    title: "The Mystery of Flying Objects",
    description:
      "An illustrated educational adventure built around discovery, creative thinking and learning activities. Explore the mystery through an engaging book experience.",
    author: "Geoffrey Nyakeri",
    action: "external",
    actionLabel: "Explore Publication",
    link: "https://trakanalytica.com/publications/the-mystery-of-flying-objects"
  },
  {
    id: "02",
    category: "TECHNICAL TUTORING",
    title: "Practical Technical Learning",
    description:
      "Learn through video-based technical guidance. Explore practical explanations and develop your understanding of technology through accessible learning content.",
    author: "YouTube Learning Resource",
    action: "external",
    actionLabel: "Watch Tutorial",
    link: "https://www.youtube.com/watch?v=ujyeiQiT2wI"
  },
  {
    id: "03",
    category: "ONLINE LEARNING",
    title: "ONET Learning Platform",
    description:
      "Access structured learning experiences, educational resources and technical learning opportunities through our online learning environment.",
    author: "ONET Academy",
    action: "login",
    actionLabel: "Access Learning Platform",
    link: ""
  }
];


export default function Landing({  goToLogin,
  goToProjects,
  goToWork,
  goToAcademy }) {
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
                   ONET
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
            <button onClick={goToProjects}>
  Projects
</button>

           <button onClick={goToWork}>
  Work
</button>
<button onClick={goToAcademy}>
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
            Empowering learning through technology and innovation.
          </div>

          <h1>
            Engineering ideas and 
            <br />
            <span>Building possibilities.</span>
          </h1>

          <p className="hero-description">
            Think of an instance using an application that makes everyday work easier
            or learning a skill that gives you the confidence to build something of your own.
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
                Explore our solutions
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
                See what we've built
              </span>

              <h2>
              Every solution starts with a problem
                <br />
                worth solving.
              </h2>
            </div>

            <p>
              Explore the systems, applications and interactive experiences we're building
              and see how ideas move from concept to working solutions.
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

      {/* PROFESSIONAL EXPERIENCE */}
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
        Professional engagements, practical experience
        and contributions to the design and development
        of meaningful digital products.
      </p>

    </div>

    <div className="experience-list">

      {workExperience.map((work) => (

        <article
          className="experience-card"
          key={work.id}
        >

          <div className="experience-card-top">

            <div className="experience-company-mark">
              {work.company.charAt(0)}
            </div>

            <div className="experience-company-details">

              <span className="experience-type">
                {work.type}
              </span>

              <h3>{work.company}</h3>

              <span className="experience-position">
                {work.position}
              </span>

            </div>

            <span className="experience-period">
              {work.period}
            </span>

          </div>

          <div className="experience-description">

            <p>{work.description}</p>

            <div className="experience-skills">

              {work.responsibilities.map((item) => (
                <span key={item}>{item}</span>
              ))}

            </div>

          </div>

          <div className="experience-card-footer">

            <span>
              Professional Engagement
            </span>

            <a
              href={work.website}
              target="_blank"
              rel="noopener noreferrer"
              className="experience-link"
            >
              Visit Company Website ↗
            </a>

          </div>

        </article>

      ))}

    </div>

    <p className="experience-note">
      Professional experience and engagements.
      More contributions will be added as the portfolio grows.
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

<div className="academy-options">

  {academyResources.map((resource) => (

    <article key={resource.id}>

      <span>
        {resource.id} / {resource.category}
      </span>

      <h3>{resource.title}</h3>

      <p>{resource.description}</p>

      <div className="academy-resource-meta">
        {resource.author}
      </div>

      {resource.action === "external" ? (

        <a
          href={resource.link}
          target="_blank"
          rel="noopener noreferrer"
          className="academy-resource-action"
        >
          {resource.actionLabel} ↗
        </a>

      ) : (

        <button
          type="button"
          className="academy-resource-action"
          onClick={goToLogin}
        >
          {resource.actionLabel} →
        </button>

      )}

    </article>

  ))}

</div>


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
            href="mailto:infinixhp9548@gmail.com"
            className="button-white"
          >
            Start a Conversation ↗
          </a>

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
            <span>Developed by Geoffrey Nyakeri +254725 457 108.</span>
          </div>

        </div>

      </footer>

    </main>
  );
}
