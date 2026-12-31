"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-GB">
      <body
        style={{
          margin: 0,
          background: "#090909",
          color: "#ffffff",
          fontFamily: "Arial, Helvetica, sans-serif",
          lineHeight: 1.6,
        }}
      >
        <main
          id="main"
          style={{
            maxWidth: "46rem",
            margin: "0 auto",
            padding: "5rem 1.5rem",
          }}
        >
          <p
            style={{
              margin: "0 0 1rem",
              color: "#ef006f",
              fontSize: "0.875rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            ROLODEX REBELS · RECOVERY
          </p>
          <h1
            style={{
              margin: "0 0 1rem",
              fontSize: "clamp(2.25rem, 6vw, 4rem)",
              lineHeight: 0.95,
              textTransform: "uppercase",
            }}
          >
            Something went wrong loading this page.
          </h1>
          <p style={{ margin: "0 0 2rem", color: "#e5e4df", maxWidth: "40rem" }}>
            An unexpected error interrupted this view. Try again now or return to the Rolodex Rebels
            home page.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                cursor: "pointer",
                padding: "0.85rem 1.4rem",
                background: "#ef006f",
                color: "#090909",
                border: "2px solid #ef006f",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                color: "#ffffff",
                fontWeight: 700,
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              Back to Rolodex Rebels ↗
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
