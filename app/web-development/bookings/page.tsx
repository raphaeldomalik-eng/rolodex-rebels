import type { Metadata } from "next";
import { pageMetadata } from "../../seo";
import {
  WebDevFaqSection,
  WebDevRelatedSection,
  WebDevShell,
} from "../components";
import { rwd04 } from "../data";

export const metadata: Metadata = pageMetadata({
  title: rwd04.seoTitle,
  description: rwd04.metaDescription,
  path: rwd04.path,
  image: {
    url: rwd04.heroImage,
    width: 1376,
    height: 768,
    alt: rwd04.heroImageAlt,
  },
});

const illustrativeDays = [
  {
    day: "Mon",
    slots: [
      { label: "09:00 Available", kind: "open" },
      { label: "13:00 Booked", kind: "booked" },
    ],
  },
  {
    day: "Tue",
    slots: [
      { label: "10:00 Prov. Hold", kind: "hold" },
      { label: "14:00 Available", kind: "open" },
    ],
  },
  {
    day: "Wed",
    slots: [
      { label: "09:00 Available", kind: "open" },
      { label: "15:00 Available", kind: "open" },
    ],
  },
  {
    day: "Thu",
    slots: [
      { label: "11:00 Booked", kind: "booked" },
      { label: "14:30 Prov. Hold", kind: "hold" },
    ],
  },
  {
    day: "Fri",
    slots: [
      { label: "09:30 Available", kind: "open" },
      { label: "13:00 Booked", kind: "booked" },
    ],
  },
] as const;

export default function BookingsPage() {
  return (
    <WebDevShell
      currentPath={rwd04.path}
      serviceName={rwd04.h1}
      serviceDescription={rwd04.metaDescription}
      serviceParam={rwd04.serviceParam}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Web & Digital Solutions", path: "/web-development" },
        { name: "Bookings & Reservations", path: rwd04.path },
      ]}
      h1={rwd04.h1}
      supportingHeadline={rwd04.supportingHeadline}
      intro={rwd04.intro}
      heroImage={rwd04.heroImage}
      heroImageAlt={rwd04.heroImageAlt}
      heroCaption={rwd04.heroCaption}
      closingHeading={rwd04.closing.heading}
      closingCopy={rwd04.closing.copy}
    >
      <section className="webdev-band" aria-labelledby="rwd04-first-enquiry">
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Clear booking models</p>
            <h2 id="rwd04-first-enquiry">{rwd04.firstEnquiry.heading}</h2>
          </div>
          <div className="webdev-prose">
            {rwd04.firstEnquiry.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="webdev-illustrative-box">
          <span className="webdev-illustrative-badge">Illustrative Concept</span>
          <h3>Customer availability view &amp; staff workflow</h3>
          <div className="webdev-diagram-grid">
            <div className="webdev-mock-panel">
              <div className="webdev-mock-panel-header">
                <span>Customer-side availability</span>
                <span className="webdev-mock-tag pink">Illustrative</span>
              </div>
              <div className="webdev-calendar-grid">
                {illustrativeDays.map((item) => (
                  <div className="webdev-calendar-day" key={item.day}>
                    <strong>{item.day}</strong>
                    <div className="webdev-calendar-slots">
                      {item.slots.map((slot) => (
                        <span
                          key={slot.label}
                          className={`webdev-slot ${slot.kind}`}
                        >
                          {slot.label}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="webdev-mock-panel">
              <div className="webdev-mock-panel-header">
                <span>Staff-side booking workflow</span>
                <span className="webdev-mock-tag">Illustrative</span>
              </div>
              <ol className="webdev-numbered-list">
                <li>
                  <span>01</span>
                  <div>Structured request arrives in team work inbox</div>
                </li>
                <li>
                  <span>02</span>
                  <div>Check resource conflicts, buffers &amp; capacity</div>
                </li>
                <li>
                  <span>03</span>
                  <div>Issue quotation &amp; optional provisional hold</div>
                </li>
                <li>
                  <span>04</span>
                  <div>Confirm reservation &amp; update operational schedule</div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section
        className="webdev-band webdev-band-bordered"
        aria-labelledby="rwd04-capabilities"
      >
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Scheduling &amp; operations</p>
          <h2 id="rwd04-capabilities">{rwd04.capabilitiesHeading}</h2>
        </div>

        <div className="webdev-cap-grid three-col">
          {rwd04.capabilities.map((cap, idx) => (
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
        aria-labelledby="rwd04-who"
      >
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow light">Industry applications</p>
            <h2 id="rwd04-who">{rwd04.whoCanBenefitHeading}</h2>
          </div>
          <ol className="webdev-numbered-list">
            {rwd04.whoCanBenefit.map((item, idx) => (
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

      <section className="webdev-band" aria-labelledby="rwd04-journey">
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Enquiry to confirmation</p>
          <h2 id="rwd04-journey">{rwd04.illustrativeJourney.heading}</h2>
        </div>

        <div className="webdev-illustrative-box">
          <span className="webdev-illustrative-badge">Illustrative Example</span>
          <h3>{rwd04.illustrativeJourney.label}</h3>
          <ol className="webdev-steps-grid">
            {rwd04.illustrativeJourney.steps.map((step, idx) => (
              <li key={step}>
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          <p>{rwd04.illustrativeJourney.note}</p>
        </div>
      </section>

      <section
        className="webdev-band webdev-band-bordered"
        aria-labelledby="rwd04-connect"
      >
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Connected operations</p>
            <h2 id="rwd04-connect">{rwd04.connectBookings.heading}</h2>
          </div>
          <div className="webdev-prose">
            {rwd04.connectBookings.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <WebDevRelatedSection links={rwd04.related} serviceName={rwd04.h1} />

      <WebDevFaqSection
        id="rwd04-faqs"
        heading={rwd04.faqsHeading}
        faqs={rwd04.faqs}
      />
    </WebDevShell>
  );
}
