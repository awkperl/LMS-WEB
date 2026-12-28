
import experience from "../../data/experience";
import "../../styles/Employment.css";

function Employment({ goToLanding }) {
  return (
    <main className="employment-page">
      <nav className="employment-nav">
        <button
          className="employment-brand"
          onClick={goToLanding}
        >
          ONET<span>.</span>
        </button>

        <button
          className="employment-back"
          onClick={goToLanding}
        >
          ← Back to ONET
        </button>
      </nav>

      <section className="employment-hero">
        <span className="employment-eyebrow">
          PROFESSIONAL JOURNEY
        </span>

        <h1>
          Experience built through
          <br />
          <span>work and innovation.</span>
        </h1>

        <p>
          A record of professional experience, technical
          contributions, responsibilities and continuous growth
          across the technology industry.
        </p>
      </section>

      <section className="employment-content">
        <div className="employment-heading">
          <div>
            <span className="employment-eyebrow">
              CAREER HISTORY
            </span>
            <h2>Work Experience</h2>
          </div>

          <span className="employment-count">
            {experience.length} {experience.length === 1
              ? "Position"
              : "Positions"}
          </span>
        </div>

        {experience.length === 0 ? (
          <div className="employment-empty">
            <div className="employment-empty-icon">
              <span>01</span>
            </div>

            <h3>Professional experience</h3>

            <p>
              Verified employment history and professional
              contributions will be published here.
            </p>
          </div>
        ) : (
          <div className="employment-timeline">
            {experience.map((item) => (
              <article
                className="employment-card"
                key={item.id}
              >
                <div className="employment-marker" />

                <div className="employment-card-header">
                  <div>
                    <span className="employment-period">
                      {item.startDate} — {item.endDate}
                    </span>

                    <h3>{item.position}</h3>

                    <h4>{item.company}</h4>
                  </div>

                  <span className="employment-type">
                    {item.employmentType}
                  </span>
                </div>

                <p className="employment-location">
                  {item.location}
                </p>

                <p className="employment-description">
                  {item.description}
                </p>

                <h5>Responsibilities and contributions</h5>

                <ul>
                  {item.responsibilities.map((responsibility, index) => (
                    <li key={index}>{responsibility}</li>
                  ))}
                </ul>

                <div className="employment-technologies">
                  {item.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {item.companyWebsite && (
                  <a
                    href={item.companyWebsite}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit company website ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="employment-footer">
        <span>© {new Date().getFullYear()} ONET</span>
        <span>Technology. Innovation. Learning.</span>
      </footer>
    </main>
  );
}

export default Employment;
