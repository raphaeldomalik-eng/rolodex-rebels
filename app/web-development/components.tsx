import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "../internal-page";
import { JsonLd } from "../json-ld";
import { breadcrumbJsonLd, serviceJsonLd, type BreadcrumbItem } from "../seo";
import { SiteFooter, SiteHeader } from "../site-chrome";
import {
  discussProjectHref,
  webDevNavItems,
  type FaqItem,
  type RelatedLink,
} from "./data";

export function WebDevShell({
  currentPath,
  serviceName,
  serviceDescription,
  serviceParam,
  breadcrumbs,
  h1,
  supportingHeadline,
  intro,
  heroImage,
  heroImageAlt,
  heroCaption,
  secondaryCta,
  closingHeading,
  closingCopy,
  children,
}: {
  currentPath: string;
  serviceName: string;
  serviceDescription: string;
  serviceParam: string;
  breadcrumbs: BreadcrumbItem[];
  h1: string;
  supportingHeadline: string;
  intro: readonly string[];
  heroImage: string;
  heroImageAlt: string;
  heroCaption: string;
  secondaryCta?: { label: string; href: string };
  closingHeading: string;
  closingCopy: string;
  children: ReactNode;
}) {
  const ctaHref = discussProjectHref(serviceParam);

  return (
    <main className="inner-site webdev-page">
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={serviceJsonLd({
          name: serviceName,
          description: serviceDescription,
          path: currentPath,
          areaServed: false,
          audienceType: "Businesses and organisations",
        })}
      />
      <SiteHeader />

      <section className="webdev-hero" aria-labelledby="webdev-page-title">
        <div className="webdev-hero-copy">
          <nav aria-label="Breadcrumb">
            <ol className="webdev-breadcrumbs">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.path}>
                    {index > 0 && <span aria-hidden="true">/</span>}
                    {isLast ? (
                      <span aria-current="page">{crumb.name}</span>
                    ) : (
                      <Link href={crumb.path}>{crumb.name}</Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <h1 id="webdev-page-title">{h1}</h1>
          <p className="webdev-supporting-headline">{supportingHeadline}</p>
          <div className="webdev-hero-intro">
            {intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="webdev-hero-actions">
            <Link className="button button-pink" href={ctaHref}>
              Discuss Your Project <Arrow />
            </Link>
            {secondaryCta && (
              <Link className="text-link light-link" href={secondaryCta.href}>
                {secondaryCta.label} <Arrow />
              </Link>
            )}
          </div>
        </div>

        <figure className="webdev-hero-media">
          <Image
            src={heroImage}
            alt={heroImageAlt}
            width={1376}
            height={768}
            sizes="(max-width: 760px) 92vw, (max-width: 1100px) 680px, 42vw"
            fetchPriority="high"
            loading="eager"
          />
          <figcaption>{heroCaption}</figcaption>
        </figure>
      </section>

      <nav className="webdev-subnav" aria-label="Web and Digital Solutions sections">
        <ul className="webdev-subnav-list">
          {webDevNavItems.map((item) => {
            const isActive = item.href === currentPath;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={[
                    item.priority ? "is-priority" : "",
                    isActive ? "is-active" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.shortLabel}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="webdev-content">{children}</div>

      <section className="webdev-closing" aria-labelledby="webdev-closing-title">
        <div className="webdev-closing-inner">
          <p className="eyebrow">Next step</p>
          <h2 id="webdev-closing-title">{closingHeading}</h2>
          <p className="webdev-closing-copy">{closingCopy}</p>
          <Link className="button button-dark" href={ctaHref}>
            Discuss Your Project <Arrow />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

export function WebDevFaqSection({
  heading,
  faqs,
  id,
}: {
  heading: string;
  faqs: readonly FaqItem[];
  id: string;
}) {
  return (
    <section className="service-questions" aria-labelledby={id}>
      <h2 id={id}>{heading}</h2>
      {faqs.map((item) => (
        <article className="service-question" key={item.question}>
          <h3>{item.question}</h3>
          <div>
            <p>{item.answer}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export function WebDevRelatedSection({
  links,
  serviceName,
}: {
  links: readonly RelatedLink[];
  serviceName: string;
}) {
  return (
    <section className="webdev-related" aria-label={`Related to ${serviceName}`}>
      <p className="eyebrow pink">Related services</p>
      <h2>Explore connected capabilities</h2>
      <div
        className={
          links.length === 3
            ? "webdev-related-grid three-col"
            : "webdev-related-grid"
        }
      >
        {links.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
            <Arrow />
          </Link>
        ))}
      </div>
      <p style={{ marginTop: "24px", marginBottom: 0 }}>
        <Link className="text-link" href="/web-development">
          Back to Web &amp; Digital Solutions <Arrow />
        </Link>
      </p>
    </section>
  );
}
