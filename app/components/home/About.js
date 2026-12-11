export default function About() {
  return (
    <section className="section section-soft" id="about">
      <div className="container about-grid">
        <div className="about-copy">
          <div className="section-kicker">{"About me"}</div>
          <div className="section-head">
            <h2>
              {"Start with the "}
              <span className="gradient-text">{"customer’s decision."}</span>
            </h2>
            <p>
              {
                "A product catalogue, a hotel booking and a showroom visit ask different things of a customer. I look at what people need to know before they act, then connect search intent, useful content and the next step on the website. The case studies show how that thinking changes across industries."
              }
            </p>
          </div>
          <a
            href="https://www.linkedin.com/in/maruti-khapare/"
            className="btn btn-plain"
            target="_blank"
            rel="noopener noreferrer"
          >
            {"Explore LinkedIn ↗"}
          </a>
        </div>
        <div className="about-card">
          <div className="section-kicker">{"How I work"}</div>
          <h3>{"Discover → Build → Measure → Improve"}</h3>
          <p>
            {
              "I review the customer journey and the available evidence before choosing channels. I prioritise the work, coordinate creative and technical execution, and use GA4, Search Console and campaign data to decide what needs attention next."
            }
          </p>
          <div className="chipset">
            <span className="chip">{"Technical SEO"}</span>
            <span className="chip">{"Programmatic SEO"}</span>
            <span className="chip">{"GEO / AI Search"}</span>
            <span className="chip">{"Google Ads"}</span>
            <span className="chip">{"Meta Ads"}</span>
            <span className="chip">{"GA4 & GTM"}</span>
            <span className="chip">{"CRO"}</span>
            <span className="chip">{"CRM Funnels"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
