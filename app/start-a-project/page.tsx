import { Suspense } from "react";
import type { Metadata } from "next";
import { InternalPage, Arrow } from "../internal-page";
import { pageMetadata } from "../seo";
import { ProjectBriefForm } from "./project-brief-form";

export const metadata: Metadata = pageMetadata({
  title: "Start a Project | Music & Web Solutions | Rolodex Rebels",
  description: "Start a music marketing campaign or bespoke website project with Rolodex Rebels — PR, ticket campaigns, flyers, online shops, bookings and business websites.",
  path: "/start-a-project",
});

export default function StartProject() {
  return (
    <InternalPage eyebrow="Start a project" title={<>LET&apos;S MAKE<br /><span>SOME NOISE.</span></>} intro="Tell us what you're promoting or building, who you want to reach and what you need help with." breadcrumbs={[{ name: "Home", path: "/" }, { name: "Start a Project", path: "/start-a-project" }]}>
      <section className="contact-grid">
        <div className="contact-card">
          <p className="eyebrow pink">Email us</p>
          <h2 className="contact-email">
            <a href="mailto:joanne@rolodexrebels.co.uk?subject=Start%20a%20Rolodex%20Rebels%20project">
              JOANNE@ROLODEXREBELS.CO.UK
            </a>
          </h2>
          <p>Share what you&apos;re promoting, key dates, location, budget range and anything already live. We will come back with the clearest next step.</p>
          <a className="button button-dark" href="mailto:joanne@rolodexrebels.co.uk?subject=Start%20a%20Rolodex%20Rebels%20project">Email Rolodex Rebels <Arrow /></a>
        </div>
        <div className="contact-card">
          <p className="eyebrow pink">Call us</p>
          <h2 className="contact-tel">
            <a href="tel:+447934419997">
              07934 419 997
            </a>
          </h2>
          <p>Need to move quickly? Call to talk through a release, live show, flyer campaign or website.</p>
          <a className="text-link" href="tel:+447934419997">Call now <Arrow /></a>
        </div>
      </section>
      <Suspense fallback={null}>
        <ProjectBriefForm />
      </Suspense>
    </InternalPage>
  );
}
