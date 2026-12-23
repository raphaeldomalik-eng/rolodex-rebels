import Image from "next/image";
import Link from "next/link";
import rebelsLogoDark from "../public/rolodex-rebels-logo-footer.png";
import { webDevNavItems } from "./web-development/data";

export const navItems = [
  ["Why Us", "/why-us"],
  ["Services", "/services"],
  ["Who We Help", "/who-we-help"],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Rolodex Rebels home">
        <Image src={rebelsLogoDark} alt="Rolodex Rebels" sizes="(max-width: 760px) 142px, 218px" loading="eager" />
      </Link>
      <nav className="primary-nav" aria-label="Primary navigation">
        {navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        <div className="nav-dropdown">
          <Link href="/web-development">Web &amp; Digital Solutions</Link>
          <div className="nav-dropdown-panel" aria-label="Web and Digital Solutions menu">
            {webDevNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={item.priority ? "is-featured" : undefined}
              >
                <span>{item.label}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <Link className="header-cta" href="/start-a-project">Start a Project</Link>
      <details className="mobile-menu">
        <summary>Menu</summary>
        <nav aria-label="Mobile navigation">
          {navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href="/guides">Guides</Link>
          <span className="mobile-nav-group-label">Web &amp; Digital Solutions</span>
          <Link href="/web-development">Web &amp; Digital Solutions</Link>
          <Link href="/web-development/ecommerce">E-commerce &amp; Retail</Link>
          <Link href="/web-development/bookings">Bookings &amp; Reservations</Link>
          <Link href="/web-development/business-websites">Business Websites</Link>
          <Link href="/web-development/customer-portals">Customer Portals</Link>
          <Link href="/web-development/business-solutions">Custom Business Solutions</Link>
          <Link href="/web-development/digital-growth">Digital Marketing &amp; Growth</Link>
          <Link href="/web-development/website-management">Website Management &amp; Support</Link>
          <Link href="/start-a-project">Start a Project</Link>
        </nav>
      </details>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="footer-brand" href="/">
        <Image src={rebelsLogoDark} alt="Rolodex Rebels" sizes="270px" />
      </Link>
      <p>Full-service music marketing and bespoke web &amp; digital solutions.<br />From the streets to the screens.</p>
      <div className="footer-links">
        {navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        <Link href="/guides">Guides</Link>
        <Link href="/web-development">Web &amp; Digital Solutions</Link>
        <Link href="/start-a-project">Start a Project</Link>
      </div>
      <div className="footer-webdev-links" aria-label="Web and Digital Solutions">
        <span>Web &amp; Digital Solutions:</span>
        {webDevNavItems.map((item) => (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© 2026 Rolodex Rebels</span>
        <span><Link href="/privacy">Privacy</Link> · <Link href="/cookies">Cookies</Link></span>
        <span>Photography: Jonathan Ikemura / Unsplash · Mico Medel / Pexels · Fabian Centeno / Unsplash</span>
      </div>
    </footer>
  );
}
