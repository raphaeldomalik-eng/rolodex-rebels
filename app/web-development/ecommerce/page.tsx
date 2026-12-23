import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../../seo";
import {
  WebDevFaqSection,
  WebDevRelatedSection,
  WebDevShell,
} from "../components";
import { rwd03 } from "../data";

export const metadata: Metadata = pageMetadata({
  title: rwd03.seoTitle,
  description: rwd03.metaDescription,
  path: rwd03.path,
  image: {
    url: rwd03.heroImage,
    width: 1376,
    height: 768,
    alt: rwd03.heroImageAlt,
  },
});

export default function EcommercePage() {
  return (
    <WebDevShell
      currentPath={rwd03.path}
      serviceName={rwd03.h1}
      serviceDescription={rwd03.metaDescription}
      serviceParam={rwd03.serviceParam}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Web & Digital Solutions", path: "/web-development" },
        { name: "E-commerce & Retail", path: rwd03.path },
      ]}
      h1={rwd03.h1}
      supportingHeadline={rwd03.supportingHeadline}
      intro={rwd03.intro}
      heroImage={rwd03.heroImage}
      heroImageAlt={rwd03.heroImageAlt}
      heroCaption={rwd03.heroCaption}
      closingHeading={rwd03.closing.heading}
      closingCopy={rwd03.closing.copy}
    >
      <section className="webdev-band" aria-labelledby="rwd03-capabilities">
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Storefront &amp; commerce capabilities</p>
          <h2 id="rwd03-capabilities">{rwd03.capabilitiesHeading}</h2>
        </div>

        <div className="webdev-cap-grid">
          {rwd03.capabilities.map((cap, idx) => (
            <article className="webdev-cap-card" key={cap.title}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <h3>{cap.title}</h3>
              <p>{cap.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="webdev-full-bleed webdev-dark"
        aria-labelledby="rwd03-operations"
      >
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow light">Connected retail</p>
            <h2 id="rwd03-operations">{rwd03.operations.heading}</h2>
            <p className="webdev-lead-copy" style={{ marginTop: "20px" }}>
              {rwd03.operations.intro}
            </p>
          </div>
          <div>
            <ol className="webdev-numbered-list">
              {rwd03.operations.points.map((point, idx) => (
                <li key={point}>
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                  <div>{point}</div>
                </li>
              ))}
            </ol>
            <p
              style={{
                marginTop: "24px",
                marginBottom: 0,
                fontSize: "17px",
                lineHeight: 1.65,
                color: "rgba(255,255,255,0.85)",
              }}
            >
              {rwd03.operations.closing}
            </p>
          </div>
        </div>
      </section>

      <section className="webdev-band" aria-labelledby="rwd03-more">
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Industry applications</p>
          <h2 id="rwd03-more">{rwd03.moreThanPhysical.heading}</h2>
        </div>

        <div className="webdev-cap-grid three-col">
          {rwd03.moreThanPhysical.items.map((item, idx) => (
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
        aria-labelledby="rwd03-journey"
      >
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Customer &amp; order journey</p>
          <h2 id="rwd03-journey">{rwd03.illustrativeJourney.heading}</h2>
        </div>

        <div className="webdev-illustrative-box">
          <span className="webdev-illustrative-badge">Illustrative Example</span>
          <h3>{rwd03.illustrativeJourney.label}</h3>
          <p>{rwd03.illustrativeJourney.copy}</p>
          <ol className="webdev-steps-grid">
            {rwd03.illustrativeJourney.stages.map((stage) => (
              <li key={stage.step}>
                <span>{stage.step}</span>
                <strong>{stage.title}</strong>
                <p>{stage.detail}</p>
              </li>
            ))}
          </ol>
          <p>{rwd03.illustrativeJourney.note}</p>
        </div>
      </section>

      <section
        className="webdev-band webdev-band-bordered"
        aria-labelledby="rwd03-performance"
      >
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Commerce measurement</p>
            <h2 id="rwd03-performance">{rwd03.performance.heading}</h2>
          </div>
          <div className="webdev-prose">
            <p>{rwd03.performance.firstParagraph}</p>
            <p>
              For the online stores we build, our optional{" "}
              <Link href="/web-development/digital-growth" style={{ color: "var(--pink-text)", textDecoration: "underline", textUnderlineOffset: "3px", fontWeight: 700 }}>
                Digital Marketing &amp; Growth
              </Link>{" "}
              support can help customers find your products and help you improve the shopping experience. We count completed sales separately from visits and checkout attempts.
            </p>
          </div>
        </div>
      </section>

      <WebDevFaqSection
        id="rwd03-faqs"
        heading={rwd03.faqsHeading}
        faqs={rwd03.faqs}
      />

      <WebDevRelatedSection links={rwd03.related} serviceName={rwd03.h1} />
    </WebDevShell>
  );
}
