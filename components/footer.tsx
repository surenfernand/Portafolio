import Link from "next/link";
import { whatsapp } from "@/lib/content";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Logo />
            <p className="footer-note">
              Thoughtfully designed. Carefully built. Digital experiences for
              businesses ready to grow.
            </p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link href="/#services">Services</Link>
            <Link href="/#work">Work</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
            <a href={whatsapp.href} target="_blank" rel="noopener noreferrer">
              WhatsApp ↗
            </a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Web Loom Zone</span>
          <span>Based in Sri Lanka · Working everywhere</span>
        </div>
      </div>
    </footer>
  );
}
