import Image from "next/image";
import { PlasmaGlobe, Wire, FooterArcs, Icon } from "@/components/Electric";
import { profile, stats, experience, projects, skills, interests, extras, languages } from "@/data/content";

export default function Home() {
  return (
    <div className="page">
      <div className="wrap">
        <nav className="nav mono" aria-label="Main">
          <span className="nav-brand">
            <span className="live-dot" aria-hidden="true" />
            S.I. · Live · 50 Hz
          </span>
          <div className="nav-links">
            <a href="#circuit">Circuit</a>
            <a href="#projects">Projects</a>
            <a href="#components">Components</a>
            <a href="#field">Field notes</a>
            <a href="#contact" className="accent">Make contact ⚡</a>
          </div>
        </nav>

        <header className="hero">
          <div className="hero-copy">
            <p className="eyebrow mono">{"// "}{profile.role} · {profile.location}</p>
            <h1 className="serif">
              {profile.firstName}
              <br />
              <em className="neon">{profile.lastName}</em>
            </h1>
            <p className="lede">{profile.intro}</p>
            <div className="actions">
              <a href="#contact" className="btn btn-primary">Close the circuit</a>
              <a href={profile.cv} download={profile.cvFileName} className="btn btn-ghost">
                Download CV
              </a>
            </div>
          </div>
          <PlasmaGlobe />
        </header>

        <section className="stats" aria-label="Impact">
          {stats.map((s, i) => (
            <div key={s.label} className="card stat">
              <div className="stat-head mono">
                <span>{s.label}</span>
                <span>{s.tag}</span>
              </div>
              <div className="stat-value serif">{s.value}</div>
              <div className="meter">
                <div className="bar" style={{ width: `${s.fill}%`, animationDelay: `${i * 0.2}s` }} />
              </div>
            </div>
          ))}
        </section>

        <section id="circuit" className="section">
          <p className="label mono">01 // The circuit</p>
          <h2 className="serif">Where the current has flowed</h2>
          <div className="circuit">
            <Wire />
            <div className="jobs">
              {experience.map((job) => (
                <article key={job.company} className="card job">
                  <div className="job-meta mono">
                    <span className={job.live ? "now" : undefined}>{job.live ? `● Live · ${job.period}` : job.period}</span>
                    <span>{job.company}</span>
                  </div>
                  <h3>{job.title}</h3>
                  <p>{job.description}</p>
                  <p className="tech mono">{job.tech}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <p className="label mono">02 // Side projects</p>
          <h2 className="serif">Built after hours</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name} className="card project">
                <div className="shot">
                  <div className="shot-bar" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <Image src={p.image} alt={p.alt} width={1600} height={1000} sizes="(max-width: 900px) 100vw, 580px" />
                </div>
                <div className="project-body">
                  <div className="project-tag mono">⚡ {p.tag}</div>
                  <h3 className="serif">{p.name}</h3>
                  <p>{p.description}</p>
                  <p className="tech mono">{p.tech}</p>
                  <p className="note">{p.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="components" className="section">
          <p className="label mono">03 // Components</p>
          <h2 className="serif">What I wire together</h2>
          <div className="grid-4">
            {skills.map((s) => (
              <div key={s.title} className="card plain skill">
                <h3 className="mono">⏚ {s.title}</h3>
                <p>{s.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="field" className="section">
          <p className="label mono">04 // Field notes</p>
          <h2 className="serif">What charges me up</h2>
          <div className="grid-4">
            {interests.map((it, i) => (
              <div key={it.title} className="card interest">
                <Icon name={it.icon} color={i % 2 ? "var(--spark)" : "var(--plasma)"} />
                <h3 className="serif">{it.title}</h3>
                <p>{it.text}</p>
              </div>
            ))}
          </div>
          <p className="extras mono">{extras}</p>
        </section>

        <footer id="contact" className="footer">
          <FooterArcs />
          <h2 className="serif">
            Let&apos;s make
            <br />
            <em className="neon">contact.</em>
          </h2>
          <div className="contacts mono">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={profile.cv} download={profile.cvFileName}>CV ↓</a>
          </div>
          <p className="langs">{languages}</p>
        </footer>
      </div>
    </div>
  );
}
