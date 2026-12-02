import { useEffect, useRef, useState } from "react";
import { profile, skills, featured, projects, education, process } from "./data/content";

const navItems = [
  ["About", "about"], ["Expertise", "expertise"], ["Skills", "skills"], ["Work", "work"],
  ["Approach", "approach"], ["Journey", "journey"], ["More", "more-about"], ["Contact", "contact"],
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function SectionHeading({ number, eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <div className="section-kicker"><span>{number}</span><i />{eyebrow}</div>
      <div className="section-heading-row">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-label="Abstract three-dimensional glass and metallic orbital artwork" role="img">
      <div className="art-glow" />
      <div className="art-grid" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="glass-core"><div className="core-highlight" /></div>
      <div className="glass-orb orb-one" />
      <div className="glass-orb orb-two" />
      <div className="metal-disc" />
      <span className="art-index">FIG. 01 / DIGITAL FORM</span>
      <span className="art-caption">STRUCTURE · SYSTEMS · DETAIL</span>
    </div>
  );
}

function ProjectVideo({ project }) {
  return (
    <div className="project-media">
      <video src={project.video} controls muted playsInline preload="metadata" aria-label={`${project.title} website preview`} />
      <span className="media-label">INTERFACE PREVIEW</span>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const cursorRef = useRef(null);

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = `Portfolio enquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  
useEffect(() => {
  const cursor = cursorRef.current;
  if (!cursor) return;

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!finePointer.matches || reducedMotion.matches) return;

  const move = (event) => {
    cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    cursor.style.opacity = "1";
  };

  const handleHover = (event) => {
    const target = event.target.closest(
      "a, button, .project-card, .expertise-card, .journey-card, .skill-panel, .extra-card"
    );

    cursor.classList.toggle("cursor-hover", Boolean(target));
  };

  const leave = () => {
    cursor.style.opacity = "0";
    cursor.classList.remove("cursor-hover");
  };

  window.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerover", handleHover);
  document.addEventListener("pointerout", handleHover);
  document.addEventListener("pointerleave", leave);

  return () => {
    window.removeEventListener("pointermove", move);
    document.removeEventListener("pointerover", handleHover);
    document.removeEventListener("pointerout", handleHover);
    document.removeEventListener("pointerleave", leave);
  };
}, []);


  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll(
      ".hero-copy, .hero-art, .intro-content, .expertise-card, .featured-project, .project-card, .process-row, .journey-card, .contact-inner"
    );
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    targets.forEach((element, index) => {
      element.classList.add("motion-reveal");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 90}ms`);
    });

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    targets.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell premium-shell">
      <div className="ambient-bg" aria-hidden="true"><span className="ambient ambient-a"/><span className="ambient ambient-b"/><span className="ambient ambient-c"/><div className="ambient-grain"/></div>
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true"><span/></div>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="monogram" href="#top" aria-label="Back to top">N<span>.</span>N</a>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s connect <Arrow diagonal /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          <span /><span />
        </button>
      </header>

      <main id="main">
        <section className="hero-section" id="top">
          <div className="hero-copy">
            <div className="availability"><span className="availability-dot" /> DIGITAL PRODUCT BUILDER <span className="availability-line" /> KERALA, INDIA</div>
            <p className="hero-overline">DESIGN-MINDED. ENGINEERING-LED.</p>
            <h1>Building digital<br /><em>experiences</em> with<br />purpose<span className="hero-period">.</span></h1>
            <p className="hero-description">
              Full-stack developer shaping thoughtful interfaces and dependable applications — from the first interaction to the systems behind it.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore selected work <Arrow /></a>
              <a className="text-link" href="#about">A little about me <Arrow diagonal /></a>
            </div>
            <div className="hero-footnote"><span>REACT</span><b>·</b><span>DJANGO REST</span><b>·</b><span>POSTGRESQL</span></div>
          </div>
          <HeroArtwork />
          <div className="hero-bottomline"><span>INDEPENDENTLY BUILT WITH CURIOSITY</span><a href="#about">SCROLL TO EXPLORE ↓</a><span>01 / 06</span></div>
        </section>

        <section className="intro-strip" id="about">
          <div className="intro-label">A DEVELOPER’S POINT OF VIEW</div>
          <div className="intro-content">
            <p className="about-name">Nihala Nasreen Bahira</p>
            <h2>I work at the intersection of <em>design clarity</em> and engineering depth.</h2>
            <div className="intro-columns">
              <p>I enjoy turning ideas into complete web experiences: interfaces that feel considered, APIs that behave predictably, and data structures that make sense behind the scenes.</p>
              <p>I’m a creative, detail-oriented and curious developer who enjoys solving problems and turning ideas into useful digital experiences. I keep exploring new technologies, learning independently and approaching challenges with both creativity and logical thinking.</p>
            </div>
            <div className="intro-signature"><span>STUDYING AT</span><strong>Zaitoon International Campus · Zaitoon, Payyannur, Kannur</strong><span className="signature-rule" /><span>FOCUSING ON FULL-STACK WEB DEVELOPMENT</span></div>
          </div>
        </section>

        <section className="expertise-section section-pad" id="expertise">
          <SectionHeading number="01" eyebrow="CAPABILITIES" title={<>A considered approach<br /><em>to the whole stack.</em></>} note="From responsive frontends to backend workflows, I enjoy understanding how every layer connects." />
          <div className="expertise-grid">
            {Object.entries(skills).map(([group, items], i) => (
              <article className="expertise-card glass-card" key={group}>
                <div className="card-topline"><span>0{i + 1}</span><span>{["INTERFACE", "SERVER", "DATA", "WORKFLOW"][i]}</span></div>
                <h3>{group}</h3>
                <p className="expertise-summary">{[
                  "Accessible, responsive interfaces with thoughtful interaction and state.",
                  "Structured APIs, authentication flows and permission-aware application logic.",
                  "Organised relational data and reliable application-level operations.",
                  "Tools and practices that support clean, maintainable development."
                ][i]}</p>
                <div className="skill-list">{items.map(item => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <SectionHeading number="02" eyebrow="SELECTED WORK" title={<>Built with intention.<br /><em>Made to be explored.</em></>} note="A selection of hands-on website and application work. Open the previews to see the interfaces in motion." />
          <article className="featured-project">
            <div className="featured-visual">
              <div className="fashion-window">
                <div className="fashion-top"><span>Q / EDITION 01</span><span>COLLECTION · OBJECTS · FORM</span></div>
                <div className="fashion-title">A quieter kind<br /><i>of statement.</i></div>
                <div className="fashion-objects"><div className="fashion-object object-a" /><div className="fashion-object object-b" /><div className="fashion-object object-c" /></div>
                <div className="fashion-bottom"><span>QELVORA</span><span>PREMIUM FASHION / DIGITAL COMMERCE</span></div>
              </div>
              <span className="visual-note">PROJECT ID / QV—001</span>
            </div>
            <div className="featured-copy">
              <div className="project-status"><span className="status-dot" /> CORE IMPLEMENTATION COMPLETE <span className="status-divider" /> DEPLOYMENT NOT PUBLISHED</div>
              <p className="project-type">FLAGSHIP FULL-STACK BUILD</p>
              <h3>QELVORA<span>®</span></h3>
              <p className="featured-tagline">Premium fashion commerce, engineered end-to-end.</p>
              <p className="featured-description">A multi-role e-commerce application bringing together a React storefront and a Django REST backend, with PostgreSQL supporting the core data model and workflows.</p>
              <div className="featured-points">
                {["Customer, Vendor & Admin experiences", "JWT authentication & Google sign-in", "Product, category & vendor management", "Cart, wishlist & order workflows", "Admin dashboard and server-side pagination"].map(x => <div key={x}><span>↗</span>{x}</div>)}
              </div>
              <div className="stack-row">{["REACT", "DJANGO REST", "POSTGRESQL", "REDUX TOOLKIT"].map(x => <span key={x}>{x}</span>)}</div>
              <div className="project-links"><a href={featured.frontendRepo} target="_blank" rel="noreferrer">Frontend repository <Arrow diagonal /></a><a href={featured.backendRepo} target="_blank" rel="noreferrer">Backend repository <Arrow diagonal /></a></div>
            </div>
          </article>

          <div className="project-grid-heading"><span>OTHER WEBSITE PROJECTS</span><span>03 SELECTED PREVIEWS</span></div>
          <div className="project-grid">
            {projects.map((project, i) => (
              <article className="project-card" key={project.index}>
                <button className="project-open" onClick={() => setActiveProject(project)} aria-label={`Open ${project.title} preview`}>
                  <div className={`project-art project-art-${i + 1}`}>
                    <span className="project-art-index">0{Number(project.index) + 1}</span>
                    <span className="project-art-title">{project.title}</span>
                    <span className="project-art-open">VIEW PREVIEW <Arrow diagonal /></span>
                    <div className="project-art-shape" />
                  </div>
                  <div className="project-card-meta"><div><h3>{project.title}</h3><p>WEBSITE PROJECT</p></div><span className="round-arrow"><Arrow diagonal /></span></div>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-showcase section-pad" id="skills">
          <SectionHeading number="03" eyebrow="TECHNICAL TOOLKIT" title={<>Tools I use to<br /><em>turn ideas into systems.</em></>} note="A growing toolkit shaped by practical projects, experimentation and continuous learning." />
          <div className="skills-showcase-grid">
            {Object.entries(skills).map(([group, items], index) => <article className="skill-panel" key={group}>
              <div className="skill-panel-top"><span>0{index + 1}</span><span>{group.toUpperCase()}</span></div>
              <div className="skill-chips">{items.map((item, i) => <span className="skill-chip" style={{"--chip-delay": `${i * 35}ms`}} key={item}>{item}<i>↗</i></span>)}</div>
            </article>)}
          </div>
        </section>

        <section className="approach-section section-pad" id="approach">
          <SectionHeading number="03" eyebrow="HOW I WORK" title={<>Thoughtful at every<br /><em>stage of the process.</em></>} note="Good outcomes come from clear decisions, steady iteration and attention to the details." />
          <div className="process-list">
            {process.steps.map((step, i) => (
              <article className="process-row" key={step.n}>
                <span className="process-number">{step.n}</span>
                <h3>{["Understand the problem", "Shape the system", "Build with intent", "Integrate & validate", "Refine the experience"][i] || step.title}</h3>
                <p>{step.body}</p>
                <span className="process-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="journey-section section-pad" id="journey">
          <SectionHeading number="04" eyebrow="LEARNING & GROWTH" title={<>Grounded in learning.<br /><em>Driven by building.</em></>} note="A practical learning path supported by hands-on project work." />
          <div className="journey-grid">
            {education.entries.map((entry, i) => (
              <article className="journey-card glass-card" key={entry.title}>
                <span className="journey-index">0{i + 1} / EDUCATION</span>
                <h3>{entry.title}</h3>
                <p>{entry.detail}</p>
                <span className="journey-meta">{entry.meta}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="extra-profile section-pad" id="more-about">
          <div className="extra-profile-head"><div className="section-kicker"><span>06</span><i /> BEYOND THE CODE</div><h2>Curiosity is part of<br/><em>the craft.</em></h2><p>Creative thinking, a love of learning and an interest in different perspectives keep me exploring new ways to build.</p></div>
          <div className="extra-profile-grid">
            <article className="extra-card"><span className="extra-label">LANGUAGES</span><h3>Communication<br/>across cultures.</h3><div className="language-list">{["English","Malayalam","Hindi","Spanish","French","Arabic"].map((language, i)=><span key={language}><b>0{i+1}</b>{language}</span>)}</div></article>
            <article className="extra-card"><span className="extra-label">ACHIEVEMENTS & LEARNING</span><h3>Built through<br/>hands-on practice.</h3><ul><li>Completed the ZIAS Full Stack Development Bootcamp</li><li>Developed QELVORA, a React and Django e-commerce application</li><li>Practised authentication, API integration and database workflows</li><li>Built personal and academic projects through independent learning</li></ul></article>
            <article className="extra-card availability-card"><span className="extra-label">OPEN TO OPPORTUNITIES</span><div className="availability-orb"><span/></div><h3>Ready to learn.<br/><em>Ready to contribute.</em></h3><p>Interested in future internship and entry-level opportunities in Full-Stack Development, Frontend Development and Web Application Development.</p><a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`} target="_blank" rel="noreferrer">LET’S CONNECT <Arrow diagonal/></a></article>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-orbit" aria-hidden="true"><span /><span /><span /></div>
          <div className="contact-layout">
            <div className="contact-inner">
              <div className="section-kicker"><span>07</span><i /> GET IN TOUCH</div>
              <p className="contact-pretitle">HAVE A PROJECT OR AN IDEA?</p>
              <h2>Let’s make<br /><em>something meaningful.</em></h2>
              <p className="contact-description">For conversations about development, collaboration or creative ideas, feel free to reach out. I would love to connect, learn and explore meaningful opportunities.</p>
              <div className="contact-invitation"><span>ONE GOOD CONVERSATION CAN START ANYTHING.</span><span>Use the form to share a little about your idea.</span></div>
            </div>
            <aside className="contact-details-card">
              <span className="extra-label">CONTACT DETAILS</span>
              <h3>Let’s start<br/><em>a conversation.</em></h3>
              <a href={`mailto:${profile.email}`}><small>EMAIL</small>{profile.email}<Arrow diagonal/></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><small>GITHUB</small>Explore my repositories<Arrow diagonal/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><small>LINKEDIN</small>Connect professionally<Arrow diagonal/></a>
              <div className="contact-location"><small>BASED IN</small>{profile.location}</div>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <label htmlFor="contact-name">YOUR NAME</label>
                <input id="contact-name" name="name" type="text" placeholder="Enter your name" autoComplete="name" required minLength={2} />
                <label htmlFor="contact-email-input">EMAIL ADDRESS</label>
                <input id="contact-email-input" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
                <label htmlFor="contact-message">YOUR MESSAGE</label>
                <textarea id="contact-message" name="message" rows="4" placeholder="Tell me a little about your idea..." required minLength={10} />
                <button className="contact-message-link" type="submit">SEND MESSAGE <Arrow diagonal/></button>
                <p className="contact-form-note">Your email app will open with the message ready to send. You can review it before sending.</p>
              </form>
            </aside>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="monogram" href="#top">N<span>.</span>N</a>
        <span>DESIGNED WITH INTENTION · BUILT WITH REACT</span>
        <span>© {new Date().getFullYear()} · ALL RIGHTS RESERVED</span>
      </footer>

      {activeProject && (
        <div className="video-lightbox" role="dialog" aria-modal="true" aria-label={`${activeProject.title} video preview`} onClick={() => setActiveProject(null)}>
          <div className="video-dialog" onClick={e => e.stopPropagation()}>
            <div className="video-dialog-head"><div><span>PROJECT PREVIEW</span><h2>{activeProject.title}</h2></div><button onClick={() => setActiveProject(null)} aria-label="Close preview">CLOSE ×</button></div>
            <ProjectVideo project={activeProject} />
          </div>
        </div>
      )}
    </div>
  );
}
