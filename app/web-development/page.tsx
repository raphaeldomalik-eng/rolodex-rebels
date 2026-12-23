import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "../internal-page";
import { pageMetadata } from "../seo";
import { WebDevFaqSection, WebDevShell } from "./components";
import { rwd01 } from "./data";

export const metadata: Metadata = pageMetadata({
  title: rwd01.seoTitle,
  description: rwd01.metaDescription,
  path: rwd01.path,
  image: {
    url: rwd01.heroImage,
    width: 1376,
    height: 768,
    alt: rwd01.heroImageAlt,
  },
});

export default function WebDevelopmentHubPage() {
  return (
    <WebDevShell
      currentPath={rwd01.path}
      serviceName={rwd01.h1}
      serviceDescription={rwd01.metaDescription}
      serviceParam={rwd01.serviceParam}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Web & Digital Solutions", path: "/web-development" },
      ]}
      h1={rwd01.h1}
      supportingHeadline={rwd01.supportingHeadline}
      intro={rwd01.intro}
      heroImage={rwd01.heroImage}
      heroImageAlt={rwd01.heroImageAlt}
      heroCaption={rwd01.heroCaption}
      secondaryCta={{ label: "Explore Our Services", href: "#services" }}
      closingHeading={rwd01.closing.heading}
      closingCopy={rwd01.closing.copy}
    >
      <section className="webdev-band" aria-labelledby="rwd01-working-together">
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Connected by design</p>
            <h2 id="rwd01-working-together">{rwd01.workingTogether.heading}</h2>
          </div>
          <div className="webdev-prose">
            {rwd01.workingTogether.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        id="services"
        className="webdev-band webdev-band-bordered"
        aria-labelledby="rwd01-services"
      >
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Seven specialist service areas</p>
          <h2 id="rwd01-services">{rwd01.servicesHeading}</h2>
        </div>

        <div className="webdev-spotlight-grid">
          {rwd01.featuredServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="webdev-spotlight-card"
            >
              <div>
                <div className="webdev-spotlight-top">
                  <span className="webdev-spotlight-num">{service.number}</span>
                  <span className="webdev-spotlight-badge">Core Commercial Service</span>
                </div>
                <h3>{service.title}</h3>
                <p className="webdev-spotlight-tagline">{service.tagline}</p>
                <p>{service.copy}</p>
                <ul className="webdev-chip-row">
                  {service.highlights.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </div>
              <span className="webdev-card-cta">
                {service.ctaLabel} <Arrow />
              </span>
            </Link>
          ))}
        </div>

        <div className="webdev-services-grid">
          {rwd01.otherServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="webdev-service-tile"
            >
              <div>
                <span className="webdev-tile-num">{service.number}</span>
                <h3>{service.title}</h3>
                <p className="webdev-tile-tagline">{service.tagline}</p>
                <p>{service.copy}</p>
              </div>
              <strong>
                {service.ctaLabel} <Arrow />
              </strong>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="webdev-full-bleed webdev-dark"
        aria-labelledby="rwd01-business-types"
      >
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow light">Who we work with</p>
            <h2 id="rwd01-business-types">{rwd01.businessTypesHeading}</h2>
          </div>
          <ol className="webdev-numbered-list">
            {rwd01.businessTypes.map((item, idx) => (
              <li key={item.title}>
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{item.title}</strong>
                  {item.copy}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="webdev-band" aria-labelledby="rwd01-journey">
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Connected customer journey</p>
          <h2 id="rwd01-journey">{rwd01.illustrativeJourney.heading}</h2>
        </div>

        <div className="webdev-illustrative-box">
          <span className="webdev-illustrative-badge">Illustrative Example</span>
          <h3>{rwd01.illustrativeJourney.label}</h3>
          <ol className="webdev-steps-grid">
            {rwd01.illustrativeJourney.steps.map((step, idx) => (
              <li key={step}>
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          <p>{rwd01.illustrativeJourney.closing}</p>
        </div>
      </section>

      <section
        className="webdev-band webdev-band-bordered"
        aria-labelledby="rwd01-unique"
      >
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Bespoke design, proven foundations</p>
            <h2 id="rwd01-unique">{rwd01.uniqueDesign.heading}</h2>
          </div>
          <div className="webdev-prose">
            {rwd01.uniqueDesign.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        className="webdev-full-bleed webdev-white"
        aria-labelledby="rwd01-how-we-work"
      >
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Delivery approach</p>
          <h2 id="rwd01-how-we-work">{rwd01.howWeWork.heading}</h2>
        </div>
        <ol className="webdev-steps-grid">
          {rwd01.howWeWork.steps.map((step, idx) => (
            <li key={step.title}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <strong>{step.title}</strong>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <WebDevFaqSection
        id="rwd01-faqs"
        heading={rwd01.faqsHeading}
        faqs={rwd01.faqs}
      />
    </WebDevShell>
  );
}
