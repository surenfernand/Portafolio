import Link from "next/link";
import { whatsapp } from "@/lib/content";

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="wrap home-hero-grid">
        <div>
          <div className="home-eyebrow">
            Websites · Online stores · Custom software
          </div>
          <h1 id="hero-title">
            Your business.
            <br />
            <span>Built for the web.</span>
          </h1>
          <p className="home-hero-copy">
            We help businesses turn good ideas into clear, useful digital
            experiences—from a first website to a complete online store or custom
            platform.
          </p>
          <div className="home-hero-actions">
            <a
              className="button"
              href={whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tell us about your project <span aria-hidden="true">↗</span>
            </a>
            <Link className="button light" href="#work">
              Explore our work <span aria-hidden="true">↓</span>
            </Link>
          </div>
          <div className="home-tiny-note">
            Based in Sri Lanka · Working with businesses everywhere
          </div>
        </div>
        <div className="home-showcase" aria-label="Illustrative website preview">
          <div className="home-screen-top">
            <div className="home-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <span className="home-mono home-screen-label">WEB LOOM / PROJECT PREVIEW</span>
            <span className="home-mono home-screen-label">↗</span>
          </div>
          <div className="home-mock-site">
            <div className="home-mock-nav">
              <span>MERAKI</span>
              <span>STUDIO　 SHOP　 ABOUT</span>
            </div>
            <div className="home-mock-orb" aria-hidden="true" />
            <div className="home-mock-hero">
              <small className="home-mono">MADE WITH INTENTION</small>
              <strong>
                Find your
                <br />
                kind of beautiful.
              </strong>
              <p>Art and objects for the spaces you call home.</p>
              <b className="home-mono">EXPLORE THE COLLECTION ↗</b>
            </div>
          </div>
          <div className="home-floating-tag home-mono">
            ✳ DESIGN → DEVELOP → DELIVER
          </div>
        </div>
      </div>
    </section>
  );
}