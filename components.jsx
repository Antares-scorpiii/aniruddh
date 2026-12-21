/* global React, ReactDOM */
const { useState, useEffect, useRef, useMemo } = React;

const C = window.LEDGER_CONTENT;

/* ---------- Reveal on scroll ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  });
}

/* ---------- Hash routing ---------- */
function useRoute() {
  const [route, setRoute] = useState(() => parseHash());
  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}
function parseHash() {
  const h = (window.location.hash || "#/").replace(/^#/, "");
  return h.startsWith("/") ? h : "/" + h;
}
function navTo(path) {
  window.location.hash = path;
}

/* ---------- Top nav ---------- */
function TopNav({ route }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("ledger-theme");
    if (saved) return saved === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("ledger-theme", dark ? "dark" : "light");
  }, [dark]);

  const links = [
    ["/", "Home"],
    ["/projects", "Projects"],
    ["/future", "Future"],
    ["/experience", "Experience"],
    ["/hobbies", "Hobbies"]];

  // Animated active marker
  const navRef = useRef(null);
  const linkRefs = useRef([]);
  const markerFirstRef = useRef(true);
  const [marker, setMarker] = useState({ left: 0, width: 0, ready: false, snap: true });

  const measureMarker = React.useCallback(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    // Don't try to measure when nav is hidden (mobile collapsed) — display:none gives 0 widths.
    if (navEl.offsetParent === null && getComputedStyle(navEl).display === "none") {
      setMarker((m) => ({ ...m, ready: false }));
      markerFirstRef.current = false;
      return;
    }
    const idx = links.findIndex(([p]) =>
      p === "/" ? route === "/" : route === p || route.startsWith(p + "/")
    );
    const el = linkRefs.current[idx];
    if (!el) {
      setMarker((m) => ({ ...m, ready: false }));
      markerFirstRef.current = false;
      return;
    }
    const navRect = navEl.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const snap = markerFirstRef.current;
    markerFirstRef.current = false;
    setMarker({ left: r.left - navRect.left, width: r.width, ready: true, snap });
  }, [route]);

  useEffect(() => {
    // Slight delay so fonts/layout settle before first measure
    const t = setTimeout(measureMarker, 30);
    window.addEventListener("resize", measureMarker);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measureMarker);
    };
  }, [measureMarker]);

  return (
    <header className="topnav">
      <div className="topnav-inner">
        <div className="left">
          <a className="brand" href="#/" onClick={() => setOpen(false)}>
            <span className="dot" />
            Antares
          </a>
        </div>
        <nav ref={navRef} className={open ? "open" : ""}>
          {links.map(([p, l], idx) => {
            const active =
              p === "/" ?
                route === "/" :
                route === p || route.startsWith(p + "/");
            return (
              <a
                key={p}
                ref={(el) => linkRefs.current[idx] = el}
                href={"#" + p}
                className={active ? "active" : ""}
                onClick={() => setOpen(false)}>
                {l}
              </a>);
          })}
          <span
            className={"nav-marker" + (marker.ready ? " ready" : "")}
            style={{
              transform: `translateX(${marker.left}px)`,
              width: marker.width + "px",
              ...(marker.snap ? { transition: "none" } : {})
            }}
            aria-hidden="true" />

        </nav>
        <div className="right">
          <button
            className="theme-btn"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Light mode" : "Dark mode"}
            onClick={() => setDark((d) => !d)}>

            {dark ?
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="10" cy="10" r="3.5" />
                <path d="M10 1.5v2M10 16.5v2M3.5 10h-2M18.5 10h-2M5 5l-1.4-1.4M16.4 16.4L15 15M5 15l-1.4 1.4M16.4 3.6L15 5" />
              </svg> :

              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 11.5A6.5 6.5 0 0 1 8.5 4a6.5 6.5 0 1 0 7.5 7.5z" />
              </svg>
            }
          </button>
          <button
            className="menu-btn"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}>

            <span />
          </button>
        </div>
      </div>
    </header>);

}

/* ---------- Footer ---------- */
function Foot() {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(C.meta.email);
    } catch { }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <footer className="foot">
      <div className="container">
        <div className="eyebrow">Get in touch</div>
        <div>
          <span className="email-cta" onClick={onCopy} role="button" style={{ fontSize: "22px" }}>
            {C.meta.email}
            <span className={"copied" + (copied ? " show" : "")}>Copied.</span>
          </span>
        </div>
        <p className="muted" style={{ marginTop: "1.2rem", maxWidth: 440 }}>Click to copy. I love to connect with people</p>
        <p className="why-name">{C.meta.whyAntares}</p>

        <div className="footer-row">
          <span>© {new Date().getFullYear()} {C.meta.name}</span>
          <div className="footnav">
            <a href={C.meta.links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={C.meta.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={C.meta.links.devto} target="_blank" rel="noreferrer">dev.to</a>
            <a href="#/projects">Projects</a>
            <a href="#/future">Future</a>
            <a href="#/experience">Experience</a>
            <a href="#/hobbies">Hobbies</a>
          </div>
        </div>
      </div>
    </footer>);

}

/* ---------- Reusable bits ---------- */
function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>;
}

/* Line symbols, from the Quiet page design. */
const ICONS = {
  text: <path d="M4 6h16M4 12h16M4 18h10" />,
  result: <><path d="M2.5 12h19M2.5 8.5v7M21.5 8.5v7" /><circle className="f" cx="12" cy="12" r="4" /></>,
  learned: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.900V15h7v-1.100A6 6 0 0 0 12 3z" />,
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  data: <><ellipse cx="12" cy="5.5" rx="8" ry="2.8" /><path d="M4 5.5v13c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8v-13M4 12c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8" /></>,
  read: <path d="M12 6.5C9.5 4.7 6.5 4.3 3 4.5v14c3.5-.2 6.5.2 9 2 2.5-1.800 5.500-2.200 9-2v-14c-3.500-.2-6.500.2-9 2zM12 6.500v14" />,
  play: <path d="M7 4.500v15l12-7.500z" />
};
function Icon({ kind }) {
  return <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">{ICONS[kind]}</svg>;
}

/* A labelled part of an open project; its symbol hangs left of the text. */
function Block({ kind, label, children }) {
  return (
    <div className="blk">
      <Icon kind={kind} />
      <p className="lab">{label}</p>
      {children}
    </div>
  );
}

/* Link, what it is, and why to open it. */
function Resources({ items }) {
  return (
    <ul className="res">
      {items.map((r) => (
        <li key={r.url}>
          <Icon kind={r.kind} />
          <a href={r.url} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{r.name}</a>
          <span className="res-note">{r.note}</span>
          {r.why && <span className="res-why">{r.why}</span>}
        </li>
      ))}
    </ul>
  );
}

/* "a ==marked== line" -> the one phrase worth remembering gets the marker. */
function marked(text) {
  return text.split("==").map((t, i) => (i % 2 ? <mark key={i}>{t}</mark> : t));
}

function ProjectRow({ p, compact, open: controlledOpen, onToggle, onNavigate }) {
  const isNavigate = !!onNavigate;
  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(false);
  const open = isControlled ? controlledOpen : internalOpen;
  const rowRef = useRef(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    if (!isNavigate && open) el.classList.add("open");
    else el.classList.remove("open");
  }, [open, isNavigate]);

  const handleClick = isNavigate
    ? onNavigate
    : isControlled
      ? onToggle
      : () => setInternalOpen((o) => !o);

  return (
    <div ref={rowRef} className="project-row reveal" onClick={handleClick} style={{ cursor: "pointer" }}>
      <h3 className="title">
        {p.name}
        {!isNavigate && <span className="project-chevron">▾</span>}
      </h3>
      <span className="year">{p.year}</span>
      {!compact && <p className="desc">{marked(p.description)}</p>}
      <p className="tech">{p.tags.join(", ")}</p>
      {!isNavigate && (
        <div className="project-detail">
          <div className="project-detail-inner">
            <Block kind="text" label="How it works">
              <ul className="project-bullets">
                {p.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
              </ul>
            </Block>
            {p.results && (
              <Block kind="result" label="Result">
                <ul className="project-bullets">
                  {p.results.map((b, bi) => <li key={bi}>{b}</li>)}
                </ul>
              </Block>
            )}
            <Block kind="learned" label="Learned"><p>{p.learnings}</p></Block>
            {p.links && <Resources items={p.links} />}
          </div>
        </div>
      )}
    </div>
  );
}

function CertRow({ c }) {
  const [open, setOpen] = useState(false);
  const rowRef = useRef(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    if (open) el.classList.add("open");
    else el.classList.remove("open");
  }, [open]);

  return (
    <div
      ref={rowRef}
      className="cert-row-expand"
      onClick={() => setOpen((o) => !o)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((o) => !o);
        }
      }}
      aria-expanded={open}
    >
      <div className="cert-row-head">
        <img className="cert-thumb" src={c.image} alt={c.name} />

        <div className="cert-main">
          <div className="cert-name">
            {c.name}
            <span className="cert-chevron">{open ? "▴" : "▾"}</span>
          </div>
          <div className="cert-issuer">{c.issuer}</div>
        </div>

        <div className="cert-date">{c.date}</div>
      </div>

      <div className="cert-expand">
        <div className="cert-expand-inner" onClick={(e) => e.stopPropagation()}>
          <img className="cert-full" src={c.image} alt={c.name} />

          <div className="cert-expand-meta">
            <div className="cert-expand-title">{c.name}</div>
            <div className="cert-expand-sub">
              {c.issuer} · {c.date}
            </div>

            {c.driveLink && (
              <a
                href={c.driveLink}
                target="_blank"
                rel="noreferrer"
                className="cert-open-link"
              >
                Open original
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


function ExpRow({ x, open: controlledOpen, onToggle, onNavigate }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const isNavigate = !!onNavigate;
  const rowRef = useRef(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    if (!isNavigate && open) el.classList.add("open");
    else el.classList.remove("open");
  }, [open, isNavigate]);

  const handleClick = isNavigate
    ? onNavigate
    : isControlled
      ? onToggle
      : () => setInternalOpen((o) => !o);

  return (
    <div
      ref={rowRef}
      className="exp-row reveal"
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      <div className="when">{x.when}</div>
      <div>
        <h3 className="who">
          {x.company}
          <span className="role">— {x.role}</span>
          {!isNavigate && <span className="exp-row-chevron">▾</span>}
        </h3>
        <p>{x.blurb}</p>
        {!isNavigate ? (
          <div className="exp-row-detail">
            {x.tags && <p className="tech">{x.tags.join(", ")}</p>}
          </div>
        ) : (
          x.tags && <p className="tech">{x.tags.join(", ")}</p>
        )}
      </div>
    </div>
  );
}

/* expose */
Object.assign(window, {
  useReveal, useRoute, parseHash, navTo,
  TopNav, Foot, Eyebrow,
  ProjectRow, CertRow, ExpRow, Resources,
  C
});