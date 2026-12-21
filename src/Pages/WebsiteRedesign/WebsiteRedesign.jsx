import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import "./WebsiteRedesign.scss";

/* ------------------------------------------------------------------ */
/* SEO                                                                 */
/* ------------------------------------------------------------------ */
export const SEO = {
  title:
    "Website Redesign Services | UI/UX, Responsive & React Website Modernization | WellCreator",
  description:
    "WellCreator provides website redesign and revamp services: UI/UX redesign, responsive layouts, React website modernization and performance-conscious development for business websites.",
  canonical: "https://www.example.com/services/website-redesign", // TODO: replace with the live URL
  ogImage: "https://www.example.com/og/website-redesign.jpg", // TODO: replace with a real 1200x630 image
};

function useSeo() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = SEO.title;
    const defs = [
      ['meta[name="description"]', "meta", { name: "description", content: SEO.description }],
      ['link[rel="canonical"]', "link", { rel: "canonical", href: SEO.canonical }],
      ['meta[property="og:type"]', "meta", { property: "og:type", content: "website" }],
      ['meta[property="og:title"]', "meta", { property: "og:title", content: SEO.title }],
      ['meta[property="og:description"]', "meta", { property: "og:description", content: SEO.description }],
      ['meta[property="og:url"]', "meta", { property: "og:url", content: SEO.canonical }],
      ['meta[property="og:image"]', "meta", { property: "og:image", content: SEO.ogImage }],
      ['meta[name="twitter:card"]', "meta", { name: "twitter:card", content: "summary_large_image" }],
    ];
    const undo = defs.map(([sel, tag, attrs]) => {
      let el = document.head.querySelector(sel);
      const created = !el;
      const old = {};
      if (created) {
        el = document.createElement(tag);
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([k, v]) => {
        old[k] = el.getAttribute(k);
        el.setAttribute(k, v);
      });
      return () => {
        if (created) el.remove();
        else
          Object.entries(old).forEach(([k, v]) =>
            v === null ? el.removeAttribute(k) : el.setAttribute(k, v),
          );
      };
    });
    return () => {
      document.title = prevTitle;
      undo.forEach((f) => f());
    };
  }, []);
}

/* ------------------------------------------------------------------ */
/* Motion infrastructure                                               */
/* ------------------------------------------------------------------ */
const MotionCtx = createContext(false); // true = reduced motion
const ActiveCtx = createContext(true); // true = section is on screen
let uid = 0;
const cx = (...a) => a.filter(Boolean).join(" ");

function useReducedMotion() {
  const q = "(prefers-reduced-motion: reduce)";
  const [r, setR] = useState(
    () =>
      typeof window !== "undefined" &&
      !!window.matchMedia &&
      window.matchMedia(q).matches,
  );
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const m = window.matchMedia(q);
    const f = () => setR(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return r;
}

/** Index that advances on a timer while its section is visible. */
function useCycle(len, ms, { paused = false, still = 0 } = {}) {
  const on = useContext(ActiveCtx);
  const reduced = useContext(MotionCtx);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!on || paused || reduced) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % len), ms);
    return () => clearInterval(id);
  }, [on, paused, reduced, len, ms]);
  return reduced ? still : i;
}

/** Auto cycle that a click can pin. setPin(null) resumes auto-play. */
function usePinned(len, ms, opts = {}) {
  const [pin, setPin] = useState(null);
  const auto = useCycle(len, ms, { ...opts, paused: pin !== null || !!opts.paused });
  return [pin === null ? auto : pin, setPin, pin !== null];
}

/** Counts 0..len once, then holds. Restarts when the component remounts. */
function useSequence(len, ms) {
  const on = useContext(ActiveCtx);
  const reduced = useContext(MotionCtx);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduced) {
      setN(len);
      return undefined;
    }
    if (!on || n >= len) return undefined;
    const id = setTimeout(() => setN((v) => v + 1), ms);
    return () => clearTimeout(id);
  }, [on, reduced, n, len, ms]);
  return n;
}

function useTypewriter(text) {
  const on = useContext(ActiveCtx);
  const reduced = useContext(MotionCtx);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduced) {
      setN(text.length);
      return undefined;
    }
    if (!on || n >= text.length) return undefined;
    const id = setTimeout(() => setN((v) => Math.min(v + 2, text.length)), 28);
    return () => clearTimeout(id);
  }, [on, reduced, n, text]);
  return n;
}

function useAnimatedNumber(target, dur = 900) {
  const reduced = useContext(MotionCtx);
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    if (reduced) {
      cur.current = target;
      setV(target);
      return undefined;
    }
    const from = cur.current;
    const t0 = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      cur.current = from + (target - from) * (1 - Math.pow(1 - p, 3));
      setV(cur.current);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, dur, reduced]);
  return v;
}

/* ------------------------------------------------------------------ */
/* Layout primitives                                                   */
/* ------------------------------------------------------------------ */
function Section({ id, className = "", title, intro, children }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setOn(true);
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        setOn(e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { rootMargin: "80px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section
      id={id}
      ref={ref}
      className={cx("wr-sec", className, seen && "is-seen")}
      aria-labelledby={title ? `${id}-h` : undefined}
    >
      <ActiveCtx.Provider value={on}>
        <div className="wr-wrap">
          {title && (
            <header className="wr-head">
              <h2 id={`${id}-h`}>{title}</h2>
              {intro && <p>{intro}</p>}
            </header>
          )}
          {children}
        </div>
      </ActiveCtx.Provider>
    </section>
  );
}

function AutoTabs({ label, tabs, interval = 7000, className = "", children }) {
  const on = useContext(ActiveCtx);
  const reduced = useContext(MotionCtx);
  const [idx, setIdx] = useState(0);
  const [hold, setHold] = useState(false);
  const refs = useRef([]);
  const idRef = useRef(null);
  if (!idRef.current) idRef.current = `wr-tabs-${++uid}`;
  const id = idRef.current;
  const running = on && !hold && !reduced;

  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => setIdx((v) => (v + 1) % tabs.length), interval);
    return () => clearTimeout(t);
  }, [running, idx, interval, tabs.length]);

  const onKey = (e) => {
    let n = null;
    if (e.key === "ArrowRight") n = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") n = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    if (n !== null) {
      e.preventDefault();
      setIdx(n);
      if (refs.current[n]) refs.current[n].focus();
    }
  };

  return (
    <div
      className={cx("tabs", className)}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHold(false);
      }}
    >
      <div className="tabs__list" role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={i === idx}
            aria-controls={`${id}-p${i}`}
            tabIndex={i === idx ? 0 : -1}
            className={cx("tabs__tab", i === idx && "is-on")}
            onClick={() => setIdx(i)}
          >
            {t}
            <i
              className={cx("tabs__bar", i === idx && running && "is-run")}
              style={{ animationDuration: `${interval}ms` }}
            />
          </button>
        ))}
      </div>
      <div
        className="tabs__panel"
        role="tabpanel"
        id={`${id}-p${idx}`}
        aria-labelledby={`${id}-t${idx}`}
      >
        <div key={idx} className="tabs__body">
          {children(idx)}
        </div>
      </div>
    </div>
  );
}

/** Small pill toggle group. items: [value, label] */
function Toggle({ label, items, value, onPick, auto }) {
  return (
    <div className="tg" role="group" aria-label={label}>
      {items.map(([v, l]) => (
        <button key={String(v)} type="button" aria-pressed={value === v} onClick={() => onPick(v)}>
          {l}
        </button>
      ))}
      {auto && (
        <button type="button" aria-pressed={value === null} onClick={() => onPick(null)}>
          Auto
        </button>
      )}
    </div>
  );
}

const Browser = ({ url = "northwind.example", children, className = "" }) => (
  <div className={cx("browser", className)}>
    <div className="browser__bar" aria-hidden="true">
      <i />
      <i />
      <i />
      <span>{url}</span>
    </div>
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* Website mock used by hero, before/after and the studio              */
/* stage: 0 legacy, 1 navigation, 2 typography, 3 layout, 4 polished   */
/*        'wire' wireframe                                             */
/* Every box carries real content so no part of the screen is empty.   */
/* ------------------------------------------------------------------ */
const MOCK_LINKS = [
  "Home",
  "About Us",
  "Products",
  "Contact",
  "Services",
  "Delivery",
  "Brands",
  "News",
  "Careers",
];
const MOCK_CARDS = [
  ["Fixings", "Bolts, screws, anchors", "From $4.20"],
  ["Tools", "Hand and power tools", "From $9.99"],
  ["Safety", "PPE and site signage", "From $2.50"],
];

function SiteMock({ stage }) {
  return (
    <div className="site" data-stage={stage} aria-hidden="true">
      <header className="site__nav">
        <b className="site__logo">Northwind</b>
        <nav>
          {MOCK_LINKS.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </nav>
        <i className="site__burger" />
        <em className="site__cta">Get a quote</em>
      </header>
      <div className="site__hero">
        <div className="site__copy">
          <h4>Welcome to Northwind Supplies</h4>
          <p>We have provided quality products since 1998. Click below to view our catalogue.</p>
          <u className="site__link">Click here</u>
        </div>
        <div className="site__img">
          <i />
          <i />
          <i />
          <em>Free delivery</em>
        </div>
      </div>
      <div className="site__cards">
        {MOCK_CARDS.map(([t, d, p]) => (
          <div key={t}>
            <b>
              <em />
            </b>
            <span>
              <strong>{t}</strong>
              <small>{d}</small>
            </span>
            <u>{p}</u>
          </div>
        ))}
      </div>
      <footer className="site__foot">
        <span>&copy; 1998 Northwind Supplies</span>
        <span>Privacy / Terms / Sitemap</span>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */
const HERO_STEPS = [
  "Audit the current site",
  "Modernise navigation",
  "Rework typography",
  "Rebuild layout and cards",
  "Polish and launch",
];
const TRUST = [
  "Built in React and SCSS",
  "Responsive-first layouts",
  "Semantic, accessible markup",
  "SEO-aware planning",
];

function Hero() {
  const [i, setPin, pinned] = usePinned(7, 2000, { still: 6 });
  const stage = Math.min(i, 4);
  return (
    <Section id="hero" className="wr-hero">
      <div className="hero">
        <div className="hero__copy">
          <h1>Turn an outdated website into a modern, responsive digital experience</h1>
          <p>
            WellCreator redesigns existing business websites with clearer navigation, stronger
            typography and layouts that work on every screen, built with React and SCSS.
          </p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#start">
              Start Your Redesign
            </a>
            <a className="btn btn--ghost" href="#process">
              Explore Our Process
            </a>
          </div>
          <ul className="hero__trust">
            {TRUST.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="hero__stage">
          <Browser>
            <SiteMock stage={stage} />
          </Browser>
          <ol className="hero__steps" aria-label="Redesign steps shown in the live preview">
            {HERO_STEPS.map((s, k) => (
              <li key={s} className={cx(k < stage && "done", k === stage && "now")}>
                <button
                  type="button"
                  aria-current={k === stage ? "step" : undefined}
                  onClick={() => setPin(k)}
                >
                  {s}
                </button>
              </li>
            ))}
            {pinned && (
              <li className="hero__auto">
                <button type="button" onClick={() => setPin(null)}>
                  Auto-play
                </button>
              </li>
            )}
          </ol>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Before / after                                                   */
/* ------------------------------------------------------------------ */
const NOTES = [
  ["Navigation", "Nine crowded text links", "Four clear links and one call to action"],
  ["Typography", "One default serif at one size", "A heading and body pair with clear hierarchy"],
  ["Spacing", "Elements packed edge to edge", "A consistent spacing rhythm on every block"],
  ["Cards", "Plain boxes with hard borders", "Soft cards with an image area and short text"],
  ["Content order", "Catalogue link first, value later", "Value first, then the action"],
  ["Responsive grid", "Fixed-width columns", "A grid that reflows at each breakpoint"],
  ["Buttons", "An underlined text link", "A clear button with strong contrast"],
  ["Hierarchy", "Everything looks equally important", "One focus per screen"],
];

function BeforeAfter() {
  const [drag, setDrag] = useState(null);
  const [sel, setSel, noteHeld] = usePinned(NOTES.length, 2600);
  const i = useCycle(4, 3400, { still: 1, paused: drag !== null });
  const after = drag === null ? i === 1 || i === 2 : drag < 50;
  const edge = drag === null ? (after ? 0 : 100) : drag;
  const still = drag !== null ? { transition: "none" } : undefined;
  const n = NOTES[sel];
  return (
    <Section
      id="transformation"
      title="See the same website before and after the redesign"
      intro="Drag the slider to compare. Content stays familiar while navigation, typography, spacing and layout are rebuilt so visitors can scan, decide and act faster."
    >
      <div className="ba">
        <div className="ba__main">
          <Browser>
            <div className="ba__view">
              <SiteMock stage={0} />
              <div
                className="ba__after"
                style={{ clipPath: "inset(0 0 0 " + edge + "%)", ...still }}
              >
                <SiteMock stage={4} />
              </div>
              <span className="ba__handle" style={{ left: edge + "%", ...still }} />
              <input
                type="range"
                className="ba__range"
                min="0"
                max="100"
                value={edge}
                aria-label="Drag to compare the old and the redesigned website"
                onChange={(e) => setDrag(Number(e.target.value))}
              />
            </div>
          </Browser>
          <p className="ba__tag">
            <span>{after ? "After: modern redesign" : "Before: outdated layout"}</span>
            {drag !== null && (
              <button type="button" onClick={() => setDrag(null)}>
                Auto-play
              </button>
            )}
          </p>
        </div>
        <aside className="ba__side">
          <ul className="ba__notes" aria-label="What changes in the redesign">
            {NOTES.map(([t], k) => (
              <li key={t}>
                <button
                  type="button"
                  className={cx(k === sel && "on")}
                  aria-pressed={k === sel}
                  onClick={() => setSel(noteHeld && k === sel ? null : k)}
                >
                  {t}
                </button>
              </li>
            ))}
          </ul>
          <div className="ba__detail" key={sel}>
            <h3>{n[0]}</h3>
            <p className="ba__old">
              <b>Before</b>
              {n[1]}
            </p>
            <p className="ba__new">
              <b>After</b>
              {n[2]}
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Services with distinct mini demos                                */
/* ------------------------------------------------------------------ */
const DWire = () => (
  <div className="d d-wire">
    {[0, 1, 2, 3, 4].map((k) => (
      <i key={k} style={{ animationDelay: `${k * 0.4}s` }} />
    ))}
  </div>
);

const LAYOUTS = [
  [[0, 0, 100, 26], [0, 30, 32, 70], [36, 30, 64, 32], [36, 66, 64, 34]],
  [[0, 0, 28, 100], [32, 0, 68, 26], [32, 30, 34, 70], [70, 30, 30, 70]],
];
const DStruct = () => {
  const i = useCycle(2, 1900);
  return (
    <div className="d d-struct">
      {LAYOUTS[i].map((b, k) => (
        <i
          key={k}
          style={{ left: `${b[0]}%`, top: `${b[1]}%`, width: `${b[2]}%`, height: `${b[3]}%` }}
        />
      ))}
    </div>
  );
};

const DResp = () => (
  <div className="d d-resp">
    <div>
      <b />
      <i />
      <i />
      <i />
      <i />
    </div>
  </div>
);

const DCode = () => {
  const i = useCycle(2, 2400);
  return (
    <div className="d d-code">
      <pre key={i} className={i ? "new" : "old"}>
        {i
          ? '<ServiceCard\n  title="Audit"\n  tone="brand" />'
          : '<table width="100%">\n <tr><td>Audit</td></tr>\n</table>'}
      </pre>
      <span>{i ? "Reusable component" : "Legacy markup"}</span>
    </div>
  );
};

const DSpeed = () => {
  const i = useCycle(2, 2400, { still: 1 });
  const v = useAnimatedNumber(i ? 1.4 : 3.8, 1200);
  return (
    <div className="d d-speed">
      <b>
        {v.toFixed(1)}
        <small>s</small>
      </b>
      <div className="bar">
        <i style={{ width: `${(v / 4) * 100}%` }} />
      </div>
      <span>Load time, DEMO DATA</span>
    </div>
  );
};

const FUN = [
  [100, 58, 32, 12],
  [100, 74, 52, 36],
];
const DFunnel = () => {
  const i = useCycle(2, 2300, { still: 1 });
  return (
    <div className="d d-fun">
      {FUN[i].map((w, k) => (
        <i key={k} style={{ width: `${w}%` }} />
      ))}
      <span>{i ? "Clearer path to the action" : "Visitors drop off"} (illustration)</span>
    </div>
  );
};

const DNav = () => {
  const i = useCycle(2, 2200, { still: 1 });
  return (
    <div className={cx("d d-nav", i && "is-lean")}>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
        <i key={k} />
      ))}
    </div>
  );
};

const PALS = [
  ["#1E2347", "#C4244F", "#F5A623"],
  ["#0F766E", "#E11D48", "#FACC15"],
  ["#3A4274", "#7C3AED", "#F59E0B"],
];
const FONTS = ["Georgia, serif", '"Bricolage Grotesque", sans-serif', '"DM Sans", sans-serif'];
const DBrand = () => {
  const i = useCycle(3, 1800);
  return (
    <div className="d d-brand">
      <b style={{ fontFamily: FONTS[i] }}>Aa</b>
      {PALS[i].map((c, k) => (
        <i key={k} style={{ background: c }} />
      ))}
    </div>
  );
};

const DLand = () => (
  <div className="d d-land">
    <div>
      <i>Headline</i>
      <i>Proof</i>
      <i>Offer</i>
      <i>Action</i>
    </div>
  </div>
);

const LEG = [
  "jQuery widgets to React components",
  "Inline styles to scoped SCSS",
  "Table layout to CSS grid",
];
const DLegacy = () => {
  const i = useCycle(4, 1100, { still: 3 });
  return (
    <ul className="d d-leg">
      {LEG.map((r, k) => (
        <li key={r} className={k < i ? "ok" : k === i ? "run" : ""}>
          {r}
        </li>
      ))}
    </ul>
  );
};

const SERVICES = [
  { t: "Website UI/UX Redesign", d: "Rework screens, flows and visual style around what visitors need to do.", D: DWire },
  { t: "Website Structure & Layout Revamp", d: "Reorganise pages and content blocks so the important parts come first.", D: DStruct },
  { t: "Responsive Website Redesign", d: "Layouts designed for phones, tablets and desktops, not shrunk to fit.", D: DResp },
  { t: "Frontend Modernization", d: "Replace legacy markup and scripts with clean React components and SCSS.", D: DCode },
  { t: "Website Speed Optimization", d: "Lighter images, split code and smarter caching for faster loading.", D: DSpeed },
  { t: "Conversion-Focused Redesign", d: "Clearer calls to action and shorter forms that make the next step obvious.", D: DFunnel },
  { t: "Navigation & User Experience Improvement", d: "Simpler menus and logical page paths that help visitors find things.", D: DNav },
  { t: "Branding & Visual Refresh", d: "Update colour, type and imagery so the site matches your current brand.", D: DBrand },
  { t: "Landing Page Redesign", d: "Focused single-purpose pages with one message and one main action.", D: DLand },
  { t: "Legacy Website Modernization", d: "Move older sites to a maintainable modern stack in planned stages.", D: DLegacy },
];

function Services() {
  return (
    <Section
      id="services"
      title="Website redesign services"
      intro="Ten focused services. Each one can be a project on its own or part of a complete website revamp."
    >
      <ul className="svc">
        {SERVICES.map(({ t, d, D }) => (
          <li key={t} className="svc__card">
            <div className="svc__demo" aria-hidden="true">
              <D />
            </div>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. UI/UX design studio (colour, grid and components are clickable)  */
/* ------------------------------------------------------------------ */
const STUDIO_TABS = ["Wireframe", "Components", "Type and colour", "User journey"];
const STUDIO_STAGE = ["wire", 3, 4, 4];
const TOKENS = [
  ["Brand navy", "#1E2347"],
  ["Primary navy", "#3A4274"],
  ["Accent pink", "#C4244F"],
  ["Highlight amber", "#F5A623"],
];
const JOURNEY = [
  ["Home", 30, 80, "Visitors land on a clear promise and one main action."],
  ["Services", 110, 40, "Ten services are grouped so people find theirs in seconds."],
  ["Case study", 200, 70, "Proof comes before the ask: short, specific and honest."],
  ["Contact", 290, 35, "A three-field form keeps the last step short."],
];

function StudioPanel({ i, accent, setAccent }) {
  const [cols, setCols] = useState(12);
  const [n, setN] = useState(0);
  const [tag, setTag] = useState(false);
  const [val, setVal] = useState("");
  const [j, setJ] = useState(0);
  if (i === 0)
    return (
      <div className="st">
        <h3>Layout composition</h3>
        <Toggle
          label="Grid columns"
          items={[[4, "4 columns"], [6, "6 columns"], [12, "12 columns"]]}
          value={cols}
          onPick={setCols}
        />
        <div className="st__cols" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }} aria-hidden="true">
          {Array.from({ length: cols }, (_, k) => (
            <i key={k} style={{ animationDelay: `${k * 0.05}s` }} />
          ))}
        </div>
        <ul className="st__list">
          <li>Consistent gutters across every column count</li>
          <li>Content blocks ordered by visitor priority</li>
          <li>Spacing rhythm shared across every page</li>
        </ul>
      </div>
    );
  if (i === 1)
    return (
      <div className="st">
        <h3>Component design</h3>
        <div className="st__comps">
          <button type="button" className="c-btn" onClick={() => setN(n + 1)}>
            {n ? `Clicked ${n} time${n > 1 ? "s" : ""}` : "Primary action"}
          </button>
          <button type="button" className="c-btn c-btn--ghost" onClick={() => setN(0)}>
            Reset
          </button>
          <input
            className="c-input"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder="Email address"
            aria-label="Email address"
          />
          <button type="button" className="c-tag" onClick={() => setTag(!tag)}>
            {tag ? "Sale" : "New"}
          </button>
          <div className="c-card">
            <b />
            <i />
            <i />
          </div>
        </div>
        <p>Buttons, inputs, tags and cards are designed once and reused, so the site stays consistent. Try them.</p>
      </div>
    );
  if (i === 2)
    return (
      <div className="st">
        <h3>Typography and colour system</h3>
        <div className="st__type" aria-hidden="true">
          <b>Heading style</b>
          <span>Body copy stays readable at every size.</span>
        </div>
        <ul className="st__sw">
          {TOKENS.map(([nm, c]) => (
            <li key={nm}>
              <button type="button" aria-pressed={accent === c} onClick={() => setAccent(c)}>
                <i style={{ background: c }} />
                <span>{nm}</span>
                <code>{c}</code>
              </button>
            </li>
          ))}
        </ul>
        <p>Pick a colour to re-theme the preview.</p>
      </div>
    );
  return (
    <div className="st">
      <h3>User journey</h3>
      <svg viewBox="0 0 320 120" role="img" aria-label="Visitor path from Home to Services, then Case study, then Contact">
        <path d="M30 80 L110 40 L200 70 L290 35" pathLength="1" />
        {JOURNEY.map(([nm, x, y], k) => (
          <g key={nm} className={k === j ? "on" : ""}>
            <circle cx={x} cy={y} r="7" />
            <text x={x} y={y + 24} textAnchor="middle">
              {nm}
            </text>
          </g>
        ))}
      </svg>
      <Toggle label="Journey stop" items={JOURNEY.map(([nm], k) => [k, nm])} value={j} onPick={setJ} />
      <p>{JOURNEY[j][3]}</p>
    </div>
  );
}

function Studio() {
  const [accent, setAccent] = useState("#C4244F");
  return (
    <Section
      id="studio"
      title="UI/UX design studio"
      intro="Watch a wireframe become a finished interface, then play with the grid, components and colours yourself."
    >
      <AutoTabs label="Design studio steps" tabs={STUDIO_TABS} interval={9000} className="tabs--studio">
        {(i) => (
          <div className="studio" style={{ "--ac": accent }}>
            <div className="studio__canvas">
              <Browser url="design-preview">
                <SiteMock stage={STUDIO_STAGE[i]} />
              </Browser>
            </div>
            <StudioPanel i={i} accent={accent} setAccent={setAccent} />
          </div>
        )}
      </AutoTabs>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Responsive simulator (a working fluid website per device)        */
/* ------------------------------------------------------------------ */
const DEVICES = [
  { k: "desktop", l: "Desktop", w: 1440, h: 900, px: "1440 × 900", rot: false, input: "Mouse and keyboard", bp: "@media (min-width: 1280px)", n: "Full navigation bar with hover states and a three-column product grid.", tags: ["Full nav bar", "3 columns", "Hover states"] },
  { k: "laptop", l: "Laptop", w: 1280, h: 800, px: "1280 × 800", rot: false, input: "Trackpad and keyboard", bp: "@media (min-width: 1024px)", n: "Condensed navigation and tighter spacing keep key content above the fold.", tags: ["Condensed nav", "3 columns", "Tighter spacing"] },
  { k: "tablet", l: "Tablet", w: 768, h: 1024, px: "768 × 1024", rot: true, input: "Touch", bp: "@media (min-width: 640px)", n: "The menu collapses into a drawer, the grid drops to two columns and buttons grow for touch.", tags: ["Menu drawer", "2 columns", "Touch targets"] },
  { k: "mobile", l: "Mobile", w: 390, h: 844, px: "390 × 844", rot: true, input: "Touch", bp: "base styles (mobile first)", n: "Single column, a drawer menu and a sticky call to action within thumb reach.", tags: ["Single column", "Sticky CTA", "Thumb-friendly"] },
];
/* In landscape a tablet gets the laptop layout and a phone gets the tablet layout. */
const LAND_LAYOUT = { tablet: "laptop", mobile: "tablet" };
const RULER = [...DEVICES].reverse();

const APP_NAV = ["Products", "Ranges", "Delivery", "Contact"];
const APP_CATS = ["All", "Tools", "Fixings", "Safety"];
const PRODUCTS = [
  { t: "Anchor bolts", c: "Fixings", p: 4.2 },
  { t: "Cordless drill", c: "Tools", p: 89 },
  { t: "Safety helmet", c: "Safety", p: 12.5 },
  { t: "Cable ties", c: "Fixings", p: 3.4 },
  { t: "Spirit level", c: "Tools", p: 15 },
  { t: "Work gloves", c: "Safety", p: 7.8 },
];
const RANGES = [
  ["Tools", "Hand tools, power tools and accessories"],
  ["Fixings", "Bolts, screws, anchors and ties"],
  ["Safety", "Helmets, gloves and site signage"],
];
const APP_TRUST = [
  ["Trade pricing", "Account rates for regular buyers"],
  ["Next-day delivery", "On orders placed before 4 pm"],
  ["Easy returns", "Unused items can go back"],
];
const STEPS = [
  ["Order", "Pick products and send a quote request online."],
  ["Pack", "Your order is picked and packed at our depot."],
  ["Deliver", "It arrives on site on the next working day."],
];
const FOOT_COLS = [
  ["Shop", ["Tools", "Fixings", "Safety"]],
  ["Company", ["About us", "Careers", "News"]],
  ["Support", ["Delivery", "Returns", "Trade accounts"]],
  ["Contact", ["0800 123 456", "hello@northwind.example", "Mon to Fri, 8 to 6"]],
];
const money = (n) => `$${n.toFixed(2)}`;

/** One fluid website, laid out per device. Menu, basket, search, filters, pages and forms all work. */
function SiteApp({ layout, land }) {
  const [menu, setMenu] = useState(false);
  const [bask, setBask] = useState(false);
  const [page, setPage] = useState(APP_NAV[0]);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState([]);
  const [sent, setSent] = useState(false);
  const [mail, setMail] = useState("");
  const [mailErr, setMailErr] = useState(false);
  const [subbed, setSubbed] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", text: "" });
  const [formErr, setFormErr] = useState(false);
  const [formDone, setFormDone] = useState(false);
  const view = useRef(null);

  useEffect(() => {
    if (view.current) view.current.scrollTop = 0;
  }, [page]);

  const chosen = PRODUCTS.filter((p) => picked.includes(p.t));
  const total = chosen.reduce((s, p) => s + p.p, 0);
  const toggle = (t) => {
    setSent(false);
    setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  };
  const send = () => {
    if (picked.length) {
      setSent(true);
      setPicked([]);
      setBask(false);
    }
  };
  const quote = sent ? "Quote sent" : picked.length ? `Get a quote (${picked.length})` : "Get a quote";
  const items = PRODUCTS.filter(
    (p) =>
      (cat === "All" || p.c === cat) && p.t.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const go = (n) => {
    setPage(n);
    setMenu(false);
    setBask(false);
  };
  const openRange = (c) => {
    setCat(c);
    setQ("");
    go("Products");
  };
  const subscribe = () => {
    if (/^\S+@\S+\.\S+$/.test(mail)) {
      setSubbed(true);
      setMailErr(false);
    } else setMailErr(true);
  };
  const submitForm = () => {
    if (form.name.trim() && /^\S+@\S+\.\S+$/.test(form.email) && form.text.trim()) {
      setFormDone(true);
      setFormErr(false);
    } else setFormErr(true);
  };
  const setF = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div
      className={cx("wr-app", menu && "is-menu")}
      data-device={layout}
      data-orient={land ? "land" : "port"}
    >
      <div className="wr-app__promo">
        <span>Free delivery on orders over $50</span>
        <span>Trade accounts welcome</span>
      </div>
      <div className="wr-app__nav">
        <b className="wr-app__logo">Northwind</b>
        <nav>
          {APP_NAV.map((n) => (
            <button key={n} type="button" className={n === page ? "on" : ""} onClick={() => go(n)}>
              {n}
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="wr-app__cartbtn"
          aria-label={`Quote basket, ${picked.length} item${picked.length === 1 ? "" : "s"}`}
          aria-expanded={bask}
          onClick={() => {
            setBask((b) => !b);
            setMenu(false);
          }}
        >
          <i />
          {picked.length > 0 && <em>{picked.length}</em>}
        </button>
        <button type="button" className="wr-app__cta" onClick={send}>
          {quote}
        </button>
        <button
          type="button"
          className="wr-app__burger"
          aria-label="Toggle menu"
          aria-expanded={menu}
          onClick={() => {
            setMenu((m) => !m);
            setBask(false);
          }}
        />
      </div>
      {menu && (
        <div className="wr-app__drawer">
          {APP_NAV.map((n) => (
            <button key={n} type="button" className={n === page ? "on" : ""} onClick={() => go(n)}>
              {n}
            </button>
          ))}
        </div>
      )}
      {bask && (
        <div className="wr-app__basket" role="dialog" aria-label="Quote basket">
          <h6>Quote basket</h6>
          {chosen.length ? (
            <>
              <ul>
                {chosen.map((p) => (
                  <li key={p.t}>
                    <span>{p.t}</span>
                    <b>{money(p.p)}</b>
                    <button type="button" aria-label={`Remove ${p.t}`} onClick={() => toggle(p.t)}>
                      &times;
                    </button>
                  </li>
                ))}
              </ul>
              <p>
                <span>Estimated total</span>
                <b>{money(total)}</b>
              </p>
              <button type="button" className="wr-app__send" onClick={send}>
                Send quote request
              </button>
            </>
          ) : (
            <p className="wr-app__empty">Your basket is empty. Add products to request a quote.</p>
          )}
        </div>
      )}
      <div className="wr-app__view" ref={view}>
        {page === "Products" && (
          <>
            <div className="wr-app__hero">
              <div className="wr-app__copy">
                <small>Website redesign</small>
                <h4>Build with confidence</h4>
                <p>Quality supplies, delivered to your site.</p>
                <div className="wr-app__btns">
                  <button type="button" className="p" onClick={() => go("Ranges")}>
                    Browse ranges
                  </button>
                  <button type="button" className="g" onClick={send}>
                    {sent ? "Sent" : "Request quote"}
                  </button>
                </div>
              </div>
              <div className="wr-app__img">
                <i />
                <i />
                <i />
                <span>{picked.length ? `${picked.length} in basket` : "Pick products below"}</span>
              </div>
            </div>
            <ul className="wr-app__trust">
              {APP_TRUST.map(([b, s]) => (
                <li key={b}>
                  <b>{b}</b>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <div className="wr-app__bar">
              <div className="wr-app__pills">
                {APP_CATS.map((c) => (
                  <button key={c} type="button" className={c === cat ? "on" : ""} onClick={() => setCat(c)}>
                    {c}
                  </button>
                ))}
              </div>
              <input
                className="wr-app__find"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products"
                aria-label="Search products"
              />
            </div>
            <h5 className="wr-app__title">
              Product ranges <small>{items.length} shown</small>
            </h5>
            <div className="wr-app__grid">
              {items.map((p) => {
                const on = picked.includes(p.t);
                return (
                  <article key={p.t} className={cx("wr-app__card", on && "is-picked")}>
                    <div className={`wr-app__thumb t-${p.c.toLowerCase()}`}>
                      <i />
                      <em>{p.c}</em>
                    </div>
                    <strong>{p.t}</strong>
                    <span className="wr-app__meta">
                      <small>In stock</small>
                      <b>{money(p.p)}</b>
                    </span>
                    <button type="button" aria-pressed={on} onClick={() => toggle(p.t)}>
                      {on ? "Added" : "Add to quote"}
                    </button>
                  </article>
                );
              })}
              {!items.length && <p className="wr-app__none">No products match your search.</p>}
            </div>
          </>
        )}
        {page === "Ranges" && (
          <>
            <div className="wr-app__page">
              <h5>Ranges</h5>
              <p>Three ranges, each with a short list of everyday site supplies.</p>
            </div>
            <div className="wr-app__tiles">
              {RANGES.map(([t, d]) => (
                <button key={t} type="button" onClick={() => openRange(t)}>
                  <span className={`wr-app__thumb t-${t.toLowerCase()}`}>
                    <i />
                    <em>{PRODUCTS.filter((p) => p.c === t).length} products</em>
                  </span>
                  <strong>{t}</strong>
                  <small>{d}</small>
                  <b>Browse {t.toLowerCase()}</b>
                </button>
              ))}
            </div>
          </>
        )}
        {page === "Delivery" && (
          <>
            <div className="wr-app__page">
              <h5>Delivery</h5>
              <p>Free delivery on orders over $50, with next-day options before 4 pm.</p>
            </div>
            <ol className="wr-app__steps">
              {STEPS.map(([t, d], k) => (
                <li key={t}>
                  <span>{k + 1}</span>
                  <strong>{t}</strong>
                  <small>{d}</small>
                </li>
              ))}
            </ol>
          </>
        )}
        {page === "Contact" && (
          <>
            <div className="wr-app__page">
              <h5>Contact</h5>
              <p>Tell us what you need and we will reply by email.</p>
            </div>
            {formDone ? (
              <p className="wr-app__ok" role="status">
                Thanks, {form.name.split(" ")[0]}. We will be in touch.
              </p>
            ) : (
              <div className="wr-app__form">
                <label>
                  <span>Name</span>
                  <input value={form.name} onChange={setF("name")} aria-label="Name" />
                </label>
                <label>
                  <span>Email</span>
                  <input value={form.email} onChange={setF("email")} aria-label="Email" />
                </label>
                <label className="wide">
                  <span>Message</span>
                  <textarea rows="2" value={form.text} onChange={setF("text")} aria-label="Message" />
                </label>
                <div className="wide row">
                  <button type="button" onClick={submitForm}>
                    Send message
                  </button>
                  {formErr && <small>Please complete all three fields.</small>}
                </div>
              </div>
            )}
          </>
        )}
        <div className="wr-app__band">
          <b>Ready to order?</b>
          <button type="button" onClick={send}>
            {quote}
          </button>
        </div>
        <div className="wr-app__news">
          <div>
            <b>Trade offers by email</b>
            <small>{subbed ? "You are subscribed." : "One short email a month. Unsubscribe any time."}</small>
          </div>
          <div className={cx("wr-app__sub", mailErr && "has-err")}>
            <input
              value={mail}
              onChange={(e) => setMail(e.target.value)}
              placeholder="Email address"
              aria-label="Email address for offers"
            />
            <button type="button" onClick={subscribe}>
              {subbed ? "Subscribed" : "Subscribe"}
            </button>
          </div>
        </div>
        <footer className="wr-app__foot">
          <div className="wr-app__cols">
            {FOOT_COLS.map(([h, l]) => (
              <div key={h}>
                <h6>{h}</h6>
                <ul>
                  {l.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="wr-app__legal">
            <span>&copy; Northwind Supplies</span>
            <span>Privacy / Terms</span>
          </div>
        </footer>
      </div>
      <button type="button" className="wr-app__sticky" onClick={send}>
        {quote}
      </button>
    </div>
  );
}

function Responsive() {
  const [lock, setLock] = useState(null);
  const [pick, setPick] = useState(null);
  const [land, setLand] = useState(false);
  const i = useCycle(4, 6000, { still: 0, paused: lock !== null });
  const cur = pick ?? lock ?? i;
  const d = DEVICES[cur];
  const isLand = land && d.rot;
  const layout = isLand ? LAND_LAYOUT[d.k] : d.k;
  const L = DEVICES.find((x) => x.k === layout);
  const vw = isLand ? d.h : d.w;
  const vh = isLand ? d.w : d.h;
  const pct = Math.min(100, (vw / 1440) * 100);
  return (
    <Section
      id="responsive"
      title="Responsive design simulator"
      intro="One website, four screen sizes. Open the menu, search and filter the ranges, build a quote and browse the pages inside the preview. Click a size to lock it, and rotate tablets and phones."
    >
      <div className="wr-rsim">
        <div className="wr-rsim__stage">
          <div className="wr-rsim__ruler" role="group" aria-label="Viewport width">
            <div className="wr-rsim__track" aria-hidden="true">
              <i style={{ width: `${pct}%` }} />
            </div>
            {RULER.map((x) => (
              <button
                key={x.k}
                type="button"
                style={{ left: `${(x.w / 1440) * 100}%` }}
                className={cx("wr-rsim__mark", x.w <= vw && "hit", x.k === d.k && "on")}
                aria-pressed={lock === DEVICES.indexOf(x)}
                aria-label={`${x.l}, ${x.w} pixels wide`}
                onClick={() => {
                  const k = DEVICES.indexOf(x);
                  setLock(lock === k ? null : k);
                }}
              >
                <span>{x.w}px</span>
              </button>
            ))}
          </div>
          <div className="wr-rsim__view" onPointerDown={() => setLock(cur)}>
            <div
              className={cx("wr-dev", `wr-dev--${d.k}`, isLand && "is-land")}
              role="group"
              aria-label={`${d.l} preview of the website${isLand ? ", landscape" : ""}`}
            >
              {(d.k === "desktop" || d.k === "laptop") && (
                <div className="wr-dev__chrome" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>northwind.example</span>
                </div>
              )}
              {(d.k === "tablet" || d.k === "mobile") && (
                <div className="wr-dev__status" aria-hidden="true">
                  <b>9:41</b>
                  <i className="wr-dev__notch" />
                  <span className="wr-dev__sig">
                    <i />
                    <i />
                    <i />
                    <em />
                  </span>
                </div>
              )}
              <div className="wr-dev__screen">
                <SiteApp key={d.k} layout={layout} land={isLand} />
              </div>
              {(d.k === "tablet" || d.k === "mobile") && <i className="wr-dev__home" aria-hidden="true" />}
            </div>
          </div>
          <div className="wr-rsim__meta">
            <strong>{d.l}</strong>
            <b>
              {vw} × {vh}
            </b>
            <code>{L.bp}</code>
            {d.rot && (
              <button
                type="button"
                className="wr-rsim__rot"
                aria-pressed={land}
                onClick={() => setLand((v) => !v)}
              >
                {isLand ? "Landscape" : "Portrait"}
              </button>
            )}
          </div>
        </div>
        <ul className="wr-rsim__list" aria-label="Screen sizes">
          {DEVICES.map((x, k) => (
            <li key={x.k} className={x.k === d.k ? "on" : ""}>
              <button
                type="button"
                aria-pressed={lock === k}
                onClick={() => setLock(lock === k ? null : k)}
                onMouseEnter={() => setPick(k)}
                onMouseLeave={() => setPick(null)}
                onFocus={() => setPick(k)}
                onBlur={() => setPick(null)}
              >
                <span className="wr-rsim__row">
                  <strong>{x.l}</strong>
                  <span>{x.px}</span>
                </span>
                <small>{x.n}</small>
                <span className="wr-rsim__tags">
                  {x.tags.map((t) => (
                    <em key={t}>{t}</em>
                  ))}
                  <em className="alt">{x.input}</em>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Architecture and frontend modernization                          */
/* ------------------------------------------------------------------ */
const FILES = [
  {
    n: "Header.jsx",
    c: `export function Header({ links }) {
  return (
    <header className="site-header">
      <Logo />
      <Nav items={links} />
      <Button>Get a quote</Button>
    </header>
  );
}`,
  },
  {
    n: "ServiceCard.jsx",
    c: `export function ServiceCard({ title, text }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}`,
  },
  {
    n: "_cards.scss",
    c: `.card {
  padding: 1.25rem;
  border-radius: 12px;
  border: 1px solid var(--border);

  @media (min-width: 768px) {
    grid-column: span 2;
  }
}`,
  },
];
const BREAKPOINTS = [
  ["640", 46],
  ["768", 62],
  ["1024", 80],
  ["1280", 100],
];

function ArchBody({ idx, bp, setBp }) {
  const f = FILES[idx];
  const n = useTypewriter(f.c);
  const r = n / f.c.length;
  const head = idx > 0 || r > 0.5;
  const cards = idx > 0 || r > 0.75;
  const styled = idx === 2 && r > 0.5;
  return (
    <>
      <div className="arch__code">
        <pre>
          <code aria-hidden="true">
            {f.c.slice(0, n)}
            <span className="caret" />
          </code>
          <span className="sr-only">{f.c}</span>
        </pre>
      </div>
      <div className="arch__right">
        <div className={cx("arch__preview", styled && "is-styled")} aria-hidden="true">
          <div className="arch__frame" style={{ width: BREAKPOINTS[bp][1] + "%" }}>
            {!head && <p className="ap__wait">Rendering components</p>}
            {head && (
              <div className="ap__head">
                <b>Logo</b>
                <span />
                <span />
                <em>Get a quote</em>
              </div>
            )}
            {cards && (
              <div className="ap__cards">
                {[0, 1, 2].map((k) => (
                  <div key={k} style={{ animationDelay: `${k * 0.15}s` }}>
                    <b />
                    <i />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="arch__meta">
          <ul className="arch__tree">
            <li>src/components</li>
            {FILES.map((x, k) => (
              <li key={x.n} className={cx("file", k === idx && "on")}>
                {x.n}
              </li>
            ))}
            <li>pages/WebsiteRedesign.jsx</li>
          </ul>
          <div className="arch__bp">
            <p>Preview width</p>
            <div className="tg tg--dark" role="group" aria-label="Responsive breakpoints">
              {BREAKPOINTS.map(([b], k) => (
                <button key={b} type="button" aria-pressed={bp === k} onClick={() => setBp(k)}>
                  {b}px
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ArchPanel({ idx }) {
  const [bp, setBp] = usePinned(4, 1800);
  const [rk, setRk] = useState(0);
  return (
    <div className="arch">
      <ArchBody key={rk} idx={idx} bp={bp} setBp={setBp} />
      <button type="button" className="arch__replay" onClick={() => setRk(rk + 1)}>
        Replay typing
      </button>
    </div>
  );
}

function Architecture() {
  return (
    <Section
      id="architecture"
      title="Website architecture and frontend modernization"
      intro="Your site is rebuilt as reusable components with organised styles. Click a breakpoint to resize the live preview."
    >
      <AutoTabs label="Code files" tabs={FILES.map((f) => f.n)} interval={9000} className="tabs--dark">
        {(i) => <ArchPanel idx={i} />}
      </AutoTabs>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Performance (all numbers are demo data)                          */
/* ------------------------------------------------------------------ */
function Gauge({ label, unit, from, to, max, dec, after }) {
  const v = useAnimatedNumber(after ? to : from, 1000);
  const C = 2 * Math.PI * 34;
  return (
    <div className={cx("gauge", after && "is-after")}>
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" className="g-bg" />
        <circle
          cx="40"
          cy="40"
          r="34"
          className="g-fg"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - Math.min(1, v / max))}
          transform="rotate(-90 40 40)"
        />
      </svg>
      <b>
        {v.toFixed(dec)}
        <small>{unit}</small>
      </b>
      <span>{label}</span>
    </div>
  );
}

function VitalsPanel({ after }) {
  return (
    <div className="perf perf--vitals">
      <div className="perf__gauges">
        <Gauge label="Largest Contentful Paint" unit="s" from={4.2} to={1.9} max={5} dec={1} after={after} />
        <Gauge label="Interaction to Next Paint" unit="ms" from={380} to={140} max={500} dec={0} after={after} />
        <Gauge label="Cumulative Layout Shift" unit="" from={0.24} to={0.04} max={0.3} dec={2} after={after} />
      </div>
    </div>
  );
}

const RES = [
  ["Images", 1800, 620, 0],
  ["JavaScript", 950, 410, 1],
  ["CSS", 220, 90, 2],
  ["Fonts", 300, 120, 2],
];
const OPTS = ["Image optimisation", "Code splitting", "Asset caching"];
function ResBar({ label, from, to, after }) {
  const v = useAnimatedNumber(after ? to : from, 1000);
  return (
    <li className="rbar">
      <span>{label}</span>
      <div className="bar">
        <i style={{ width: `${(v / 1800) * 100}%` }} />
      </div>
      <b>{Math.round(v)} KB</b>
    </li>
  );
}

function ResourcesPanel({ after }) {
  const [on, setOn] = useState([after, after, after]);
  useEffect(() => setOn([after, after, after]), [after]);
  const flip = (k) => setOn((o) => o.map((x, q) => (q === k ? !x : x)));
  const total = RES.reduce((s, [, a, b, o]) => s + (on[o] ? b : a), 0);
  return (
    <div className="perf perf--res">
      <ul className="perf__bars">
        {RES.map(([l, a, b, o]) => (
          <ResBar key={l} label={l} from={a} to={b} after={on[o]} />
        ))}
      </ul>
      <div className="perf__foot">
        <ul className="chips">
          {OPTS.map((o, k) => (
            <li key={o}>
              <button type="button" className={cx(on[k] && "on")} aria-pressed={on[k]} onClick={() => flip(k)}>
                {o}
              </button>
            </li>
          ))}
        </ul>
        <p>
          Total page weight: <b>{total} KB</b> (demo)
        </p>
      </div>
    </div>
  );
}

const T_BEFORE = [0, 8, 24, 46, 72, 92];
const T_AFTER = [0, 34, 70, 92, 100, 100];
const CHUNKS = ["main.js", "vendor.js", "services.chunk.js", "images (lazy)"];
function RenderPanel({ after }) {
  const t = useAnimatedNumber(after ? 1 : 0, 1200);
  const n = useSequence(CHUNKS.length, 700);
  const pts = (arr) => arr.map((v, k) => `${20 + k * 56},${110 - v}`).join(" ");
  const cur = T_BEFORE.map((b, k) => b + (T_AFTER[k] - b) * t);
  return (
    <div className="perf perf--render">
      <svg viewBox="0 0 320 130" role="img" aria-label="Demo chart of mobile visual progress over time, before and after optimisation">
        <line x1="20" y1="110" x2="300" y2="110" className="axis" />
        <polyline points={pts(T_BEFORE)} className="line line--before" />
        <polyline points={pts(cur)} className="line line--after" />
        <text x="20" y="124">0 s</text>
        <text x="300" y="124" textAnchor="end">5 s</text>
      </svg>
      <ul className="chips">
        {CHUNKS.map((c, k) => (
          <li key={c}>
            <span className={cx(k < n && "on")}>{c}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Performance() {
  const [m, setM] = useState(null);
  const auto = useCycle(2, 2800, { still: 1, paused: m !== null });
  const after = m === null ? auto === 1 : m === 1;
  return (
    <Section
      id="performance"
      title="Performance and technical optimization"
      intro="We build with loading speed in mind and report results with measured before and after figures. The dashboard below uses sample values only."
    >
      <div className="perfwrap">
        <div className="perfwrap__bar">
          <p className="demo-note">
            <span className="demo-badge">DEMO DATA</span> Illustrative figures, not client results or a promise of any improvement.
          </p>
          <Toggle label="Compare before and after" items={[[0, "Before"], [1, "After"]]} value={m} onPick={setM} auto />
        </div>
        <AutoTabs label="Performance views" tabs={["Core Web Vitals", "Resources", "Rendering"]} interval={9000}>
          {(i) =>
            i === 0 ? (
              <VitalsPanel after={after} />
            ) : i === 1 ? (
              <ResourcesPanel after={after} />
            ) : (
              <RenderPanel after={after} />
            )
          }
        </AutoTabs>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Conversion and UX (the redesigned form really works)             */
/* ------------------------------------------------------------------ */
const JSTEPS = ["Arrive", "Choose", "Start", "Fill form", "Done"];
const JMAP = [1, 2, 3, 3, 3, 4, 4];
const PRESET = ["Alex Morgan", "alex@example.com", "northwind.example"];
const FIELDS = ["Name", "Email", "Website"];

function Conversion() {
  const [s, setPin, pinned] = usePinned(7, 1500, { still: 5 });
  const [vals, setVals] = useState(["", "", ""]);
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [hint, setHint] = useState("");
  const filled = vals.filter((v) => v.trim()).length;
  const step = pinned ? (done ? 5 : open ? (filled ? 3 : 2) : 0) : s;
  const j = JMAP[step];
  const shown = pinned ? vals : PRESET.map((p, k) => (step >= (k === 0 ? 2 : 3) ? p : ""));
  const isOpen = pinned ? open : step >= 2;
  const take = () => {
    if (!pinned) {
      setPin(0);
      setVals(["", "", ""]);
      setOpen(false);
      setDone(false);
    }
  };
  const reset = () => {
    setPin(null);
    setVals(["", "", ""]);
    setOpen(false);
    setDone(false);
    setHint("");
  };
  const submit = () => {
    take();
    if (!pinned) return;
    if (vals.every((v) => v.trim())) {
      setDone(true);
      setHint("");
    } else setHint("Fill all three fields to send.");
  };
  return (
    <Section
      id="conversion"
      title="Conversion and user experience optimization"
      intro="A clearer layout shortens the path from landing to enquiry. Use the redesigned form yourself: this is an illustration of the interaction, not measured business results."
    >
      <div className="cv">
        <figure className="cv__side">
          <figcaption>Before: 9 menu items, 6 form fields</figcaption>
          <Browser url="old-layout">
            <div className="cvb" aria-hidden="true">
              <div className="cvb__nav">
                {Array.from({ length: 9 }, (_, k) => (
                  <i key={k} />
                ))}
              </div>
              <div className="cvb__text">
                <i />
                <i />
                <i />
              </div>
              <div className="cvb__form">
                {Array.from({ length: 6 }, (_, k) => (
                  <i key={k} />
                ))}
              </div>
              <span className="cvb__cursor" />
            </div>
          </Browser>
        </figure>
        <figure className="cv__side">
          <figcaption>
            <span>After: 4 menu items, 3 form fields</span>
            {pinned && (
              <button type="button" onClick={reset}>
                Replay demo
              </button>
            )}
          </figcaption>
          <Browser url="new-layout">
            <div className="cva" onPointerDown={take}>
              <div className="cva__nav">
                <b>Northwind</b>
                <button type="button" tabIndex={-1} className={cx(!pinned && step === 0 && "hot")}>
                  Products
                </button>
                <button type="button" tabIndex={-1}>
                  Services
                </button>
                <button type="button" tabIndex={-1}>
                  About
                </button>
                <button type="button" tabIndex={-1}>
                  Contact
                </button>
              </div>
              <div className="cva__hero">
                <div>
                  <h4>Plan your redesign</h4>
                  <p>Tell us about your site in two minutes.</p>
                </div>
                <button
                  type="button"
                  className={cx(!pinned && step === 1 && "press")}
                  onClick={() => {
                    take();
                    setOpen(true);
                  }}
                >
                  Start a redesign
                </button>
              </div>
              <div className={cx("cva__form", isOpen && "is-open")}>
                {FIELDS.map((f, k) => (
                  <label key={f}>
                    <span>{f}</span>
                    <input
                      value={shown[k]}
                      readOnly={!pinned || !open}
                      onFocus={() => {
                        take();
                        setOpen(true);
                      }}
                      onChange={(e) => setVals((v) => v.map((x, q) => (q === k ? e.target.value : x)))}
                      aria-label={f}
                    />
                  </label>
                ))}
                <button type="button" className={cx("send", !pinned && step === 4 && "press")} onClick={submit}>
                  Send enquiry
                </button>
                {hint && <p className="cva__hint">{hint}</p>}
                <p className={cx("cva__ok", step >= 5 && "on")} role="status">
                  Thanks, we will be in touch.
                </p>
              </div>
            </div>
          </Browser>
          <ol className="cv__journey" aria-label="Visitor journey in the redesigned layout">
            {JSTEPS.map((x, k) => (
              <li key={x} className={cx(k < j && "done", k === j && "now")}>
                {x}
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. Process                                                          */
/* ------------------------------------------------------------------ */
const PROCESS = [
  { t: "Website Audit", d: "We review structure, content, design, speed and accessibility of your current site.", o: ["Audit notes", "Issue priorities"] },
  { t: "Research & Discovery", d: "We learn about your visitors, goals, competitors and content before proposing changes.", o: ["Goals summary", "Content inventory"] },
  { t: "UX Planning", d: "Pages, navigation and visitor paths are planned around the actions that matter.", o: ["Sitemap", "Page flows"] },
  { t: "Wireframing", d: "Low-fidelity layouts show structure and content order before any visual styling.", o: ["Page wireframes", "Layout review"] },
  { t: "UI Design", d: "Typography, colour and components are designed in line with your brand.", o: ["Visual design", "Component set"] },
  { t: "React Development", d: "Approved designs are built as reusable React components with organised SCSS.", o: ["Page templates", "Component library"] },
  { t: "Responsive Testing", d: "Layouts, navigation and forms are checked across screen sizes and browsers.", o: ["Device checks", "Fix list"] },
  { t: "Launch & Optimization", d: "We launch with redirects in place, then review speed and usability.", o: ["Launch checklist", "Follow-up review"] },
];

function Process() {
  const [lock, setLock] = useState(null);
  const [pick, setPick] = useState(null);
  const s = useCycle(8, 2600, { paused: lock !== null });
  const cur = pick ?? lock ?? s;
  const p = PROCESS[cur];
  return (
    <Section
      id="process"
      title="Our website redesign process"
      intro="Eight connected stages, from the first audit to launch and follow-up. Click a stage to hold it."
    >
      <ol className="proc">
        {PROCESS.map((x, k) => (
          <li key={x.t} className={cx(k < cur && "done", k === cur && "now")}>
            <button
              type="button"
              aria-current={k === cur ? "step" : undefined}
              onClick={() => setLock(lock === k ? null : k)}
              onMouseEnter={() => setPick(k)}
              onMouseLeave={() => setPick(null)}
              onFocus={() => setPick(k)}
              onBlur={() => setPick(null)}
            >
              <span className="proc__dot">{k < cur ? "\u2713" : k + 1}</span>
              <strong>{x.t}</strong>
            </button>
          </li>
        ))}
      </ol>
      <div className="proc__detail" key={cur}>
        <div>
          <h3>{p.t}</h3>
          <p>{p.d}</p>
        </div>
        <ul>
          {p.o.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. Live workspace                                                  */
/* ------------------------------------------------------------------ */
const COMPS = ["Button", "Card", "Navbar", "Form"];
const SW = ["#1E2347", "#3A4274", "#C4244F", "#F5A623"];
const TY = [
  ["Heading, 32 px, Bricolage Grotesque", "32px"],
  ["Subheading, 20 px, Bricolage Grotesque", "20px"],
  ["Body, 16 px, DM Sans", "16px"],
];

function Preview({ c, size }) {
  if (c === 0)
    return (
      <div className="pv pv--btn" style={{ fontSize: size }}>
        <span className="pv-b">Primary</span>
        <span className="pv-b pv-b--o">Secondary</span>
      </div>
    );
  if (c === 1)
    return (
      <div className="pv pv--card">
        <b />
        <i />
        <i />
      </div>
    );
  if (c === 2)
    return (
      <div className="pv pv--nav">
        <b>Logo</b>
        <span />
        <span />
        <span />
        <em>CTA</em>
      </div>
    );
  return (
    <div className="pv pv--form">
      <i />
      <i />
      <em>Send</em>
    </div>
  );
}

function DesignTab() {
  const [c, setC] = usePinned(4, 1500);
  const [sw, setSw] = usePinned(4, 1100);
  const [ty, setTy] = usePinned(3, 1700);
  return (
    <div className="ws" style={{ "--ac": SW[sw] }}>
      <ul className="ws__list" aria-label="Components">
        {COMPS.map((x, k) => (
          <li key={x}>
            <button type="button" className={k === c ? "on" : ""} aria-pressed={k === c} onClick={() => setC(k)}>
              {x}
            </button>
          </li>
        ))}
      </ul>
      <div className="ws__canvas">
        <div key={c} className="ws__swap" aria-hidden="true">
          <Preview c={c} size={TY[ty][1] === "32px" ? "15px" : TY[ty][1] === "20px" ? "13px" : "12px"} />
        </div>
      </div>
      <div className="ws__side">
        <div className="sw" role="group" aria-label="Colour selection">
          {SW.map((x, k) => (
            <button
              key={x}
              type="button"
              aria-label={"Accent colour " + x}
              aria-pressed={k === sw}
              className={k === sw ? "on" : ""}
              style={{ background: x }}
              onClick={() => setSw(k)}
            />
          ))}
        </div>
        <ul className="ty">
          {TY.map(([x], k) => (
            <li key={x}>
              <button type="button" className={k === ty ? "on" : ""} aria-pressed={k === ty} onClick={() => setTy(k)}>
                {x}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const LOGS = [
  "dev server ready",
  "compiled Header.jsx",
  "rendered <ServiceCard /> x3",
  "updated Hero.jsx, line 12",
  "applied 4 responsive breakpoints",
  "lint: no errors",
  "build ready",
];
function DevLog() {
  const n = useSequence(LOGS.length, 650);
  return (
    <ul className="ws__log" aria-label="Development log">
      {LOGS.slice(0, n).map((l) => (
        <li key={l}>{l}</li>
      ))}
      <li className="cur" aria-hidden="true" />
    </ul>
  );
}
function DevTab() {
  const [rk, setRk] = useState(0);
  const [bp, setBp] = usePinned(3, 1500);
  return (
    <div className="ws ws--dev">
      <div className="ws__col">
        <DevLog key={rk} />
        <button type="button" className="ws__btn" onClick={() => setRk(rk + 1)}>
          Run build again
        </button>
      </div>
      <div className="ws__canvas">
        <div className={`ws__frame bp${bp}`} aria-hidden="true">
          <div className="ap__head">
            <b>Logo</b>
            <span />
            <em>CTA</em>
          </div>
          <div className="ap__cards">
            {[0, 1, 2].map((k) => (
              <div key={k}>
                <b />
                <i />
              </div>
            ))}
          </div>
        </div>
        <Toggle label="Preview size" items={[[0, "Desktop"], [1, "Tablet"], [2, "Mobile"]]} value={bp} onPick={setBp} />
      </div>
    </div>
  );
}

const QA = [
  "Mobile layout at 390 px",
  "Tablet layout at 768 px",
  "Desktop layout at 1440 px",
  "Navigation links validated",
  "Keyboard focus order",
  "Colour contrast",
  "Heading structure",
  "UI consistency",
];
function QARun({ onRerun }) {
  const n = useSequence(QA.length, 650);
  const done = n >= QA.length;
  return (
    <div className="ws ws--qa">
      <ul className="qa" aria-label="Quality checks, simulated">
        {QA.map((q, k) => (
          <li key={q} className={cx(k < n && "pass", k === n && "run")}>
            <span aria-hidden="true">{k < n ? "\u2713" : ""}</span>
            {q}
          </li>
        ))}
      </ul>
      <div className="qa__final">
        <div className="bar">
          <i style={{ width: `${(n / QA.length) * 100}%` }} />
        </div>
        <p className={cx("qa__ok", done && "on")}>Approved for launch</p>
        <button type="button" className="ws__btn" onClick={onRerun}>
          Run checks again
        </button>
      </div>
    </div>
  );
}
function QATab() {
  const [rk, setRk] = useState(0);
  return <QARun key={rk} onRerun={() => setRk(rk + 1)} />;
}

function Workspace() {
  return (
    <Section
      id="workspace"
      title="Live website redesign workspace"
      intro="A look inside a redesign project: design, development and quality assurance running side by side. Everything here responds to clicks."
    >
      <AutoTabs
        label="Workspace views"
        tabs={["Design Workspace", "Development Workspace", "Quality Assurance"]}
        interval={10000}
        className="tabs--ws"
      >
        {(i) => (i === 0 ? <DesignTab /> : i === 1 ? <DevTab /> : <QATab />)}
      </AutoTabs>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 11. Why WellCreator                                                 */
/* ------------------------------------------------------------------ */
const WHY = [
  { k: "user", t: "User-focused design", d: "Layouts start from what visitors need to do, then work back to structure and content." },
  { k: "code", t: "Modern frontend development", d: "Clean React components and SCSS that your team can maintain." },
  { k: "resp", t: "Responsive-first approach", d: "Every screen size is designed deliberately, starting with mobile." },
  { k: "tree", t: "Clean architecture", d: "Organised files, reusable components and predictable styles." },
  { k: "perf", t: "Performance-conscious development", d: "Images, scripts and caching are considered from the first build." },
  { k: "brand", t: "Consistent branding", d: "One set of colours, type and components applied across every page." },
  { k: "grow", t: "Scalable digital experiences", d: "A component library that grows with new pages and features." },
];

function Why() {
  return (
    <Section id="why" title="Why choose WellCreator" intro="How we approach every redesign, shown rather than claimed.">
      <ul className="why">
        {WHY.map((w) => (
          <li key={w.k} className="why__card">
            <div className={`mini mini--${w.k}`} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <h3>{w.t}</h3>
            <p>{w.d}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 12. Plans (edit the PLANS constant to set real values)              */
/* ------------------------------------------------------------------ */
const PLANS = [
  {
    n: "Essential Redesign",
    f: "A focused refresh for smaller websites",
    price: "[Add price]",
    scope: ["Up to [X] key pages", "Refreshed layout and typography", "Responsive build for mobile, tablet and desktop"],
    deliver: ["Design direction", "Redesigned page templates", "Handover notes"],
    rev: "[X] revision rounds",
    support: "[X] days of post-launch support",
  },
  {
    n: "Professional Redesign",
    f: "A full redesign for growing business websites",
    price: "[Add price]",
    scope: ["Up to [X] pages and templates", "UX planning and wireframes", "React build with reusable components", "Performance-conscious setup"],
    deliver: ["Sitemap and wireframes", "Complete UI design", "Production-ready React and SCSS", "Responsive testing report"],
    rev: "[X] revision rounds",
    support: "[X] days of post-launch support",
  },
  {
    n: "Complete Website Revamp",
    f: "End-to-end modernization of larger or legacy sites",
    price: "[Add price]",
    scope: ["Full audit and content review", "Branding and visual refresh", "Legacy to modern frontend migration", "URL mapping and redirect planning"],
    deliver: ["Audit report", "Design system and component library", "Migrated, tested website", "Launch checklist"],
    rev: "[X] revision rounds",
    support: "[X] days of post-launch support, with optional ongoing plans",
  },
];

function Plans({ onPick, picked }) {
  return (
    <Section
      id="plans"
      title="Website redesign plans"
      intro="Pick the scope that fits. Final pricing, deliverables and timeline are confirmed in your project proposal."
    >
      <ul className="plans">
        {PLANS.map((p, k) => (
          <li key={p.n} className={cx("plan", k === 1 && "plan--mid", picked === p.n && "is-picked")}>
            <h3>{p.n}</h3>
            <p className="plan__for">{p.f}</p>
            <p className="plan__price">{p.price}</p>
            <h4>Scope</h4>
            <ul>
              {p.scope.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <h4>Deliverables</h4>
            <ul>
              {p.deliver.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <dl>
              <dt>Revisions</dt>
              <dd>{p.rev}</dd>
              <dt>Support</dt>
              <dd>{p.support}</dd>
            </dl>
            <button type="button" className="btn btn--primary" onClick={() => onPick(p.n)}>
              {picked === p.n ? "Selected: continue" : "Request this plan"}
            </button>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 13. FAQ                                                             */
/* ------------------------------------------------------------------ */
const FAQ = [
  ["What is website redesign?", "Website redesign rebuilds how your existing site looks, is organised and works, so it meets current design, usability and technical standards while still serving your business goals."],
  ["When should I redesign my website?", "Common signs are a dated look, poor mobile experience, slow loading, confusing navigation, a site that is hard to update, or branding that no longer matches your business."],
  ["Will my existing content be preserved?", "We start with a content audit. Existing copy, images and pages are kept where they still serve visitors, and we agree with you what is rewritten, merged or retired before design begins."],
  ["Can you redesign a WordPress website?", "Yes. We can redesign a WordPress site, or rebuild the frontend in React while keeping WordPress as the content source. The right route depends on your editing needs and budget, and we cover the options during the audit."],
  ["Will the new website be mobile responsive?", "Yes. Every redesign is designed and tested for mobile, tablet and desktop layouts."],
  ["Can you improve website performance?", "Yes. Image handling, code splitting and caching are part of the build, and we measure before and after. We do not promise specific scores because results depend on hosting, content and third-party scripts."],
  ["Will redesign affect SEO?", "It can if URLs, headings or content change without planning. We map existing URLs, set up redirects and keep important on-page content in place to reduce risk. No one can guarantee search rankings."],
  ["Can you modernize an existing React website?", "Yes. We can restructure components, tidy styling, improve accessibility and update the design of an existing React website without starting from zero."],
  ["Do you provide ongoing support?", "Yes. Support and maintenance options are available after launch, and the scope is set out in your plan or proposal."],
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faq" title="Frequently asked questions">
      <div className="faq">
        {FAQ.map(([q, a], k) => (
          <div key={q} className={cx("faq__item", open === k && "is-open")}>
            <h3>
              <button
                type="button"
                id={`faq-b${k}`}
                aria-expanded={open === k}
                aria-controls={`faq-p${k}`}
                onClick={() => setOpen(open === k ? -1 : k)}
              >
                {q}
                <span aria-hidden="true" />
              </button>
            </h3>
            <div className="faq__panel" id={`faq-p${k}`} role="region" aria-labelledby={`faq-b${k}`}>
              <p>{a}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 14. Final CTA and inquiry form                                      */
/* ------------------------------------------------------------------ */
const SERVICE_OPTIONS = [
  "Website UI/UX redesign",
  "Responsive website redesign",
  "React website modernization",
  "Performance optimization",
  "Landing page redesign",
  "Full website revamp",
];
const RELATED = [
  ["Web development", "/services/web-development"],
  ["UI/UX design", "/services/ui-ux-design"],
  ["SEO services", "/services/seo"],
  ["Website maintenance", "/services/website-maintenance"],
]; // TODO: point to real routes

function InquiryForm({ plan, onSubmit }) {
  const [v, setV] = useState({ name: "", email: "", website: "", service: SERVICE_OPTIONS[0], message: "" });
  const [err, setErr] = useState({});
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const x = {};
    if (!v.name.trim()) x.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = "Enter a valid email address.";
    if (v.message.trim().length < 10) x.message = "Tell us a little about your project (at least 10 characters).";
    setErr(x);
    if (Object.keys(x).length) {
      const first = document.getElementById(`wr-${Object.keys(x)[0]}`);
      if (first) first.focus();
      return;
    }
    setStatus("sending");
    try {
      if (onSubmit) await onSubmit({ ...v, plan });
      setStatus("sent");
    } catch (error) {
      setStatus("error");
    }
  };

  if (status === "sent")
    return (
      <div className="form form--done" role="status">
        <h3>Thanks, {v.name.split(" ")[0]}.</h3>
        <p>We have your project details and will reply to {v.email}.</p>
      </div>
    );

  const field = (k, label, props = {}) => (
    <div className={cx("form__f", err[k] && "has-err")}>
      <label htmlFor={`wr-${k}`}>{label}</label>
      <input
        id={`wr-${k}`}
        value={v[k]}
        onChange={set(k)}
        aria-invalid={!!err[k]}
        aria-describedby={err[k] ? `wr-${k}-e` : undefined}
        {...props}
      />
      {err[k] && (
        <span id={`wr-${k}-e`} className="form__e">
          {err[k]}
        </span>
      )}
    </div>
  );

  return (
    <form className="form" onSubmit={submit} noValidate aria-label="Website redesign project inquiry">
      {plan && <p className="form__plan">Selected plan: {plan}</p>}
      <div className="form__row">
        {field("name", "Your name", { autoComplete: "name" })}
        {field("email", "Email address", { type: "email", autoComplete: "email" })}
      </div>
      <div className="form__row">
        {field("website", "Current website (optional)", { type: "url", placeholder: "https://" })}
        <div className="form__f">
          <label htmlFor="wr-service">What do you need?</label>
          <select id="wr-service" value={v.service} onChange={set("service")}>
            {SERVICE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>
      <div className={cx("form__f", err.message && "has-err")}>
        <label htmlFor="wr-message">Project details</label>
        <textarea
          id="wr-message"
          rows="3"
          value={v.message}
          onChange={set("message")}
          aria-invalid={!!err.message}
          aria-describedby={err.message ? "wr-message-e" : undefined}
        />
        {err.message && (
          <span id="wr-message-e" className="form__e">
            {err.message}
          </span>
        )}
      </div>
      <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Start Your Website Redesign"}
      </button>
      {status === "error" && (
        <p className="form__e" role="alert">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}

function FinalCta({ plan, onSubmit }) {
  return (
    <Section id="start" className="wr-final">
      <div className="final">
        <div className="final__copy">
          <h2>Your Website Deserves a Better Digital Experience.</h2>
          <p>
            Transform your existing website into a modern, responsive and professionally designed
            digital experience with WellCreator.
          </p>
          <nav aria-label="Related services">
            <ul>
              {RELATED.map(([l, h]) => (
                <li key={l}>
                  <a href={h}>{l}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <InquiryForm plan={plan} onSubmit={onSubmit} />
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function WebsiteRedesign({ onInquirySubmit }) {
  useSeo();
  const reduced = useReducedMotion();
  const [plan, setPlan] = useState("");
  const pickPlan = (n) => {
    setPlan(n);
    const el = document.getElementById("start");
    if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };
  return (
    <MotionCtx.Provider value={reduced}>
      <main className="website-redesign" data-motion={reduced ? "reduced" : "full"}>
        <Hero />
        <BeforeAfter />
        <Services />
        <Studio />
        <Responsive />
        <Architecture />
        <Performance />
        <Conversion />
        <Process />
        <Workspace />
        <Why />
        <Plans onPick={pickPlan} picked={plan} />
        <Faq />
        <FinalCta plan={plan} onSubmit={onInquirySubmit} />
      </main>
    </MotionCtx.Provider>
  );
}