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
            The Ledger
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
        <p className="muted" style={{ marginTop: "1.2rem", maxWidth: 440 }}>Click to copy. I love to connect with people

        </p>

        <div className="footer-row">
          <span>© {new Date().getFullYear()} {C.meta.name}</span>
          <div className="footnav">
            <a href={C.meta.links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={C.meta.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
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

  const hasLiveLink = p.link && p.link !== "" && p.link !== "#";
  const hasGitLink = p.gitLink && p.gitLink !== "";

  return (
    <div ref={rowRef} className="project-row reveal" onClick={handleClick} style={{ cursor: "pointer" }}>
      <h3 className="title">
        {p.name}
        {!isNavigate && <span className="project-chevron">▾</span>}
      </h3>
      <span className="year">{p.year}</span>
      {!compact && <p className="desc">{p.description}</p>}
      <div className="footer">
        <div className="tags">
          {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
        {p.status === "in-progress" &&
          <span className="progress-pill"><span className="dot" /> In progress</span>}
        {p.status === "archived" &&
          <span className="progress-pill" style={{ color: "var(--text-faint)" }}>
            <span className="dot" style={{ background: "var(--text-faint)" }} /> Archived
          </span>}
      </div>
      {!isNavigate && (
        <div className="project-detail">
          <div className="project-detail-inner">
            {p.bullets && p.bullets.length > 0 && (
              <ul className="project-bullets">
                {p.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
              </ul>
            )}
            {p.learnings && <p className="project-learning">"{p.learnings}"</p>}
            {(hasLiveLink || hasGitLink) && (
              <div className="project-detail-links">
                {hasGitLink && (
                  <a href={p.gitLink} target="_blank" rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}>GitHub →</a>
                )}
                {hasLiveLink && (
                  <a href={p.link} target="_blank" rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}>Live →</a>
                )}
              </div>
            )}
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
            {x.tags && x.tags.length > 0 &&
              <div className="extras">
                {x.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
            }
          </div>
        ) : (
          x.tags && x.tags.length > 0 &&
          <div className="extras">
            {x.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
        )}
      </div>
    </div>
  );
}

/* expose */
Object.assign(window, {
  useReveal, useRoute, parseHash, navTo,
  TopNav, Foot, Eyebrow,
  ProjectRow, CertRow, ExpRow,
  C
});