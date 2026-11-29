import Link from "next/link";
import {
  homeBenefits,
  homeFaqs,
  homeServices,
  homeSteps,
  homeWork,
  whatsapp,
} from "@/lib/home-content";

export function HomeTrust() {
  return (
    <div className="home-trust">
      <div className="wrap home-trust-row">
        <div className="home-eyebrow">One team, from idea to launch</div>
        <div className="home-trust-item">
          <b>01</b> Thoughtful design
        </div>
        <div className="home-trust-item">
          <b>02</b> Useful technology
        </div>
        <div className="home-trust-item">
          <b>03</b> Ongoing partnership
        </div>
      </div>
    </div>
  );
}

export function HomeServices() {
  return (
    <section className="home-block" id="services">
      <div className="wrap">
        <div className="home-section-head">
          <div>
            <div className="home-eyebrow">What we can build together</div>
            <h2>Digital tools that move your business forward.</h2>
          </div>
          <p>
            Start with what you need today. Build a foundation that can grow with
            you tomorrow.
          </p>
        </div>
        <div className="home-cards">
          {homeServices.map((service) => (
            <article className="home-card" key={service.title}>
              <div className="home-card-icon" aria-hidden="true">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeProcess() {
  return (
    <section className="home-block home-process-band" id="process">
      <div className="wrap">
        <div className="home-section-head">
          <div>
            <div className="home-eyebrow">A clear path from start to launch</div>
            <h2>Good work comes from good collaboration.</h2>
          </div>
          <p>
            You&apos;ll know what we&apos;re doing, what comes next and where your
            feedback matters.
          </p>
        </div>
        <div className="home-steps">
          {homeSteps.map((step) => (
            <article className="home-step" key={step.num}>
              <div className="home-mono home-step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeWork() {
  return (
    <section className="home-block" id="work">
      <div className="wrap">
        <div className="home-section-head">
          <div>
            <div className="home-eyebrow">Selected work</div>
            <h2>Different businesses. Thoughtful digital experiences.</h2>
          </div>
          <p>
            Explore a few project directions from our portfolio. See more on the{" "}
            <Link href="/work">work page</Link>.
          </p>
        </div>
        <div className="home-work-grid">
          {homeWork.map((project) => (
            <article
              className={
                project.variant === "two"
                  ? "home-project home-project-two"
                  : "home-project"
              }
              key={project.caption}
            >
              <div className="home-mono home-project-label">
                <span>{project.label}</span>
                <span>{project.tag}</span>
              </div>
              <div className="home-project-art">
                <h3>
                  {project.title.split("\n").map((line, index) => (
                    <span key={line}>
                      {line}
                      {index === 0 ? <br /> : null}
                    </span>
                  ))}
                </h3>
                <p>{project.description}</p>
                <b className="home-mono">{project.cta}</b>
              </div>
              <div className="home-project-caption">
                {project.caption}
                <span>{project.sub}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeWhy() {
  return (
    <section className="home-block">
      <div className="wrap home-why-grid">
        <div>
          <div className="home-eyebrow">Why work with Web Loom Zone</div>
          <h2>Built around your business, not a one-size-fits-all template.</h2>
          <p>
            Clear communication and considered decisions at every stage help make
            a website that works for the people who use it and the team that runs
            it.
          </p>
        </div>
        <div className="home-benefits">
          {homeBenefits.map((benefit) => (
            <article className="home-benefit" key={benefit.title}>
              <b>{benefit.title}</b>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeQuote() {
  return (
    <section className="home-block home-block-tight">
      <div className="wrap">
        <div className="home-quote">
          <blockquote>
            “A great website should make the next step feel clear—for your
            customers and for your business.”
          </blockquote>
          <cite className="home-mono">Our approach · Web Loom Zone</cite>
        </div>
      </div>
    </section>
  );
}

export function HomeFaq() {
  return (
    <section className="home-block" id="faq">
      <div className="wrap">
        <div className="home-section-head">
          <div>
            <div className="home-eyebrow">A few useful answers</div>
            <h2>Questions before you get started?</h2>
          </div>
        </div>
        <div className="home-faq-list">
          {homeFaqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeCta() {
  return (
    <section className="home-cta" id="contact">
      <div className="wrap">
        <div className="home-cta-box">
          <div>
            <div className="home-eyebrow">Have something in mind?</div>
            <h2>Let&apos;s make your next idea real.</h2>
            <p>
              Tell us what you&apos;re building, what&apos;s not working today, or
              where you&apos;d like your business to go. We&apos;ll take it from
              there.
            </p>
          </div>
          <div className="home-cta-actions">
            <a
              className="button"
              href={whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start a WhatsApp chat ↗
            </a>
            <Link className="button light" href="/pricing">
              View pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}