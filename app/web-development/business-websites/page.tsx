import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../../seo";
import {
  WebDevFaqSection,
  WebDevRelatedSection,
  WebDevShell,
} from "../components";
import { rwd02 } from "../data";

export const metadata: Metadata = pageMetadata({
  title: rwd02.seoTitle,
  description: rwd02.metaDescription,
  path: rwd02.path,
  image: {
    url: rwd02.heroImage,
    width: 1376,
    height: 768,
    alt: rwd02.heroImageAlt,
  },
});

export default function BusinessWebsitesPage() {
  return (
    <WebDevShell
      currentPath={rwd02.path}
      serviceName={rwd02.h1}
      serviceDescription={rwd02.metaDescription}
      serviceParam={rwd02.serviceParam}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Web & Digital Solutions", path: "/web-development" },
        { name: "Business Websites", path: rwd02.path },
      ]}
      h1={rwd02.h1}
      supportingHeadline={rwd02.supportingHeadline}
      intro={rwd02.intro}
      heroImage={rwd02.heroImage}
      heroImageAlt={rwd02.heroImageAlt}
      heroCaption={rwd02.heroCaption}
      closingHeading={rwd02.closing.heading}
      closingCopy={rwd02.closing.copy}
    >
      <section className="webdev-band" aria-labelledby="rwd02-choose">
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Clarity and credibility</p>
            <h2 id="rwd02-choose">{rwd02.chooseYou.heading}</h2>
          </div>
          <div className="webdev-prose">
            {rwd02.chooseYou.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        className="webdev-band webdev-band-bordered"
        aria-labelledby="rwd02-capabilities"
      >
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Core capabilities</p>
          <h2 id="rwd02-capabilities">{rwd02.capabilitiesHeading}</h2>
        </div>

        <div className="webdev-cap-grid">
          {rwd02.capabilities.map((cap, idx) => (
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
        aria-labelledby="rwd02-new-or-better"
      >
        <div className="webdev-section-head single">
          <p className="eyebrow light">New build or redesign</p>
          <h2 id="rwd02-new-or-better">{rwd02.newOrBetter.heading}</h2>
        </div>
        <div className="webdev-split-cards">
          {rwd02.newOrBetter.options.map((opt) => (
            <article className="webdev-split-card" key={opt.title}>
              <h3>{opt.title}</h3>
              <p>{opt.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="webdev-band" aria-labelledby="rwd02-grow">
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Built to evolve</p>
            <h2 id="rwd02-grow">{rwd02.growWithYou.heading}</h2>
          </div>
          <p className="webdev-lead-copy">{rwd02.growWithYou.intro}</p>
        </div>

        <div className="webdev-illustrative-box">
          <span className="webdev-illustrative-badge">Illustrative Example</span>
          <h3>{rwd02.growWithYou.journeyLabel}</h3>
          <p>{rwd02.growWithYou.journeyCopy}</p>

          <div className="webdev-diagram-grid">
            <div className="webdev-mock-panel">
              <div className="webdev-mock-panel-header">
                <span>Public Service Page &amp; Enquiry</span>
                <span className="webdev-mock-tag pink">Illustrative Flow</span>
              </div>
              <ol className="webdev-numbered-list">
                <li>
                  <span>01</span>
                  <div>Visitor finds focused service page via search</div>
                </li>
                <li>
                  <span>02</span>
                  <div>Reviews representative project &amp; service scope</div>
                </li>
                <li>
                  <span>03</span>
                  <div>Submits structured consultation enquiry</div>
                </li>
              </ol>
            </div>
            <div className="webdev-mock-panel">
              <div className="webdev-mock-panel-header">
                <span>Editable CMS Content Areas</span>
                <span className="webdev-mock-tag">Illustrative Concept</span>
              </div>
              <ol className="webdev-numbered-list">
                <li>
                  <span>01</span>
                  <div>Update agreed service copy, news &amp; approved imagery</div>
                </li>
                <li>
                  <span>02</span>
                  <div>Preview changes before publishing where included</div>
                </li>
                <li>
                  <span>03</span>
                  <div>Preserve layout structure without editing code</div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section
        className="webdev-band webdev-band-bordered"
        aria-labelledby="rwd02-approach"
      >
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Commercial engagement</p>
            <h2 id="rwd02-approach">{rwd02.approach.heading}</h2>
          </div>
          <div className="webdev-prose">
            <p>{rwd02.approach.firstParagraph}</p>
            <p>
              Once we&apos;ve built your website, you can choose optional{" "}
              <Link href="/web-development/website-management" style={{ color: "var(--pink-text)", textDecoration: "underline", textUnderlineOffset: "3px", fontWeight: 700 }}>
                Website Management &amp; Support
              </Link>{" "}
              and{" "}
              <Link href="/web-development/digital-growth" style={{ color: "var(--pink-text)", textDecoration: "underline", textUnderlineOffset: "3px", fontWeight: 700 }}>
                Digital Marketing &amp; Growth
              </Link>
              . We offer these website services to clients whose websites we build.
            </p>
          </div>
        </div>
      </section>

      <WebDevRelatedSection links={rwd02.related} serviceName={rwd02.h1} />

      <WebDevFaqSection
        id="rwd02-faqs"
        heading={rwd02.faqsHeading}
        faqs={rwd02.faqs}
      />
    </WebDevShell>
  );
}
