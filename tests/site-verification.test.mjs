import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const APP_DIR = path.join(ROOT, "app");
const NEXT_SERVER_APP_DIR = path.join(ROOT, ".next", "server", "app");
const ROUTES_MANIFEST_PATH = path.join(ROOT, ".next", "routes-manifest.json");

const SITE_URL = "https://rolodexrebels.co.uk";
const GA_MEASUREMENT_ID = "G-EZSJL5TG8N";

const EXPECTED_INDEXABLE_PATHS = [
  "/",
  "/why-us",
  "/services",
  "/services/get-heard",
  "/services/get-seen",
  "/services/build-your-audience",
  "/services/sell-the-show",
  "/services/grassroots",
  "/services/digital-creative",
  "/services/music-pr",
  "/guides",
  "/guides/music-pr-for-independent-artists",
  "/guides/how-much-does-music-pr-cost-uk",
  "/guides/music-pr-vs-music-promotion",
  "/guides/how-much-does-flyer-distribution-cost",
  "/guides/flyer-vs-poster-distribution",
  "/guides/how-to-plan-a-flyer-poster-distribution-campaign",
  "/services/grassroots/flyer-distribution",
  "/services/grassroots/flyer-distribution/kent",
  "/services/grassroots/poster-distribution",
  "/services/festival-marketing",
  "/services/artist-website-design",
  "/services/event-festival-websites",
  "/who-we-help",
  "/who-we-help/artists",
  "/who-we-help/labels-managers",
  "/who-we-help/promoters-venues-festivals",
  "/web-development",
  "/web-development/business-websites",
  "/web-development/ecommerce",
  "/web-development/bookings",
  "/web-development/customer-portals",
  "/web-development/business-solutions",
  "/web-development/digital-growth",
  "/web-development/website-management",
  "/start-a-project",
  "/privacy",
  "/cookies",
];

const PAUSED_ROUTES = [
  "/results",
  "/insights",
  "/services/live-show-websites",
];

const EXPECTED_PERMANENT_REDIRECTS = [
  {
    source: "/services/grassroots/music-street-teams",
    destination: "/services/grassroots",
  },
  {
    source: "/contact",
    destination: "/start-a-project",
  },
  {
    source: "/services/digital-and-creative",
    destination: "/services/digital-creative",
  },
  {
    source: "/who-we-help/live-music",
    destination: "/who-we-help/promoters-venues-festivals",
  },
];

// Strategy V2 confidentiality & truth guardrails: private people, internal platforms,
// and legacy brands must never leak into active public copy or metadata.
const FORBIDDEN_LEGACY_PATTERNS = [
  /\bRaphael\s+Domalik\b/i,
  /\bEvent\s+Suite\b/i,
  /\bEvent\s+Growth\s+Studio\b/i,
  /\bAllxs\b/i,
  /\bPrestige\s+ID\b/i,
  /\bLast\s+Train\s+Home\b/i,
  /egslive\.com/i,
];

const APPROVED_CLIENTS = [
  "SJM",
  "DMPUK",
  "Live Nation",
  "Communion Music",
  "Kilimanjaro",
  "Stick-Up Media",
  "Metropolis Music",
];

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function collectFiles(dir, predicate) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath, predicate));
    } else if (predicate(fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

function parseIndexableRoutesFromSource() {
  const src = readText("app/indexable-routes.ts");
  const matches = [...src.matchAll(/\[\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,\s*([0-9.]+)\s*\]/g)];
  return matches.map((m) => ({
    path: m[1],
    changeFrequency: m[2],
    priority: Number(m[3]),
  }));
}

function routeToHtmlPath(routePath) {
  if (routePath === "/") {
    return path.join(NEXT_SERVER_APP_DIR, "index.html");
  }
  return path.join(NEXT_SERVER_APP_DIR, `${routePath.slice(1)}.html`);
}

function decodeHtmlEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'");
}

function extractMetaContent(html, attrName, attrValue) {
  const tagRegex = new RegExp(
    `<meta\\b[^>]*\\b${attrName}=["']${attrValue}["'][^>]*>`,
    "gi",
  );
  const matches = [...html.matchAll(tagRegex)];
  return matches
    .map((m) => {
      const contentMatch = m[0].match(/\bcontent=["']([^"']*)["']/i);
      return contentMatch ? decodeHtmlEntities(contentMatch[1]) : null;
    })
    .filter((v) => v !== null);
}

function extractJsonLdPayloads(html) {
  const payloads = [];
  const regex = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(regex)) {
    const raw = match[1].trim().replace(/\\u003c/g, "<");
    payloads.push(JSON.parse(raw));
  }
  return payloads;
}

function stripJsonLdAndHeadScripts(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ");
}

describe("1. Route & Sitemap Contract", () => {
  test("indexable-routes.ts defines the exact 38 approved indexable paths and excludes paused routes", () => {
    const entries = parseIndexableRoutesFromSource();
    const paths = entries.map((e) => e.path);

    assert.equal(paths.length, 38, `Expected 38 indexable routes, got ${paths.length}`);
    assert.equal(new Set(paths).size, 38, "Indexable routes must not contain duplicates");
    assert.deepEqual(paths, EXPECTED_INDEXABLE_PATHS);

    for (const paused of PAUSED_ROUTES) {
      assert.ok(!paths.includes(paused), `Paused route ${paused} must not be in indexableRoutes`);
    }
    assert.ok(
      !paths.includes("/services/grassroots/music-street-teams"),
      "Retired Street Teams route must not be in indexableRoutes",
    );
  });

  test("app/sitemap.ts builds URLs against SITE_URL and gates paused datasets", () => {
    const sitemapSrc = readText("app/sitemap.ts");
    const contentSrc = readText("app/content.ts");

    assert.match(sitemapSrc, /indexableRoutes\.map/);
    assert.match(sitemapSrc, /\$\{SITE_URL\}\$\{path\}/);
    assert.match(sitemapSrc, /if \(caseStudies\.length > 0\)/);
    assert.match(sitemapSrc, /if \(insightArticles\.length > 0\)/);

    assert.match(contentSrc, /export const caseStudies:\s*CaseStudy\[\]\s*=\s*\[\s*\];/);
    assert.match(contentSrc, /export const insightArticles:\s*InsightArticle\[\]\s*=\s*\[\s*\];/);
  });

  test("app/robots.ts and proxy.ts enforce apex host, sitemap URL, and preview noindex", () => {
    const robotsSrc = readText("app/robots.ts");
    assert.match(robotsSrc, /userAgent:\s*"\*"\s*,\s*allow:\s*"\/"/);
    assert.match(robotsSrc, /userAgent:\s*"OAI-SearchBot"\s*,\s*allow:\s*"\/"/);
    assert.match(robotsSrc, /sitemap:\s*`\$\{SITE_URL\}\/sitemap\.xml`/);
    assert.match(robotsSrc, /host:\s*SITE_URL/);

    const proxySrc = readText("proxy.ts");
    assert.match(proxySrc, /const CANONICAL_HOST = "rolodexrebels\.co\.uk"/);
    assert.match(proxySrc, /X-Robots-Tag.*noindex,\s*nofollow,\s*noarchive/);
  });
});

describe("2. Paused-Route noindex Enforcement", () => {
  test("paused routes (/results, /insights, /services/live-show-websites) explicitly enforce noIndex", () => {
    const seoSrc = readText("app/seo.ts");
    assert.match(
      seoSrc,
      /robots:\s*noIndex\s*\?\s*\{\s*index:\s*false,\s*follow:\s*true,\s*googleBot:\s*\{\s*index:\s*false,\s*follow:\s*true\s*\}\s*\}/,
    );

    const resultsPage = readText("app/results/page.tsx");
    assert.match(resultsPage, /path:\s*"\/results"/);
    assert.match(resultsPage, /noIndex:\s*true/);

    const insightsPage = readText("app/insights/page.tsx");
    assert.match(insightsPage, /path:\s*"\/insights"/);
    assert.match(insightsPage, /noIndex:\s*true/);

    const liveShowPage = readText("app/services/live-show-websites/page.tsx");
    assert.match(liveShowPage, /const path = "\/services\/live-show-websites"/);
    assert.match(liveShowPage, /noIndex:\s*true/);

    const resultsSlugPage = readText("app/results/[slug]/page.tsx");
    assert.match(resultsSlugPage, /robots:\s*\{\s*index:\s*false,\s*follow:\s*false\s*\}/);

    const insightsSlugPage = readText("app/insights/[slug]/page.tsx");
    assert.match(insightsSlugPage, /robots:\s*\{\s*index:\s*false,\s*follow:\s*false\s*\}/);
  });
});

describe("3. Permanent Redirect Contract", () => {
  test("next.config.mjs defines permanent redirects including retired Street Teams route and apex host", async () => {
    const configUrl = pathToFileURL(path.join(ROOT, "next.config.mjs")).href;
    const { default: nextConfig } = await import(configUrl);
    assert.equal(nextConfig.trailingSlash, false);
    assert.equal(typeof nextConfig.redirects, "function");

    const redirects = await nextConfig.redirects();
    assert.ok(Array.isArray(redirects), "redirects() must return an array");

    for (const expected of EXPECTED_PERMANENT_REDIRECTS) {
      const match = redirects.find(
        (r) => r.source === expected.source && r.destination === expected.destination,
      );
      assert.ok(
        match,
        `Missing permanent redirect from ${expected.source} to ${expected.destination}`,
      );
      assert.equal(
        match.permanent,
        true,
        `Redirect from ${expected.source} must be permanent: true (308)`,
      );
    }

    const wwwRedirect = redirects.find(
      (r) =>
        r.source === "/:path*" &&
        r.destination === "https://rolodexrebels.co.uk/:path*" &&
        Array.isArray(r.has) &&
        r.has.some((h) => h.type === "host" && h.value === "www.rolodexrebels.co.uk"),
    );
    assert.ok(wwwRedirect, "Missing www -> apex permanent redirect");
    assert.equal(wwwRedirect.permanent, true);

    assert.equal(
      fs.existsSync(path.join(APP_DIR, "services", "grassroots", "music-street-teams", "page.tsx")),
      false,
      "Retired /services/grassroots/music-street-teams page must not exist",
    );
  });
});

describe("4. Consent-Gated Analytics (G-EZSJL5TG8N)", () => {
  test("GA4 script is strictly gated behind user consent in CookieConsent and never injected into layout.tsx", () => {
    const layoutSrc = readText("app/layout.tsx");
    assert.ok(!layoutSrc.includes(GA_MEASUREMENT_ID), "layout.tsx must not hardcode GA4 measurement ID");
    assert.ok(!layoutSrc.includes("googletagmanager.com"), "layout.tsx must not load gtag.js");
    assert.match(layoutSrc, /<AnalyticsTracker \/>/);
    assert.match(layoutSrc, /<CookieConsent \/>/);

    const consentSrc = readText("app/cookie-consent.tsx");
    assert.match(consentSrc, /const GA_ID = "G-EZSJL5TG8N"/);
    assert.match(
      consentSrc,
      /\{consent === "granted" && \(\s*<Script[\s\S]*?src=\{`https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=\$\{GA_ID\}`\}/,
    );
    assert.match(consentSrc, /gaFlags\[`ga-disable-\$\{GA_ID\}`\] = disabled/);
    assert.match(consentSrc, /if \(nextConsent === "denied"\)[\s\S]*?setGaDisabled\(true\)/);
    assert.match(consentSrc, /clearMarketingAttribution\(\)/);
    assert.match(consentSrc, /expireAnalyticsCookies\(\)/);

    const eventsSrc = readText("app/analytics-events.ts");
    assert.match(eventsSrc, /if \(!hasAnalyticsConsent\(\) \|\| !window\.gtag\) return false;/);

    const analyticsConsentSrc = readText("app/analytics-consent.ts");
    assert.match(analyticsConsentSrc, /=== "granted"/);
  });
});

describe("5. Structured Data & Metadata Integrity (Source)", () => {
  test("app/seo.ts and app/layout.tsx configure canonical domain, Organization, and WebSite JSON-LD", () => {
    const seoSrc = readText("app/seo.ts");
    assert.match(seoSrc, /export const SITE_URL = "https:\/\/rolodexrebels\.co\.uk"/);
    assert.match(seoSrc, /"@type":\s*"Organization"/);
    assert.match(seoSrc, /"@id":\s*`\$\{SITE_URL\}\/#organization`/);
    assert.match(seoSrc, /"@type":\s*"WebSite"/);
    assert.match(seoSrc, /"@id":\s*`\$\{SITE_URL\}\/#website`/);
    assert.match(seoSrc, /alternates:\s*\{\s*canonical:\s*path\s*\}/);

    const layoutSrc = readText("app/layout.tsx");
    assert.match(layoutSrc, /metadataBase:\s*new URL\(SITE_URL\)/);
    assert.match(layoutSrc, /<JsonLd data=\{organizationJsonLd\} \/>/);

    const homeSrc = readText("app/page.tsx");
    assert.match(homeSrc, /<JsonLd data=\{websiteJsonLd\} \/>/);
  });

  test("every static/dynamic active route has a backing app page implementation", () => {
    for (const routePath of EXPECTED_INDEXABLE_PATHS) {
      if (routePath === "/") {
        assert.ok(fs.existsSync(path.join(APP_DIR, "page.tsx")), "Missing app/page.tsx");
        continue;
      }
      const directPage = path.join(APP_DIR, routePath.slice(1), "page.tsx");
      if (fs.existsSync(directPage)) continue;

      if (routePath.startsWith("/services/")) {
        const slug = routePath.replace("/services/", "");
        const dynamicService = path.join(APP_DIR, "services", "[slug]", "page.tsx");
        assert.ok(
          fs.existsSync(dynamicService) && readText("app/services/[slug]/page.tsx").includes(`"${slug}"`),
          `Missing route implementation for ${routePath}`,
        );
        continue;
      }

      if (routePath.startsWith("/who-we-help/")) {
        const slug = routePath.replace("/who-we-help/", "");
        const dynamicAudience = path.join(APP_DIR, "who-we-help", "[slug]", "page.tsx");
        assert.ok(
          fs.existsSync(dynamicAudience) && readText("app/who-we-help/[slug]/page.tsx").includes(slug),
          `Missing route implementation for ${routePath}`,
        );
        continue;
      }

      assert.fail(`Missing route implementation for ${routePath}`);
    }
  });
});

describe("6. Brand & Truth Guardrails (Source)", () => {
  test("active public source files contain zero forbidden legacy brands, private attributions, or unapproved proof", () => {
    const appFiles = collectFiles(
      APP_DIR,
      (filePath) => /\.(ts|tsx)$/.test(filePath) && !filePath.includes(`${path.sep}services${path.sep}live-show-websites${path.sep}`),
    );

    for (const filePath of appFiles) {
      const content = fs.readFileSync(filePath, "utf8");
      const rel = path.relative(ROOT, filePath);
      for (const pattern of FORBIDDEN_LEGACY_PATTERNS) {
        assert.equal(
          pattern.test(content),
          false,
          `Forbidden legacy/private reference ${pattern} found in active source ${rel}`,
        );
      }
    }

    const clientProofSrc = readText("app/client-proof.tsx");
    for (const client of APPROVED_CLIENTS) {
      assert.ok(clientProofSrc.includes(client), `Expected approved client ${client} in client-proof.tsx`);
    }
  });
});

describe("6b. Security Headers, Error Recovery, Landmarks & Input Hardening (Source)", () => {
  test("app/error.tsx and app/global-error.tsx provide accessible branded error recovery", () => {
    const errSrc = readText("app/error.tsx");
    assert.match(errSrc, /"use client"/);
    assert.match(errSrc, /<main id="main"/);
    assert.match(errSrc, /onClick=\{reset\}/);

    const globalErrSrc = readText("app/global-error.tsx");
    assert.match(globalErrSrc, /"use client"/);
    assert.match(globalErrSrc, /<main[\s\S]*?id="main"/);
    assert.match(globalErrSrc, /onClick=\{reset\}/);
  });

  test("next.config.mjs disables X-Powered-By and sets baseline security headers", async () => {
    const configUrl = pathToFileURL(path.join(ROOT, "next.config.mjs")).href;
    const { default: nextConfig } = await import(configUrl);
    assert.equal(nextConfig.poweredByHeader, false);
    assert.equal(typeof nextConfig.headers, "function");

    const headerRules = await nextConfig.headers();
    const globalRule = headerRules.find((r) => r.source === "/(.*)");
    assert.ok(globalRule, "next.config.mjs must define /(.*) security headers");
    const map = new Map(globalRule.headers.map((h) => [h.key, h.value]));
    assert.equal(map.get("X-Content-Type-Options"), "nosniff");
    assert.equal(map.get("Referrer-Policy"), "strict-origin-when-cross-origin");
    assert.equal(map.get("X-Frame-Options"), "DENY");
    assert.equal(map.get("Permissions-Policy"), "camera=(), microphone=(), geolocation=()");
  });

  test("InternalPage and NotFound place SiteHeader/SiteFooter outside <main id=\"main\"> with skip link and keyboard focus hooks", () => {
    const internalSrc = readText("app/internal-page.tsx");
    assert.match(internalSrc, /<a className="skip-link" href="#main">/);
    assert.match(internalSrc, /<SiteHeader \/>[\s\S]*?<main id="main"[\s\S]*?<\/main>[\s\S]*?<SiteFooter \/>/);

    const notFoundSrc = readText("app/not-found.tsx");
    assert.match(notFoundSrc, /<a className="skip-link" href="#main">/);
    assert.match(notFoundSrc, /<SiteHeader \/>[\s\S]*?<main id="main"[\s\S]*?<\/main>[\s\S]*?<SiteFooter \/>/);

    const mobileMenuSrc = readText("app/mobile-menu.tsx");
    assert.match(mobileMenuSrc, /"Escape"/);
    assert.match(mobileMenuSrc, /summaryRef\.current\?\.focus\(\)/);

    const consentSrc = readText("app/cookie-consent.tsx");
    assert.match(consentSrc, /bannerRef\.current\?\.focus\(\)/);
    assert.match(consentSrc, /settingsBtnRef\.current\?\.focus\(\)/);
  });

  test("IndexNow auth uses timingSafeEqual and web enquiry validates existingWebsite URL scheme", () => {
    const indexNowSrc = readText("app/api/indexnow/route.ts");
    assert.match(indexNowSrc, /timingSafeEqual/);

    const actionsSrc = readText("app/start-a-project/actions.ts");
    assert.match(actionsSrc, /isValidExistingWebsite/);
    assert.match(actionsSrc, /parsed\.protocol === "https:" \|\| parsed\.protocol === "http:"/);
  });
});

const hasBuiltApp =
  fs.existsSync(ROUTES_MANIFEST_PATH) &&
  fs.existsSync(path.join(NEXT_SERVER_APP_DIR, "index.html"));

if (hasBuiltApp) {
  describe("7. Built Next.js Artifact Verification (.next)", () => {
    test("built sitemap.xml emits exact 38 approved URLs and zero paused/retired routes", () => {
      const sitemapBodyPath = path.join(NEXT_SERVER_APP_DIR, "sitemap.xml.body");
      assert.ok(fs.existsSync(sitemapBodyPath), "Missing built .next/server/app/sitemap.xml.body");

      const xml = fs.readFileSync(sitemapBodyPath, "utf8");
      const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

      assert.equal(locs.length, 38, `Built sitemap.xml must contain 38 URLs, got ${locs.length}`);
      assert.equal(new Set(locs).size, 38, "Built sitemap.xml must not contain duplicate URLs");

      const expectedUrls = EXPECTED_INDEXABLE_PATHS.map((p) => `${SITE_URL}${p}`);
      assert.deepEqual(locs, expectedUrls);

      for (const paused of PAUSED_ROUTES) {
        assert.ok(!locs.includes(`${SITE_URL}${paused}`), `Paused route ${paused} leaked into built sitemap.xml`);
      }
    });

    test("built robots.txt permits crawling + OAI-SearchBot and points to apex sitemap", () => {
      const robotsBodyPath = path.join(NEXT_SERVER_APP_DIR, "robots.txt.body");
      assert.ok(fs.existsSync(robotsBodyPath), "Missing built .next/server/app/robots.txt.body");

      const robotsTxt = fs.readFileSync(robotsBodyPath, "utf8");
      assert.match(robotsTxt, /User-Agent:\s*\*\r?\nAllow:\s*\//);
      assert.match(robotsTxt, /User-Agent:\s*OAI-SearchBot\r?\nAllow:\s*\//);
      assert.match(robotsTxt, /Host:\s*https:\/\/rolodexrebels\.co\.uk/);
      assert.match(robotsTxt, /Sitemap:\s*https:\/\/rolodexrebels\.co\.uk\/sitemap\.xml/);
    });

    test("built routes-manifest.json compiles permanent 308 redirects", () => {
      const manifest = JSON.parse(fs.readFileSync(ROUTES_MANIFEST_PATH, "utf8"));
      assert.ok(Array.isArray(manifest.redirects), "routes-manifest.json missing redirects array");

      for (const expected of EXPECTED_PERMANENT_REDIRECTS) {
        const match = manifest.redirects.find(
          (r) => r.source === expected.source && r.destination === expected.destination,
        );
        assert.ok(match, `Compiled redirect missing: ${expected.source} -> ${expected.destination}`);
        assert.equal(match.statusCode, 308, `Expected 308 statusCode for ${expected.source}`);
      }
    });

    test("built paused routes emit meta robots noindex", () => {
      for (const pausedPath of PAUSED_ROUTES) {
        const htmlPath = routeToHtmlPath(pausedPath);
        assert.ok(fs.existsSync(htmlPath), `Missing built HTML for paused route ${pausedPath}`);
        const html = fs.readFileSync(htmlPath, "utf8");
        const robotsMeta = extractMetaContent(html, "name", "robots");
        assert.ok(
          robotsMeta.some((content) => /\bnoindex\b/i.test(content)),
          `Paused route ${pausedPath} must emit noindex meta robots tag (found: ${JSON.stringify(robotsMeta)})`,
        );
      }
    });

    test("all 38 built active routes pass metadata, canonical, H1, JSON-LD, pre-consent GA4, link integrity, and guardrail checks", () => {
      const titles = new Map();
      const descriptions = new Map();
      const redirectSources = new Set(EXPECTED_PERMANENT_REDIRECTS.map((r) => r.source));
      const validInternalPaths = new Set([...EXPECTED_INDEXABLE_PATHS, ...PAUSED_ROUTES]);

      for (const routePath of EXPECTED_INDEXABLE_PATHS) {
        const htmlPath = routeToHtmlPath(routePath);
        assert.ok(fs.existsSync(htmlPath), `Missing built HTML for ${routePath} at ${htmlPath}`);
        const html = fs.readFileSync(htmlPath, "utf8");

        // 1. Pre-consent GA4 check: gtag.js and GA_ID must NOT be in SSR HTML
        assert.ok(
          !html.includes("googletagmanager.com/gtag/js"),
          `${routePath} must not inject gtag.js before consent`,
        );
        assert.ok(
          !html.includes(GA_MEASUREMENT_ID),
          `${routePath} must not inject ${GA_MEASUREMENT_ID} into initial SSR HTML`,
        );

        // 2. Title & Description uniqueness
        const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
        assert.ok(titleMatch && titleMatch[1].trim().length > 0, `${routePath} missing <title>`);
        const title = decodeHtmlEntities(titleMatch[1].trim());
        assert.ok(!titles.has(title), `Duplicate title "${title}" on ${routePath} and ${titles.get(title)}`);
        titles.set(title, routePath);

        const descValues = extractMetaContent(html, "name", "description");
        assert.equal(descValues.length, 1, `${routePath} must have exactly 1 meta description`);
        const description = descValues[0].trim();
        assert.ok(description.length > 0, `${routePath} meta description must be non-empty`);
        assert.ok(
          !descriptions.has(description),
          `Duplicate meta description on ${routePath} and ${descriptions.get(description)}`,
        );
        descriptions.set(description, routePath);

        // 3. Canonical URL & indexable robots
        const canonicalMatch = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i);
        assert.ok(canonicalMatch, `${routePath} missing canonical link`);
        const hrefMatch = canonicalMatch[0].match(/\bhref=["']([^"']+)["']/i);
        assert.ok(hrefMatch, `${routePath} canonical link missing href`);
        const expectedCanonical = routePath === "/" ? SITE_URL : `${SITE_URL}${routePath}`;
        assert.ok(
          hrefMatch[1] === expectedCanonical || (routePath === "/" && hrefMatch[1] === `${SITE_URL}/`),
          `${routePath} canonical mismatch: expected ${expectedCanonical}, got ${hrefMatch[1]}`,
        );

        const robotsMeta = extractMetaContent(html, "name", "robots");
        assert.ok(
          robotsMeta.some((content) => /\bindex\b/i.test(content) && !/\bnoindex\b/i.test(content)),
          `${routePath} must be indexable (found robots=${JSON.stringify(robotsMeta)})`,
        );

        // 4. Single H1
        const h1Matches = [...html.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)];
        assert.equal(h1Matches.length, 1, `${routePath} must have exactly 1 <h1>, found ${h1Matches.length}`);

        // 5. Structured data (JSON-LD)
        const jsonLdPayloads = extractJsonLdPayloads(html);
        const types = jsonLdPayloads.map((node) => node["@type"]);
        assert.ok(types.includes("Organization"), `${routePath} missing Organization JSON-LD`);
        for (const node of jsonLdPayloads) {
          assert.equal(node["@context"], "https://schema.org", `${routePath} JSON-LD missing schema.org @context`);
        }
        if (routePath === "/") {
          assert.ok(types.includes("WebSite"), "Homepage missing WebSite JSON-LD");
        } else if (routePath !== "/privacy" && routePath !== "/cookies") {
          assert.ok(types.includes("BreadcrumbList"), `${routePath} missing BreadcrumbList JSON-LD`);
        }

        // 6. Internal link integrity (no broken / retired / results / insights links)
        const hrefs = [...html.matchAll(/<a\b[^>]*href=["'](\/[^"'#?]*)(?:[?#][^"']*)?["']/gi)].map((m) => m[1]);
        for (const target of hrefs) {
          if (target.startsWith("/_next/") || target === "/google5545d78fd95057bb.html") continue;
          assert.ok(
            !redirectSources.has(target),
            `${routePath} links to retired/redirecting URL ${target}`,
          );
          assert.ok(
            target !== "/results" && target !== "/insights",
            `${routePath} must not link to paused ${target}`,
          );
          assert.ok(
            validInternalPaths.has(target),
            `${routePath} contains broken internal link ${target}`,
          );
        }

        // 7. Brand & truth guardrails on visible built HTML
        const visibleHtml = stripJsonLdAndHeadScripts(html);
        for (const pattern of FORBIDDEN_LEGACY_PATTERNS) {
          assert.equal(
            pattern.test(visibleHtml),
            false,
            `${routePath} built HTML leaked forbidden legacy string ${pattern}`,
          );
        }
      }
    });
  });
}
