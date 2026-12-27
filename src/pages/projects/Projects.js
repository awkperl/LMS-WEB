
import { useMemo, useState } from "react";
import projects from "../../data/projects";
import "../../styles/Projects.css";

function Projects({ goToLanding, onOpenProject }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category))
  ];

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;

    return projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <main className="projects-page">
      <nav className="projects-nav">
        <button
          className="projects-brand"
          onClick={goToLanding}
        >
          ONET<span>.</span>
        </button>

        <button
          className="projects-back"
          onClick={goToLanding}
        >
          ← Back to ONET
        </button>
      </nav>

      <section className="projects-hero">
        <span className="projects-eyebrow">
          OUR PORTFOLIO
        </span>

        <h1>
          Ideas transformed into
          <br />
          <span>working solutions.</span>
        </h1>

        <p>
          Explore software, mobile applications, games and
          technology projects developed under the ONET vision.
        </p>
      </section>

      <section className="projects-content">
        <div className="projects-heading">
          <div>
            <span className="projects-eyebrow">
              SELECTED WORK
            </span>
            <h2>Projects</h2>
          </div>

          <span className="projects-count">
            {filteredProjects.length} Projects
          </span>
        </div>

        <div className="projects-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "project-filter active"
                  : "project-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article
              className="project-card"
              key={project.id}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <span className="project-status">
                  {project.status}
                </span>
              </div>

              <div className="project-card-body">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.shortDescription}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <button
  className="project-card-footer"
  onClick={() => onOpenProject(project.id)}
  type="button"
>
  <span>Explore project</span>
  <span aria-hidden="true">↗</span>
</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="projects-footer">
        <span>© {new Date().getFullYear()} ONET</span>
        <span>Technology. Innovation. Learning.</span>
      </footer>
    </main>
  );
}

export default Projects;
