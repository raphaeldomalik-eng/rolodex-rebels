import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../../seo";
import {
  WebDevFaqSection,
  WebDevRelatedSection,
  WebDevShell,
} from "../components";
import { rwd08 } from "../data";

export const metadata: Metadata = pageMetadata({
  title: rwd08.seoTitle,
  description: rwd08.metaDescription,
  path: rwd08.path,
  image: {
    url: rwd08.heroImage,
    width: 1376,
    height: 768,
    alt: rwd08.heroImageAlt,
  },
});

export default function WebsiteManagementPage() {
  return (
    <WebDevShell
      currentPath={rwd08.path}
      serviceName={rwd08.h1}
      serviceDescription={rwd08.metaDescription}
      serviceParam={rwd08.serviceParam}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Web & Digital Solutions", path: "/web-development" },
        { name: "Website Management & Support", path: rwd08.path },
      ]}
      h1={rwd08.h1}
      supportingHeadline={rwd08.supportingHeadline}
      intro={rwd08.intro}
      heroImage={rwd08.heroImage}
      heroImageAlt={rwd08.heroImageAlt}
      heroCaption={rwd08.heroCaption}
      closingHeading={rwd08.closing.heading}
      closingCopy={rwd08.closing.copy}
    >
      <section className="webdev-band" aria-labelledby="rwd08-capabilities">
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Ongoing care &amp; technical stewardship</p>
          <h2 id="rwd08-capabilities">{rwd08.capabilitiesHeading}</h2>
        </div>

        <div className="webdev-cap-grid">
          {rwd08.capabilities.map((cap, idx) => (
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
        aria-labelledby="rwd08-levels"
      >
        <div className="webdev-section-head single">
          <p className="eyebrow light">Flexible arrangements</p>
          <h2 id="rwd08-levels">{rwd08.supportLevels.heading}</h2>
        </div>

        <div className="webdev-split-cards three-col">
          <article className="webdev-split-card">
            <h3>Managed website</h3>
            <p>An optional arrangement for ongoing hosting, agreed maintenance and website support.</p>
          </article>
          <article className="webdev-split-card">
            <h3>Make your own content updates</h3>
            <p>Update the agreed parts of the website yourself, with help using your editing tools when needed.</p>
          </article>
          <article className="webdev-split-card">
            <h3>Website management and growth</h3>
            <p>
              Combine care for the website we&apos;ve built with optional{" "}
              <Link href="/web-development/digital-growth" style={{ color: "var(--pink-text)", textDecoration: "underline", textUnderlineOffset: "3px", fontWeight: 700 }}>
                Digital Marketing &amp; Growth
              </Link>{" "}
              support, so you can understand performance and work on improvements.
            </p>
          </article>
        </div>

        <p
          style={{
            marginTop: "28px",
            marginBottom: 0,
            maxWidth: "70ch",
            fontSize: "17px",
            lineHeight: 1.65,
            color: "rgba(255,255,255,0.88)",
          }}
        >
          {rwd08.supportLevels.closing}
        </p>
      </section>

      <section className="webdev-band" aria-labelledby="rwd08-example">
        <div className="webdev-section-head single">
          <p className="eyebrow pink">How ongoing care works</p>
          <h2 id="rwd08-example">{rwd08.illustrativeExample.heading}</h2>
        </div>

        <div className="webdev-illustrative-box">
          <span className="webdev-illustrative-badge">
            {rwd08.illustrativeExample.label}
          </span>
          <p>{rwd08.illustrativeExample.copy}</p>
          <p>{rwd08.illustrativeExample.closing}</p>
        </div>
      </section>

      <WebDevFaqSection
        id="rwd08-faqs"
        heading={rwd08.faqsHeading}
        faqs={rwd08.faqs}
      />

      <WebDevRelatedSection links={rwd08.related} serviceName={rwd08.h1} />
    </WebDevShell>
  );
}
