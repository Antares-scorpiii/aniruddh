/* global React */
const { useState: useStateF, useEffect: useEffectF, useRef: useRefF } = React;

function FuturePage() {
  const [openIdx, setOpenIdx] = useStateF(() => {
    const idx = window.__ledgerExpand ?? null;
    window.__ledgerExpand = null;
    return idx;
  });
  const cardsRef = useRefF([]);
  const nodesRef = useRefF([]);

  // Scroll-tied motion: each card grows OUT from the timeline as it
  // enters the viewport, and retreats back into the rail as it leaves.
  // Two-way: --t follows scroll position both directions.
  useEffectF(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const startY = vh * 0.88;
      const endY   = vh * 0.50;
      cardsRef.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cy = r.top + r.height * 0.4;
        let raw;
        if (cy >= endY) {
          raw = (startY - cy) / (startY - endY);
        } else {
          const exitStart = -vh * 0.10;
          const exitEnd   = -vh * 0.45;
          if (cy >= exitStart) raw = 1;
          else raw = (cy - exitEnd) / (exitStart - exitEnd);
        }
        raw = Math.max(0, Math.min(1, raw));
        const t = raw * raw * (3 - 2 * raw);
        el.style.setProperty("--t", t.toFixed(3));
        const node = nodesRef.current[i];
        if (node) {
          if (t > 0.4) node.classList.add("in-view");
          else node.classList.remove("in-view");
        }
      });
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Esc closes; clicking outside any card also closes
  useEffectF(() => {
    if (openIdx === null) return;
    const onKey = (e) => { if (e.key === "Escape") setOpenIdx(null); };
    const onDocClick = (e) => {
      // close if click is not inside any timeline-node
      if (!e.target.closest(".timeline-node")) setOpenIdx(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onDocClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocClick);
    };
  }, [openIdx]);

  return (
    <div className="page">
      <div className="container">
        <a className="back-link" href="#/">← Back to home</a>
        <header className="page-intro reveal">
          <Eyebrow>Future · On the bench</Eyebrow>
          <h1>What I'm <em>working towards.</em></h1>
          <p>A timeline of the projects I want to build, in roughly the order I think I'll get to them. Click any to read more.</p>
        </header>
      </div>

      <div className="container">
        <div className={"timeline" + (openIdx !== null ? " has-open" : "")}>
          {C.futureProjects.map((f, i) => {
            const side = i % 2 === 0 ? "left" : "right";
            const isOpen = openIdx === i;
            return (
              <div
                className={"timeline-node " + side + (isOpen ? " is-open" : "")}
                key={i}
                ref={(el) => (nodesRef.current[i] = el)}
              >
                <div
                  ref={(el) => (cardsRef.current[i] = el)}
                  className="timeline-card"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenIdx(isOpen ? null : i);
                  }}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenIdx(isOpen ? null : i);
                    }
                  }}
                >
                  <h3>{f.name}</h3>
                  <p className="blurb">{f.blurb}</p>
                </div>

                <div className="timeline-marker">
                  <span className="dot" />
                  <span className="when">{f.when}</span>
                </div>

                <div
                  className="timeline-inline"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="timeline-inline-inner">
                    <div className="when">{f.when} · {f.tag}</div>
                    <h2>{f.name}</h2>
                    {f.detail.split("\n\n").map((para, pi) => (
                      <p key={pi}>{para}</p>
                    ))}
                    <div className="pillrow">
                      {f.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                    </div>
                    <button
                      className="close"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenIdx(null);
                      }}
                    >
                      Close ✕
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

window.FuturePage = FuturePage;
