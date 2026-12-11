export default function Expertise() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head">
          <div className="section-kicker">{"Capabilities"}</div>
          <h2>
            {"Search, campaigns "}
            <span className="gradient-text">{"and customer journeys."}</span>
          </h2>
          <p>
            {
              "The business problem shapes the work: being found, explaining the offer, bringing in enquiries or understanding where people drop off."
            }
          </p>
        </div>
        <div className="service-grid">
          <article className="service">
            <div className="service-icon">{"⌕"}</div>
            <h3>{"SEO & AI Search"}</h3>
            <p>
              {
                "Technical SEO, site architecture, crawling, indexing and content strategy that help search engines understand useful pages, including pages relevant to AI search."
              }
            </p>
          </article>
          <article className="service">
            <div className="service-icon">{"↗"}</div>
            <h3>{"Paid Acquisition"}</h3>
            <p>
              {
                "Google Ads, Meta Ads and LinkedIn campaigns shaped around audience intent, relevant landing pages and qualified enquiries."
              }
            </p>
          </article>
          <article className="service">
            <div className="service-icon">{"◫"}</div>
            <h3>{"Analytics & CRO"}</h3>
            <p>
              {
                "GA4 and Google Tag Manager tracking, landing-page reviews and conversion analysis to understand what happens after a click."
              }
            </p>
          </article>
          <article className="service">
            <div className="service-icon">{"✳"}</div>
            <h3>{"360° Brand Growth"}</h3>
            <p>
              {
                "Positioning, campaign creative and CRM journeys that connect how a business is discovered with how it follows up."
              }
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
