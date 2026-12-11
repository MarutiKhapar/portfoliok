export default function Contact() {
  return (
    <section className="section section-soft" id="contact">
      <div className="container">
        <div className="contact-block">
          <div className="section-kicker">
            {"Have a role or project in mind?"}
          </div>
          <h2>
            {"Tell me what "}
            <span className="gradient-text">{"you’re working on."}</span>
          </h2>
          <p>
            {
              "If you’re hiring or working through a search, campaign or conversion problem, we can start with the context and see where I can contribute."
            }
          </p>
          <div className="cta-row" style={{ justifyContent: "center" }}>
            <a
              className="btn btn-main"
              href="#contact"
              data-open-booking="true"
            >
              {"Book a Call ↗"}
            </a>
            <a
              className="btn btn-plain"
              href="https://www.linkedin.com/in/maruti-khapare/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Connect on LinkedIn"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
