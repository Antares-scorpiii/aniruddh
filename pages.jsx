/* global React */
const { useState: useStateP, useEffect: useEffectP, useRef: useRefP, useMemo: useMemoP } = React;

/* ---------- Hero (used on Home) ---------- */
function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="row">
          <img className="photo" src="image/photo.jpg" alt="Aniruddh Singh" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="meta-line">
              {"\n"}
            </div>
            <h1>
              {C.meta.firstName}{" "}
              <span className="ink">{C.meta.lastName}.</span>
            </h1>
            <p className="tagline">{C.meta.tagline}</p>
            <div className="row-bottom">
              <span className="status">
                <span className="pulse" />
                {C.meta.status}
              </span>
              <div className="sociallinks">
                <a href={C.meta.links.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={C.meta.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={C.meta.links.email}>Email</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Home page ---------- */
function HomePage() {
  const topProjects = C.projects.slice(0, 3);
  const topCerts = C.certifications.slice(0, 3);
  const topFuture = C.futureProjects.slice(0, 2);
  const topExp = C.experience.slice(0, 2);

  return (
    <div className="page">
      <Hero />

      {/* About */}
      <section className="section">
        <div className="container reading">
          <Eyebrow>01 · About</Eyebrow>
          <h2 className="section-heading">
            A short note <em>on who's writing.</em>
          </h2>
          <div className="about-prose reveal">
            {C.about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <dl className="about-detail reveal">
            <dt>Based in</dt><dd>{C.meta.location}</dd>
            <dt>Studying</dt><dd>{C.meta.degree}</dd>
            <dt>Interested in</dt><dd>{C.meta.interests}</dd>
            <dt>Available for</dt><dd>{C.meta.availableFor}</dd>
          </dl>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>02 · Projects</Eyebrow>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Things I've shipped, <em>or tried to.</em>
              </h2>
            </div>
            <span className="index">{String(C.projects.length).padStart(2, "0")} entries</span>
          </div>
          <div className="project-list">
            {topProjects.map((p, i) => (
              <ProjectRow key={i} p={p} onNavigate={() => {
                window.__ledgerExpand = i;
                window.location.hash = "#/projects";
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>03 · Experience</Eyebrow>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Where I've <em>spent my hours.</em>
              </h2>
            </div>
            <span className="index">{String(C.experience.length).padStart(2, "0")} roles</span>
          </div>
          <div className="exp-list">
            {topExp.map((x, i) => (
              <ExpRow key={i} x={x} onNavigate={() => {
                window.__ledgerExpand = i;
                window.location.hash = "#/experience";
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* Future */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>04 · What's Next</Eyebrow>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                A few things <em>still on the bench.</em>
              </h2>
            </div>
            <span className="index">{String(C.futureProjects.length).padStart(2, "0")} on deck</span>
          </div>
          <div className="exp-list">
            {topFuture.map((f, i) => (
              <div
                className="exp-row reveal"
                key={i}
                style={{ cursor: "pointer" }}
                onClick={() => {
                  window.__ledgerExpand = i;
                  window.location.hash = "#/future";
                }}
              >
                <div className="when">{f.when}</div>
                <div>
                  <h3 className="who">
                    {f.name}
                    <span className="role">— {f.tag}</span>
                  </h3>
                  <p>{f.blurb}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>05 · Validations</Eyebrow>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Paper <em>I've earned.</em>
              </h2>
            </div>
            <span className="index">{String(C.certifications.length).padStart(2, "0")} certs</span>
          </div>
          <div className="cert-list">
            {topCerts.map((c, i) => <CertRow key={i} c={c} />)}
          </div>
        </div>
      </section>

      {/* Hobbies teaser */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>06 · Off-screen</Eyebrow>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                {C.hobby.main.name}.
              </h2>
            </div>
            <span className="index">A small obsession</span>
          </div>
          <div className="hobby-hero reveal">
            <div className="card">
              <span className="mono muted">This year</span>
              <p className="stat">{C.hobby.main.stat}</p>
              <p className="muted" style={{ marginTop: "0.4rem" }}>{C.hobby.main.statLabel}</p>
            </div>
            <div className="card">
              <span className="mono muted">Why</span>
              <h3>{C.hobby.main.name}</h3>
              <p>{C.hobby.main.blurb}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- Projects page ---------- */
function ProjectsPage() {
  const [openIdx, setOpenIdx] = useStateP(() => {
    const idx = window.__ledgerExpand ?? null;
    window.__ledgerExpand = null;
    return idx;
  });

  return (
    <div className="page">
      <div className="container">
        <a className="back-link" href="#/">← Back to home</a>
        <header className="page-intro reveal">
          <Eyebrow>Projects · Archive</Eyebrow>
          <h1>Everything I've <em>built so far.</em></h1>
          <p>The complete list — shipped, in progress, and quietly archived. Newer first.</p>
        </header>
        <div className="project-list">
          {C.projects.map((p, i) => (
            <ProjectRow
              key={i}
              p={p}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Experience page ---------- */
function ExperiencePage() {
  const [openIdx, setOpenIdx] = useStateP(() => {
    const idx = window.__ledgerExpand ?? null;
    window.__ledgerExpand = null;
    return idx;
  });

  return (
    <div className="page">
      <div className="container">
        <a className="back-link" href="#/">← Back to home</a>
        <header className="page-intro reveal">
          <Eyebrow>Experience · Where I've worked</Eyebrow>
          <h1>The work, <em>and the people behind it.</em></h1>
          <p>A short, honest log of where I've spent my time and what I picked up along the way.</p>
        </header>
        <div className="exp-list">
          {C.experience.map((x, i) => (
            <ExpRow
              key={i}
              x={x}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Hobbies page ---------- */
function HobbiesPage() {
  const h = C.hobby;
  return (
    <div className="page">
      <div className="container">
        <a className="back-link" href="#/">← Back to home</a>
        <header className="page-intro reveal">
          <Eyebrow>Off-screen · Hobby</Eyebrow>
          <h1>{h.main.name}<em>.</em></h1>
          <p>{h.main.blurb}</p>
        </header>

        <div className="hobby-hero reveal">
          <div className="card">
            <span className="mono muted">This year</span>
            <p className="stat">{h.main.stat}</p>
            <p className="muted" style={{ marginTop: "0.4rem" }}>{h.main.statLabel}</p>
          </div>
          <div className="card">
            <span className="mono muted">The shape of it</span>
            <h3>A weekly rhythm</h3>
            <p>Three easy runs in the week, one long on Sunday, one workout if I'm feeling brave. Slow build, no heroics.</p>
          </div>
        </div>

        <section className="section" style={{ borderTop: "none" }}>
          <Eyebrow>Within it</Eyebrow>
          <h2 className="section-heading">A few smaller threads.</h2>
          <div className="subhobbies reveal">
            {h.sub.map((s, i) => (
              <div className="subhobby" key={i}>
                <span className="num">0{i + 1}</span>
                <h4>{s.name}</h4>
                <p>{s.blurb}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

Object.assign(window, {
  Hero, HomePage, ProjectsPage, ExperiencePage, HobbiesPage
});
