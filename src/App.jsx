import { useEffect, useRef } from "react";
import { me, projects, skills, journey } from "./data.js";

// Fades each section in as it scrolls into view.
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (e.target.classList.add("in"), io.disconnect()), { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Section({ id, label, title, children }) {
  const ref = useReveal();
  return (
    <section id={id} ref={ref} className="reveal">
      <p className="label">{label}</p>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

// A card with a soft light that follows the mouse.
function Card({ p, n }) {
  const glow = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <article className={`card ${p.wide ? "wide" : ""}`} onMouseMove={glow}>
      <span className="num">{String(n).padStart(2, "0")}</span>
      <p className="label">{p.tag}</p>
      <h3>{p.title}</h3>
      <p className="desc">{p.text}</p>
      <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      <div className="links">
        {p.links.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noreferrer">{l} ↗</a>)}
      </div>
    </article>
  );
}

export default function App() {
  return (
    <>
      <nav className="nav">
        <a href="#top" className="logo">
          <img src="../assets/philips_portfolio.png" />
        </a>
        <div>
          <a href="#work">Work</a><a href="#skills">Skills</a>
          <a href="#journey">Experience</a><a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <p className="label">Full stack web developer, Lagos</p>
        <h1>I build web products <span>people enjoy using.</span></h1>
        <p className="lead">Working with teams in Nigeria and Canada on learning platforms, campaign sites and web apps, from first sprint to launch.</p>
        <div className="cta">
          <a className="btn primary" href="#work">View my work</a>
          <a className="btn" href={me.cv} download>Download CV</a>
        </div>
      </header>

      <main>
        <Section id="work" label="Selected work" title="Projects">
          <div className="grid">{projects.map((p, i) => <Card key={p.title} p={p} n={i + 1} />)}</div>
        </Section>

        <Section id="skills" label="Toolbox" title="Skills">
          {skills.map(([g, list]) => (
            <div className="row" key={g}>
              <h3>{g}</h3>
              <ul className="chips">{list.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </Section>

        <Section id="journey" label="Where I've worked" title="Experience">
          {journey.map(([d, t, p]) => (
            <div className="row" key={t}>
              <time>{d}</time>
              <div><h3>{t}</h3><p className="desc">{p}</p></div>
            </div>
          ))}
        </Section>

        <Section id="contact" label="Get in touch" title="Let's work together.">
          <div className="cta">
            <a className="btn primary" href={`mailto:${me.email}`}>{me.email}</a>
            <a className="btn" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn" href={me.github} target="_blank" rel="noreferrer">Github ↗</a>
          </div>
        </Section>
      </main>
      <footer>© 2026 {me.name}</footer>
    </>
  );
}
