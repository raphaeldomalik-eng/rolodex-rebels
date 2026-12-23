import type { Metadata } from "next";
import { pageMetadata } from "../../seo";
import {
  WebDevFaqSection,
  WebDevRelatedSection,
  WebDevShell,
} from "../components";
import { rwd05 } from "../data";

export const metadata: Metadata = pageMetadata({
  title: rwd05.seoTitle,
  description: rwd05.metaDescription,
  path: rwd05.path,
  image: {
    url: rwd05.heroImage,
    width: 1376,
    height: 768,
    alt: rwd05.heroImageAlt,
  },
});

export default function CustomerPortalsPage() {
  return (
    <WebDevShell
      currentPath={rwd05.path}
      serviceName={rwd05.h1}
      serviceDescription={rwd05.metaDescription}
      serviceParam={rwd05.serviceParam}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Web & Digital Solutions", path: "/web-development" },
        { name: "Customer Management & Portals", path: rwd05.path },
      ]}
      h1={rwd05.h1}
      supportingHeadline={rwd05.supportingHeadline}
      intro={rwd05.intro}
      heroImage={rwd05.heroImage}
      heroImageAlt={rwd05.heroImageAlt}
      heroCaption={rwd05.heroCaption}
      closingHeading={rwd05.closing.heading}
      closingCopy={rwd05.closing.copy}
    >
      <section className="webdev-band" aria-labelledby="rwd05-useful">
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Beyond the inbox</p>
            <h2 id="rwd05-useful">{rwd05.moreUseful.heading}</h2>
          </div>
          <div className="webdev-prose">
            {rwd05.moreUseful.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        className="webdev-band webdev-band-bordered"
        aria-labelledby="rwd05-capabilities"
      >
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Customer &amp; team capabilities</p>
          <h2 id="rwd05-capabilities">{rwd05.capabilitiesHeading}</h2>
        </div>

        <div className="webdev-cap-grid">
          {rwd05.capabilities.map((cap, idx) => (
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
        aria-labelledby="rwd05-journey"
      >
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow light">Signed-in experience</p>
            <h2 id="rwd05-journey">{rwd05.portalJourney.heading}</h2>
          </div>
          <p className="webdev-lead-copy">{rwd05.portalJourney.intro}</p>
        </div>

        <div className="webdev-illustrative-box" style={{ color: "var(--ink)" }}>
          <span className="webdev-illustrative-badge">Illustrative Example</span>
          <h3>{rwd05.portalJourney.label}</h3>
          <p>{rwd05.portalJourney.copy}</p>

          <div className="webdev-diagram-grid">
            <div className="webdev-mock-panel">
              <div className="webdev-mock-panel-header">
                <span>Signed-in Customer View</span>
                <span className="webdev-mock-tag pink">Illustrative</span>
              </div>
              <ol className="webdev-numbered-list">
                <li>
                  <span>01</span>
                  <div>Request status &amp; upcoming booked session</div>
                </li>
                <li>
                  <span>02</span>
                  <div>Authorised documents, guides &amp; downloads</div>
                </li>
                <li>
                  <span>03</span>
                  <div>Account details &amp; communication preferences</div>
                </li>
              </ol>
            </div>
            <div className="webdev-mock-panel">
              <div className="webdev-mock-panel-header">
                <span>Role-Based Staff View</span>
                <span className="webdev-mock-tag">Illustrative</span>
              </div>
              <ol className="webdev-numbered-list">
                <li>
                  <span>01</span>
                  <div>Structured enquiry history &amp; follow-up owner</div>
                </li>
                <li>
                  <span>02</span>
                  <div>Scoped permissions per team responsibility</div>
                </li>
                <li>
                  <span>03</span>
                  <div>Service updates kept separate from marketing consent</div>
                </li>
              </ol>
            </div>
          </div>

          <p>{rwd05.portalJourney.closing}</p>
        </div>
      </section>

      <section className="webdev-band" aria-labelledby="rwd05-connect">
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">System boundaries</p>
            <h2 id="rwd05-connect">{rwd05.connectWithoutRebuilding.heading}</h2>
          </div>
          <div className="webdev-prose">
            {rwd05.connectWithoutRebuilding.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <WebDevRelatedSection links={rwd05.related} serviceName={rwd05.h1} />

      <WebDevFaqSection
        id="rwd05-faqs"
        heading={rwd05.faqsHeading}
        faqs={rwd05.faqs}
      />
    </WebDevShell>
  );
}
