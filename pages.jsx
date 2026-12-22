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
            <p className="intro">{C.meta.intro}</p>
            <div className="row-bottom">
              <span className="status">
                <span className="pulse" />
                {C.meta.status}
              </span>
              <div className="sociallinks">
                <a href={C.meta.links.resume} target="_blank" rel="noreferrer">Resume</a>
                <a href={C.meta.links.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={C.meta.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={C.meta.links.devto} target="_blank" rel="noreferrer">dev.to</a>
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
  const topCerts = C.certifications.slice(0, 4);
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
            <dt>Studied</dt><dd>{C.meta.degree}</dd>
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
          <Eyebrow>06 · Off-screen</Eyebrow>
          <h2 className="section-heading">
            Books, chess, <em>and writing it down.</em>
          </h2>
          <div className="threads reveal">
            {[["Reading", C.hobbies.reading], ["Chess", C.hobbies.chess], ["Writing", C.hobbies.writing]].map(([name, blurb]) => (
              <a className="thread-card" href="#/hobbies" key={name}>
                <h3>{name}</h3>
                <p>{blurb}</p>
              </a>
            ))}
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
          <p style={{ maxWidth: "none" }}>A short, honest log of where I've spent my time and what I picked up along the way.</p>
          <p className="sociallinks"><a href={C.meta.links.resume} target="_blank" rel="noreferrer">Full resume (PDF)</a></p>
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

/* ---------- Live data from Hardcover and Lichess ---------- */
function useNow() {
  const [now, setNow] = useStateP(null);
  useEffectP(() => {
    let live = true;
    fetch("data/now.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => live && setNow(d))
      .catch(() => {});
    return () => { live = false; };
  }, []);
  return now;
}

// "2026-06-02" -> "2 June", or "2 June 2025" once it's a different year.
function pretty(iso) {
  const d = new Date(iso + "T00:00:00");
  const month = d.toLocaleString("en-GB", { month: "long" });
  const year = d.getFullYear() === new Date().getFullYear() ? "" : ` ${d.getFullYear()}`;
  return `${d.getDate()} ${month}${year}`;
}

function monthsSince(iso) {
  const d = new Date(iso + "T00:00:00");
  return (new Date().getFullYear() - d.getFullYear()) * 12
    + (new Date().getMonth() - d.getMonth());
}

// A quiet month is a fact, not a gap to apologise for: say when it last
// happened rather than printing a zero.
function Lede({ count, unit, last, quiet }) {
  if (count > 0) {
    return <p className="lede"><strong>{count}</strong> {unit} this month.</p>;
  }
  if (!last) return <p className="lede muted">{quiet}</p>;
  const gap = monthsSince(last);
  return (
    <p className="lede muted">
      {quiet} Last was {pretty(last)}
      {gap >= 1 && <span className="lede-gap"> — {gap === 1 ? "a month" : `${gap} months`} ago</span>}.
    </p>
  );
}

function Shelf({ books }) {
  return (
    <ul className="shelf">
      {books.map((b) => (
        <li key={b.url}>
          <a href={b.url} target="_blank" rel="noreferrer" title={`${b.title} — ${b.author}`}>
            {b.cover
              ? <img src={b.cover} alt={b.title} loading="lazy" />
              : <span className="shelf-blank">{b.title.slice(0, 1)}</span>}
          </a>
          <div className="shelf-meta">
            <a href={b.url} target="_blank" rel="noreferrer">{b.title}</a>
            <span className="muted">{b.author}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* One scrolling row. Arrows show on hover, only on a side with more books;
   touch screens swipe instead. */
function ScrollShelf({ books }) {
  const wrap = useRefP(null);
  const [more, setMore] = useStateP({ left: false, right: false });
  const row = () => wrap.current.querySelector(".shelf");
  const measure = () => {
    const r = row();
    const left = r.scrollLeft > 2;
    const right = r.scrollLeft + r.clientWidth < r.scrollWidth - 2;
    setMore((m) => (m.left === left && m.right === right ? m : { left, right }));
  };
  const step = (dir) => {
    const [a, b] = row().children;
    row().scrollBy({ left: dir * (b.offsetLeft - a.offsetLeft) });
  };
  return (
    <div className="shelf-scroll" ref={wrap}
      onMouseEnter={measure} onFocus={measure} onScrollCapture={measure}>
      <Shelf books={books} />
      <button className="shelf-arrow left" aria-label="Previous book" disabled={!more.left} onClick={() => step(-1)}>‹</button>
      <button className="shelf-arrow right" aria-label="Next book" disabled={!more.right} onClick={() => step(1)}>›</button>
    </div>
  );
}

/* Formspree emails me whatever gets typed. _gotcha is its spam trap: people
   never see it, bots fill it in. */
function SuggestBook() {
  const [state, setState] = useStateP("idle"); // idle | sending | sent | failed
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const r = await fetch(form.action, {
        method: "POST", body: new FormData(form), headers: { Accept: "application/json" }
      });
      if (!r.ok) throw new Error(r.status);
      setState("sent");
    } catch {
      setState("failed");
    }
  };
  return (
    <form className="suggest" action={C.meta.suggestForm} method="POST" onSubmit={submit}>
      {state !== "sent" && <>
        <label htmlFor="suggest-book">Suggest me a book</label>
        <div className="suggest-row">
          <input id="suggest-book" name="book" type="text" required maxLength={200} pattern=".*\S.*"
            title="Type a book title" placeholder="Title, and why if you like" autoComplete="off"
            onInput={() => state !== "sending" && setState("idle")} />
          <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send →"}</button>
        </div>
        <input type="hidden" name="_subject" value="A book for you" />
        <input className="suggest-trap" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      </>}
      <p className="suggest-note muted" role="status">
        {state === "sent" && "Thanks, I'll look it up."}
        {state === "failed" && "That didn't send. Try again in a minute?"}
      </p>
    </form>
  );
}

function ReadingSection({ reading = [] }) {
  const [open, setOpen] = useStateP(false);
  const current = reading.filter((b) => b.state === "reading");
  const done = reading.filter((b) => b.finished);
  return (
    <section className="section thread">
      <Eyebrow>Reading</Eyebrow>
      <h2 className="section-heading">On the shelf<em>.</em></h2>
      <p className="thread-blurb">{C.hobbies.reading}</p>
      {current.length > 0 && <Shelf books={current} />}
      {done.length > 0 && current.length === 0 && (
        <p className="lede muted">Between books at the moment.</p>
      )}
      {done.length > 0 && (
        <div className={"shelf-done" + (open ? " open" : "")}>
          <button className="lede" aria-expanded={open} onClick={() => setOpen(!open)}>
            <strong>{done.length}</strong> {done.length === 1 ? "book" : "books"} finished in {done[0].finished.slice(0, 4)}
            <span className="project-chevron">▾</span>
          </button>
          <div className="project-detail">
            <div className="shelf-done-inner"><ScrollShelf books={done} /></div>
          </div>
        </div>
      )}
      <SuggestBook />
    </section>
  );
}

function ChessSection({ chess }) {
  return (
    <section className="section thread">
      <Eyebrow>Chess</Eyebrow>
      <h2 className="section-heading">Over the board<em>.</em></h2>
      <p className="thread-blurb">{C.hobbies.chess}</p>
      {chess && <ChessStats chess={chess} />}
    </section>
  );
}

function ChessStats({ chess }) {
  return (
    <>
      <Lede
        count={chess.playedThisMonth}
        unit="games"
        last={chess.lastPlayed}
        quiet="No games this month."
      />
      <dl className="ratings">
        <div><dt>Blitz</dt><dd>{chess.blitz}</dd></div>
        <div><dt>Rapid</dt><dd>{chess.rapid}</dd></div>
        <div><dt>Games played</dt><dd>{chess.games.toLocaleString()}</dd></div>
        <div><dt>Hours lost to it</dt><dd>{chess.hours.toLocaleString()}</dd></div>
      </dl>
      <a className="cta" href={chess.url} target="_blank" rel="noreferrer">
        Challenge me →
      </a>
    </>
  );
}

/* Posts come straight from dev.to; if that fails the profile link still shows. */
function WritingSection() {
  const [posts, setPosts] = useStateP([]);
  useEffectP(() => {
    let live = true;
    fetch("https://dev.to/api/articles?username=antaresscorpiii&per_page=5")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => live && setPosts(d))
      .catch(() => {});
    return () => { live = false; };
  }, []);
  return (
    <section className="section thread">
      <Eyebrow>Writing</Eyebrow>
      <h2 className="section-heading">On dev.to<em>.</em></h2>
      <p className="thread-blurb">{C.hobbies.writing}</p>
      <Resources items={posts.map((p) => ({
        kind: "read", name: p.title, url: p.url,
        note: `${pretty(p.published_at.slice(0, 10))}, ${p.reading_time_minutes} min`
      }))} />
      <a className="cta" href={C.meta.links.devto} target="_blank" rel="noreferrer">
        All posts on dev.to →
      </a>
    </section>
  );
}

/* ---------- Hobbies page ---------- */
function HobbiesPage() {
  const now = useNow();

  return (
    <div className="page">
      <div className="container">
        <a className="back-link" href="#/">← Back to home</a>
        <header className="page-intro reveal">
          <Eyebrow>Off-screen</Eyebrow>
          <h1>What I do <em>when I'm not building.</em></h1>
        </header>

        <ReadingSection reading={now?.reading} />
        <ChessSection chess={now?.chess} />
        <WritingSection />
        {now && (
          <p className="now-updated mono muted">
            Books and chess synced from Hardcover and Lichess · {pretty(now.updated)}
          </p>
        )}
      </div>
    </div>
  );
}

Object.assign(window, {
  Hero, HomePage, ProjectsPage, ExperiencePage, HobbiesPage
});
