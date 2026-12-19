"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error boundary caught:", error);
  }, [error]);

  return (
    <html lang="en-IN">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          backgroundColor: "#060A12",
          color: "#C9D1DA",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <main
          style={{
            width: "100%",
            maxWidth: "640px",
            backgroundColor: "#0D1422",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "2px",
            padding: "32px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "0.75rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#5393F8",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            Vector Dynamics Aeroworks · System Notice
          </p>
          <h1
            style={{
              margin: "12px 0 0",
              fontSize: "2rem",
              lineHeight: 1.15,
              fontWeight: 500,
              letterSpacing: "-0.025em",
              color: "#F2F5F9",
            }}
          >
            Something went wrong.
          </h1>
          <p style={{ margin: "16px 0 0", fontSize: "1rem", lineHeight: 1.6, color: "#C9D1DA" }}>
            An unexpected error interrupted this page. Try reloading, return to the home page, or email our team
            directly.
          </p>
          <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                minHeight: "44px",
                padding: "10px 20px",
                backgroundColor: "#1F63D6",
                color: "#FFFFFF",
                border: "1px solid #1F63D6",
                borderRadius: "2px",
                fontSize: "0.9375rem",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                minHeight: "44px",
                padding: "10px 20px",
                backgroundColor: "transparent",
                color: "#F2F5F9",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                borderRadius: "2px",
                fontSize: "0.9375rem",
                fontWeight: 500,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Return Home
            </a>
            <a
              href="/contact"
              style={{
                minHeight: "44px",
                padding: "10px 20px",
                backgroundColor: "transparent",
                color: "#F2F5F9",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                borderRadius: "2px",
                fontSize: "0.9375rem",
                fontWeight: 500,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Make an Enquiry
            </a>
          </div>
          <p
            style={{
              margin: "24px 0 0",
              paddingTop: "16px",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              fontSize: "0.875rem",
              color: "#8FA3BF",
            }}
          >
            Direct technical contact:{" "}
            <a href="mailto:contact@vdaeroworks.com" style={{ color: "#F2F5F9", textUnderlineOffset: "4px" }}>
              contact@vdaeroworks.com
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
