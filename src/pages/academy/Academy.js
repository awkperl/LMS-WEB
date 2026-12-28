
import academyServices from "../../data/academy";
import "../../styles/Academy.css";

function Academy({ goToLanding, goToLogin }) {
  const handleServiceAction = (serviceId) => {
    if (serviceId === "online-learning") {
      goToLogin();
      return;
    }

    if (serviceId === "digital-library") {
      goToLogin();
      return;
    }

    if (serviceId === "tutoring") {
      document
        .getElementById("academy-contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="academy-page">
      <nav className="academy-nav">
        <button
          className="academy-brand"
          onClick={goToLanding}
        >
          ONET<span>.</span>
        </button>

        <div className="academy-nav-links">
          <a href="#academy-services">Learning Services</a>
          <a href="#academy-approach">Our Approach</a>
          <a href="#academy-contact">Get in Touch</a>
        </div>

        <button
          className="academy-login"
          onClick={goToLogin}
        >
          LMS Sign In ↗
        </button>
      </nav>

      <section className="academy-hero">
        <span className="academy-eyebrow">
          ONET ACADEMY
        </span>

        <h1>
          Learn. Build.
          <br />
          <span>Grow your potential.</span>
        </h1>

        <p>
          Practical learning, digital resources and technical
          mentorship designed to help people develop skills
          and turn knowledge into real-world solutions.
        </p>

        <div className="academy-hero-actions">
          <button onClick={goToLogin}>
            Enter Learning Platform ↗
          </button>

          <a href="#academy-services">
            Explore Academy
          </a>
        </div>

        <div className="academy-hero-note">
          <span>01</span>
          <p>Knowledge is the foundation of innovation.</p>
        </div>
      </section>

      <section
        className="academy-services"
        id="academy-services"
      >
        <div className="academy-section-heading">
          <div>
            <span className="academy-eyebrow">
              LEARNING OPPORTUNITIES
            </span>
            <h2>Explore the Academy</h2>
          </div>

          <p>
            Different ways to learn, improve your skills
            and develop practical knowledge.
          </p>
        </div>

        <div className="academy-services-grid">
          {academyServices.map((service) => (
            <article
              className="academy-service-card"
              key={service.id}
            >
              <span className="academy-service-number">
                {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>
                    <span>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleServiceAction(service.id)}
              >
                {service.action}
                <span>↗</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section
        className="academy-approach"
        id="academy-approach"
      >
        <div>
          <span className="academy-eyebrow">
            OUR LEARNING APPROACH
          </span>

          <h2>
            Learning should lead
            <br />
            to practical ability.
          </h2>
        </div>

        <div className="academy-approach-text">
          <p>
            At ONET Academy, learning is connected to practical
            application. We aim to make technical knowledge
            accessible, understandable and useful.
          </p>

          <p>
            Whether someone is exploring programming, improving
            professional skills or studying through digital
            resources, the goal is to encourage continuous growth.
          </p>
        </div>
      </section>

      <section
        className="academy-contact"
        id="academy-contact"
      >
        <span className="academy-eyebrow">
          START YOUR LEARNING JOURNEY
        </span>

        <h2>
          Ready to develop
          <br />
          your next skill?
        </h2>

        <p>
          Connect with ONET Academy to explore learning
          opportunities and technical mentorship.
        </p>

        <button onClick={goToLogin}>
          Access ONET Learning Platform ↗
        </button>
      </section>

      <footer className="academy-footer">
        <span>© {new Date().getFullYear()} ONET</span>
        <span>Technology. Innovation. Learning.</span>

        <button onClick={goToLanding}>
          Back to ONET ↑
        </button>
      </footer>
    </main>
  );
}

export default Academy;
