import type { Metadata, Viewport } from "next";
import { whatsapp } from "@/lib/content";
import "./maintenance.css";

export const metadata: Metadata = {
  title: "We'll Be Back Soon | Web Loom Zone",
  description:
    "Web Loom Zone is temporarily unavailable while we make improvements. We'll be back soon.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#07101d",
};

export default function MaintenancePage() {
  return (
    <div className="maintenance-page">
      <header className="maintenance-header">
        <div className="maintenance-brand" aria-label="Web Loom Zone">
          <span className="maintenance-brand-mark" aria-hidden="true">
            WZ
          </span>
          <span className="maintenance-brand-name">
            web loom <span>zone.</span>
          </span>
        </div>
        <div className="maintenance-status">
          <i aria-hidden="true" />
          Temporarily unavailable
        </div>
      </header>

      <main className="maintenance-main">
        <section className="maintenance-content" aria-labelledby="maintenance-title">
          <div className="maintenance-icon-wrap" aria-hidden="true">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M29.6 9.3a10.1 10.1 0 0 0-13.2 13.2L5.7 33.2a4.8 4.8 0 0 0 6.8 6.8l10.7-10.7a10.1 10.1 0 0 0 13.2-13.2l-6.8 6.8-6.8-6.8 6.8-6.8Z" />
              <path d="M33.5 32.5v.1M39 37.5v.1M35.5 42v.1" />
            </svg>
          </div>
          <div className="maintenance-eyebrow">A little work behind the scenes</div>
          <h1 id="maintenance-title">
            We&apos;ll be back<span>soon.</span>
          </h1>
          <p className="maintenance-lead">
            We&apos;re making a few improvements to the Web Loom Zone website.
            The site is temporarily unavailable while we get everything ready.
          </p>
          <div className="maintenance-rule" aria-hidden="true" />
          <p className="maintenance-small-note">
            Thank you for your patience. If you need to discuss a project in the
            meantime, we&apos;re just a message away.
          </p>
          <a
            className="maintenance-contact"
            href={whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.5-4.9a8.4 8.4 0 1 1 16-3.9Z" />
              <path d="M8.5 8.2c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.8c-.2.2-.2.4 0 .7.6 1 1.4 1.8 2.4 2.3.3.2.5.2.7-.1l.8-.9c.2-.2.4-.3.7-.2l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.2.7-1.9.6-1.1-.2-2.5-.8-3.9-2.1-1.2-1.1-2.1-2.5-2.4-3.5-.3-.9.1-1.8.5-2.2Z" />
            </svg>
            Contact us on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="maintenance-footer">
        <span>© 2026 Web Loom Zone</span>
        <a href={whatsapp.href} target="_blank" rel="noopener noreferrer">
          WhatsApp: {whatsapp.display}
        </a>
      </footer>
    </div>
  );
}