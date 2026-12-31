"use client";

import Link from "next/link";
import { SiteFooter, SiteHeader } from "./site-chrome";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="inner-site">
        <section className="inner-hero">
          <div className="inner-hero-copy">
            <p className="eyebrow light">Service recovery</p>
            <h1>
              SOMETHING BROKE.
              <br />
              <span>LET&apos;S RESET.</span>
            </h1>
            <p>
              An unexpected error interrupted this page. You can try again now or head back to the
              Rolodex Rebels home page.
            </p>
            <div className="hero-actions">
              <button type="button" className="button button-pink" onClick={reset}>
                Try again
              </button>
              <Link className="text-link light-link" href="/">
                Back to Rolodex Rebels <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
