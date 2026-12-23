import type { Metadata } from "next";
import { pageMetadata } from "../../seo";
import {
  WebDevFaqSection,
  WebDevRelatedSection,
  WebDevShell,
} from "../components";
import { rwd06 } from "../data";

export const metadata: Metadata = pageMetadata({
  title: rwd06.seoTitle,
  description: rwd06.metaDescription,
  path: rwd06.path,
  image: {
    url: rwd06.heroImage,
    width: 1376,
    height: 768,
    alt: rwd06.heroImageAlt,
  },
});

const illustrativeProcessNodes = [
  {
    step: "Step 01",
    title: "Website Request",
    copy: "Customer submits a structured enquiry, booking or order online.",
  },
  {
    step: "Step 02",
    title: "Existing Business System",
    copy: "Approved interface passes details to the responsible record system.",
  },
  {
    step: "Step 03",
    title: "Staff Action",
    copy: "Team reviews conflicts, prepares quotations or confirms fulfilment.",
  },
  {
    step: "Step 04",
    title: "Customer Update",
    copy: "Authorised confirmation or status update reaches the customer.",
  },
] as const;

export default function BusinessSolutionsPage() {
  return (
    <WebDevShell
      currentPath={rwd06.path}
      serviceName={rwd06.h1}
      serviceDescription={rwd06.metaDescription}
      serviceParam={rwd06.serviceParam}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Web & Digital Solutions", path: "/web-development" },
        { name: "Custom Business Solutions", path: rwd06.path },
      ]}
      h1={rwd06.h1}
      supportingHeadline={rwd06.supportingHeadline}
      intro={rwd06.intro}
      heroImage={rwd06.heroImage}
      heroImageAlt={rwd06.heroImageAlt}
      heroCaption={rwd06.heroCaption}
      closingHeading={rwd06.closing.heading}
      closingCopy={rwd06.closing.copy}
    >
      <section className="webdev-band" aria-labelledby="rwd06-problem">
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Process first</p>
            <h2 id="rwd06-problem">{rwd06.startWithProblem.heading}</h2>
          </div>
          <div className="webdev-prose">
            {rwd06.startWithProblem.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="webdev-illustrative-box">
          <span className="webdev-illustrative-badge">Illustrative Process</span>
          <h3>Connected website-to-operations flow</h3>
          <div className="webdev-flow-chain">
            {illustrativeProcessNodes.map((node) => (
              <div className="webdev-flow-node" key={node.step}>
                <span>{node.step}</span>
                <strong>{node.title}</strong>
                <p>{node.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="webdev-band webdev-band-bordered"
        aria-labelledby="rwd06-capabilities"
      >
        <div className="webdev-section-head single">
          <p className="eyebrow pink">Integration &amp; workflow capabilities</p>
          <h2 id="rwd06-capabilities">{rwd06.capabilitiesHeading}</h2>
        </div>

        <div className="webdev-cap-grid">
          {rwd06.capabilities.map((cap, idx) => (
            <article className="webdev-cap-card" key={cap.title}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <h3>{cap.title}</h3>
              <p>{cap.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="webdev-full-bleed webdev-white"
        aria-labelledby="rwd06-workflow"
      >
        <div className="webdev-section-head single">
          <span className="webdev-illustrative-badge">Illustrative Example</span>
          <h2 id="rwd06-workflow">{rwd06.workflowTable.heading}</h2>
          <p className="webdev-lead-copy" style={{ marginTop: "12px" }}>
            <strong>{rwd06.workflowTable.label}</strong>
          </p>
        </div>

        <div className="webdev-table-wrap">
          <table className="webdev-table">
            <thead>
              <tr>
                <th scope="col">What the customer does</th>
                <th scope="col">What the business does</th>
              </tr>
            </thead>
            <tbody>
              {rwd06.workflowTable.rows.map((row) => (
                <tr key={row.customer}>
                  <td>{row.customer}</td>
                  <td>{row.business}</td>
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
          {rwd06.workflowTable.closing}
        </p>
      </section>

      <section className="webdev-band" aria-labelledby="rwd06-fits">
        <div className="webdev-section-head">
          <div>
            <p className="eyebrow pink">Scoped delivery</p>
            <h2 id="rwd06-fits">{rwd06.fitsToday.heading}</h2>
          </div>
          <div className="webdev-prose">
            {rwd06.fitsToday.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <WebDevFaqSection
        id="rwd06-faqs"
        heading={rwd06.faqsHeading}
        faqs={rwd06.faqs}
      />

      <WebDevRelatedSection links={rwd06.related} serviceName={rwd06.h1} />
    </WebDevShell>
  );
}
