
import projects from "../../data/projects";
import "../../styles/ProjectDetails.css";

function ProjectDetails({ projectId, goToProjects }) {
  const project = projects.find(
    (item) => item.id === projectId
  );

  if (!project) {
    return (
      <main className="project-details-page">
        <button onClick={goToProjects}>
          ← Back to Projects
        </button>
        <h2>Project not found</h2>
      </main>
    );
  }

  return (
    <main className="project-details-page">
      <nav className="details-nav">
        <button
          className="details-brand"
          onClick={goToProjects}
        >
          ONET<span>.</span>
        </button>

        <button
          className="details-back"
          onClick={goToProjects}
        >
          ← All Projects
        </button>
      </nav>

      <section className="details-hero">
        <span className="details-eyebrow">
          {project.category}
        </span>

        <h1>{project.title}</h1>

        <p>{project.shortDescription}</p>

        <span className="details-status">
          {project.status}
        </span>
      </section>

      <section className="details-content">
        <div className="details-main">
          <div className="details-image">
            <img
              src={project.image}
              alt={project.title}
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>

          <section className="details-section">
            <span className="details-eyebrow">
              PROJECT OVERVIEW
            </span>

            <h2>About this project</h2>

            <p>{project.description}</p>
          </section>

          <section className="details-section">
            <span className="details-eyebrow">
              KEY FEATURES
            </span>

            <h2>What it delivers</h2>

            <ul className="details-highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <span>✓</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="details-sidebar">
          <div className="details-panel">
            <h3>Project information</h3>

            <div className="details-info-item">
              <span>Category</span>
              <strong>{project.category}</strong>
            </div>

            <div className="details-info-item">
              <span>Status</span>
              <strong>{project.status}</strong>
            </div>

            <div className="details-info-item">
              <span>Project ID</span>
              <strong>{project.id}</strong>
            </div>
          </div>

          <div className="details-panel">
            <h3>Technologies</h3>

            <div className="details-tech-list">
              {project.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </div>

          <div className="details-panel">
            <h3>Explore further</h3>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Live project ↗
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub repository ↗
              </a>
            )}

            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noreferrer"
              >
                Project video ↗
              </a>
            )}

            {!project.liveUrl &&
              !project.githubUrl &&
              !project.videoUrl && (
                <p className="details-no-links">
                  Project links will be added when available.
                </p>
              )}
          </div>
        </aside>
      </section>

      <footer className="details-footer">
        <span>© {new Date().getFullYear()} ONET</span>
        <span>Technology. Innovation. Learning.</span>
      </footer>
    </main>
  );
}

export default ProjectDetails;
