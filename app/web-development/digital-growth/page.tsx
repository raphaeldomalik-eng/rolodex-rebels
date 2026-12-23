import type { Metadata } from "next";
import { pageMetadata } from "../../seo";
import {
  WebDevFaqSection,
  WebDevRelatedSection,
  WebDevShell,
} from "../components";
import { rwd07 } from "../data";

export const metadata: Metadata = pageMetadata({
  title: rwd07.seoTitle,
  description: rwd07.metaDescription,
  path: rwd07.path,
  image: {
    url: rwd07.heroImage,
    width: 1376,
    height: 768,
    alt: rwd07.heroImageAlt,
  },
});

export default function DigitalGrowthPage() {
  return (
    <WebDevShell
      currentPath={rwd07.path}
      serviceName={rwd07.h1}
      serviceDescription={rwd07.metaDescription}
      serviceParam={rwd07.serviceParam}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Web & Digital Solutions", path: "/web-development" },
        { name: "Digital Marketing & Growth", path: rwd07.path },
      ]}
      h1={rwd07.h1}
      supportingHeadline={rwd07.supportingHeadline}
      intro={rwd07.intro}
      heroImage={rwd07.heroImage}
      heroImageAlt={rwd07.heroImageAlt}
      heroCaption={rwd07.heroCaption}
      closingHeading={rwd07.closing.heading}
      closingCopy={rwd07.closing.copy}
    >
      <section className="webdev-band" aria-labelledby="rwd07-find">
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Search visibility &amp; SEO</p>
          <h2 id="rwd07-find">{rwd07.findYou.heading}</h2>
        </div>

        <div className="webdev-cap-grid">
          {rwd07.findYou.items.map((item, idx) => (
            <article className="webdev-cap-card" key={item.title}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="webdev-band webdev-band-bordered"
        aria-labelledby="rwd07-campaigns"
      >
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Campaigns &amp; engagement</p>
            <h2 id="rwd07-campaigns">{rwd07.campaigns.heading}</h2>
          </div>
          <p className="webdev-lead-copy">{rwd07.campaigns.intro}</p>
        </div>

        <div className="webdev-cap-grid">
          {rwd07.campaigns.items.map((item, idx) => (
            <article className="webdev-cap-card" key={item.title}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="webdev-full-bleed webdev-white"
        aria-labelledby="rwd07-business-terms"
      >
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Growth intelligence</p>
            <h2 id="rwd07-business-terms">{rwd07.businessTerms.heading}</h2>
          </div>
          <p className="webdev-lead-copy">{rwd07.businessTerms.intro}</p>
        </div>

        <div className="webdev-table-wrap">
          <table className="webdev-table">
            <thead>
              <tr>
                <th scope="col">What we want to understand</th>
                <th scope="col">Useful evidence</th>
              </tr>
            </thead>
            <tbody>
              {rwd07.businessTerms.rows.map((row) => (
                <tr key={row.question}>
                  <td>{row.question}</td>
                  <td>{row.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p
          style={{
            marginTop: "22px",
            marginBottom: 0,
            maxWidth: "70ch",
            fontSize: "17px",
            lineHeight: 1.65,
          }}
        >
          {rwd07.businessTerms.closing}
        </p>
      </section>

      <section
        className="webdev-full-bleed webdev-dark"
        aria-labelledby="rwd07-cycle"
      >
        <div className="webdev-section-head single">
          <p className="eyebrow light">Measure — Understand — Act — Review</p>
          <h2 id="rwd07-cycle">{rwd07.cycle.heading}</h2>
        </div>

        <ol className="webdev-steps-grid four-col">
          {rwd07.cycle.steps.map((step, idx) => (
            <li key={step.title}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <strong>{step.title}</strong>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="webdev-band" aria-labelledby="rwd07-example">
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Evidence-led improvement</p>
          <h2 id="rwd07-example">{rwd07.illustrativeJourney.heading}</h2>
        </div>

        <div className="webdev-illustrative-box">
          <span className="webdev-illustrative-badge">
            {rwd07.illustrativeJourney.label}
          </span>
          <p>{rwd07.illustrativeJourney.copy}</p>
          <p>{rwd07.illustrativeJourney.closing}</p>
        </div>
      </section>

      <WebDevFaqSection
        id="rwd07-faqs"
        heading={rwd07.faqsHeading}
        faqs={rwd07.faqs}
      />

      <WebDevRelatedSection links={rwd07.related} serviceName={rwd07.h1} />
    </WebDevShell>
  );
}
