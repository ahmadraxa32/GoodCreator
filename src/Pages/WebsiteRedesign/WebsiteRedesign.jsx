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
      [
        'meta[name="description"]',
        "meta",
        { name: "description", content: SEO.description },
      ],
      [
        'link[rel="canonical"]',
        "link",
        { rel: "canonical", href: SEO.canonical },
      ],
      [
        'meta[property="og:type"]',
        "meta",
        { property: "og:type", content: "website" },
      ],
      [
        'meta[property="og:title"]',
        "meta",
        { property: "og:title", content: SEO.title },
      ],
      [
        'meta[property="og:description"]',
        "meta",
        { property: "og:description", content: SEO.description },
      ],
      [
        'meta[property="og:url"]',
        "meta",
        { property: "og:url", content: SEO.canonical },
      ],
      [
        'meta[property="og:image"]',
        "meta",
        { property: "og:image", content: SEO.ogImage },
      ],
      [
        'meta[name="twitter:card"]',
        "meta",
        { name: "twitter:card", content: "summary_large_image" },
      ],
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
      <div
        className="tabs__list"
        role="tablist"
        aria-label={label}
        onKeyDown={onKey}
      >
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
/* ------------------------------------------------------------------ */
function SiteMock({ stage, view = "desktop" }) {
  return (
    <div
      className="site"
      data-stage={stage}
      data-view={view}
      aria-hidden="true"
    >
      <header className="site__nav">
        <b className="site__logo">Northwind</b>
        <nav>
          <span>Home</span>
          <span>About Us</span>
          <span>Products</span>
          <span>Contact</span>
        </nav>
        <i className="site__burger" />
        <em className="site__cta">Get a quote</em>
      </header>
      <div className="site__hero">
        <div className="site__copy">
          <h4>Welcome to Northwind Supplies</h4>
          <p>
            We have provided quality products since 1998. Click below to view
            our catalogue.
          </p>
          <u className="site__link">Click here</u>
        </div>
        <div className="site__img" />
      </div>
      <div className="site__cards">
        {[0, 1, 2].map((k) => (
          <div key={k}>
            <b />
            <span />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Realistic phone mockup (hero + before/after)                        */
/* Scales with its own width through container units, so it stays      */
/* sharp at any size. legacy = old desktop layout squeezed onto mobile. */
/* ------------------------------------------------------------------ */
function PhoneMock({ legacy = false }) {
  return (
    <div
      className={cx("wr-phone", legacy && "wr-phone--legacy")}
      aria-hidden="true"
    >
      <div className="wr-phone__screen">
        <div className="wr-phone__status">
          <b>9:41</b>
          <span className="wr-phone__island" />
          <span className="wr-phone__icons">
            <i />
            <i />
            <i />
          </span>
        </div>
        {legacy ? (
          <div className="wr-phone__old">
            <div className="wr-phone__oldnav">
              <b>Northwind</b>
              <u>Home</u>
              <u>About Us</u>
              <u>Products</u>
              <u>Contact</u>
            </div>
            <h5>Welcome to Northwind Supplies</h5>
            <p>
              We have provided quality products since 1998. Click below to view
              our catalogue.
            </p>
            <u className="wr-phone__oldlink">Click here</u>
            <div className="wr-phone__oldrow">
              <i />
              <i />
              <i />
            </div>
            <div className="wr-phone__oldbox" />
            <span className="wr-phone__hbar" />
          </div>
        ) : (
          <>
            <div className="wr-phone__nav">
              <i className="wr-phone__burger" />
              <b>Northwind</b>
              <em />
            </div>
            <div className="wr-phone__view">
              <div className="wr-phone__scroll">
                <div className="wr-phone__hero">
                  <small>Website redesign</small>
                  <h4>Build with confidence</h4>
                  <p>Quality supplies, delivered to your site.</p>
                  <span className="wr-phone__btn">Get a quote</span>
                  <div className="wr-phone__img" />
                </div>
                <div className="wr-phone__cards">
                  {["Fixings", "Tools", "Safety"].map((t) => (
                    <div key={t}>
                      <b />
                      <strong>{t}</strong>
                      <i />
                    </div>
                  ))}
                </div>
                <div className="wr-phone__band">
                  <b>Ready to order?</b>
                  <span>Start</span>
                </div>
                <div className="wr-phone__foot">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
            <div className="wr-phone__tabs">
              <i className="is-on" />
              <i />
              <i />
              <i />
            </div>
          </>
        )}
        <span className="wr-phone__home" />
      </div>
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
  "Adapt for mobile",
];
const TRUST = [
  "Built in React and SCSS",
  "Responsive-first layouts",
  "Semantic, accessible markup",
  "SEO-aware planning",
];

function Hero() {
  const i = useCycle(7, 2000, { still: 6 });
  const stage = Math.min(i, 4);
  return (
    <Section id="hero" className="wr-hero">
      <div className="hero">
        <div className="hero__copy">
          <h1>
            Turn an outdated website into a modern, responsive digital
            experience
          </h1>
          <p>
            WellCreator redesigns existing business websites with clearer
            navigation, stronger typography and layouts that work on every
            screen, built with React and SCSS.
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
          <div className={cx("wr-hero__phone", stage >= 4 && "is-on")}>
            <PhoneMock />
          </div>
          <ol
            className="hero__steps"
            aria-label="Redesign steps shown in the live preview"
          >
            {HERO_STEPS.map((s, k) => (
              <li
                key={s}
                className={cx(k < stage && "done", k === stage && "now")}
              >
                {s}
              </li>
            ))}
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
  "Navigation",
  "Typography",
  "Spacing",
  "Cards",
  "Content order",
  "Responsive grid",
  "Buttons",
  "Hierarchy",
];

function BeforeAfter() {
  const i = useCycle(4, 3400, { still: 1 });
  const note = useCycle(8, 420);
  const after = i === 1 || i === 2;
  const edge = after ? 0 : 100;
  return (
    <Section
      id="transformation"
      title="See the same website before and after the redesign"
      intro="Content stays familiar. Navigation, typography, spacing and layout are rebuilt so visitors can scan, decide and act faster."
    >
      <div className="ba">
        <div className="ba__main">
          <Browser>
            <div className="ba__view">
              <SiteMock stage={0} />
              <div
                className="ba__after"
                style={{ clipPath: `inset(0 0 0 ${edge}%)` }}
              >
                <SiteMock stage={4} />
              </div>
              <span className="ba__handle" style={{ left: `${edge}%` }} />
            </div>
          </Browser>
          <p className="ba__tag">
            {after ? "After: modern redesign" : "Before: outdated layout"}
          </p>
        </div>
        <aside className="ba__side">
          <ul className="ba__notes" aria-label="What changes in the redesign">
            {NOTES.map((n, k) => (
              <li key={n} className={cx(after && k <= note && "on")}>
                {n}
              </li>
            ))}
          </ul>
          <div className="ba__phones">
            <figure>
              <PhoneMock legacy />
              <figcaption>Desktop layout squeezed onto mobile</figcaption>
            </figure>
            <figure>
              <PhoneMock />
              <figcaption>Layout rebuilt for mobile</figcaption>
            </figure>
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
  [
    [0, 0, 100, 26],
    [0, 30, 32, 70],
    [36, 30, 64, 32],
    [36, 66, 64, 34],
  ],
  [
    [0, 0, 28, 100],
    [32, 0, 68, 26],
    [32, 30, 34, 70],
    [70, 30, 30, 70],
  ],
];
const DStruct = () => {
  const i = useCycle(2, 1900);
  return (
    <div className="d d-struct">
      {LAYOUTS[i].map((b, k) => (
        <i
          key={k}
          style={{
            left: `${b[0]}%`,
            top: `${b[1]}%`,
            width: `${b[2]}%`,
            height: `${b[3]}%`,
          }}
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
      <span>
        {i ? "Clearer path to the action" : "Visitors drop off"} (illustration)
      </span>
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
const FONTS = [
  "Georgia, serif",
  '"Bricolage Grotesque", sans-serif',
  '"DM Sans", sans-serif',
];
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
  {
    t: "Website UI/UX Redesign",
    d: "Rework screens, flows and visual style around what visitors need to do.",
    D: DWire,
  },
  {
    t: "Website Structure & Layout Revamp",
    d: "Reorganise pages and content blocks so the important parts come first.",
    D: DStruct,
  },
  {
    t: "Responsive Website Redesign",
    d: "Layouts designed for phones, tablets and desktops, not shrunk to fit.",
    D: DResp,
  },
  {
    t: "Frontend Modernization",
    d: "Replace legacy markup and scripts with clean React components and SCSS.",
    D: DCode,
  },
  {
    t: "Website Speed Optimization",
    d: "Lighter images, split code and smarter caching for faster loading.",
    D: DSpeed,
  },
  {
    t: "Conversion-Focused Redesign",
    d: "Clearer calls to action and shorter forms that make the next step obvious.",
    D: DFunnel,
  },
  {
    t: "Navigation & User Experience Improvement",
    d: "Simpler menus and logical page paths that help visitors find things.",
    D: DNav,
  },
  {
    t: "Branding & Visual Refresh",
    d: "Update colour, type and imagery so the site matches your current brand.",
    D: DBrand,
  },
  {
    t: "Landing Page Redesign",
    d: "Focused single-purpose pages with one message and one main action.",
    D: DLand,
  },
  {
    t: "Legacy Website Modernization",
    d: "Move older sites to a maintainable modern stack in planned stages.",
    D: DLegacy,
  },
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
/* 4. UI/UX design studio                                              */
/* ------------------------------------------------------------------ */
const STUDIO_TABS = [
  "Wireframe",
  "Components",
  "Type and colour",
  "User journey",
];
const STUDIO_STAGE = ["wire", 3, 4, 4];
const TOKENS = [
  ["Brand navy", "#1E2347"],
  ["Primary navy", "#3A4274"],
  ["Accent pink", "#C4244F"],
  ["Highlight amber", "#F5A623"],
];
const JOURNEY = [
  ["Home", 30, 80],
  ["Services", 110, 40],
  ["Case study", 200, 70],
  ["Contact", 290, 35],
];

function StudioPanel({ i }) {
  if (i === 0)
    return (
      <div className="st st--grid">
        <h3>Layout composition</h3>
        <div className="st__cols" aria-hidden="true">
          {Array.from({ length: 12 }, (_, k) => (
            <i key={k} style={{ animationDelay: `${k * 0.06}s` }} />
          ))}
        </div>
        <ul className="st__list">
          <li>12-column grid with consistent gutters</li>
          <li>Content blocks ordered by visitor priority</li>
          <li>Spacing rhythm shared across every page</li>
        </ul>
      </div>
    );
  if (i === 1)
    return (
      <div className="st st--comp">
        <h3>Component design</h3>
        <div className="st__comps" aria-hidden="true">
          <button type="button" tabIndex={-1} className="c-btn">
            Primary action
          </button>
          <button type="button" tabIndex={-1} className="c-btn c-btn--ghost">
            Secondary
          </button>
          <span className="c-input">Email address</span>
          <span className="c-tag">New</span>
          <div className="c-card">
            <b />
            <i />
            <i />
          </div>
        </div>
        <p>
          Buttons, inputs, tags and cards are designed once and reused so the
          site stays consistent.
        </p>
      </div>
    );
  if (i === 2)
    return (
      <div className="st st--type">
        <h3>Typography and colour system</h3>
        <div className="st__type" aria-hidden="true">
          <b>Heading style</b>
          <span>Body copy stays readable at every size.</span>
        </div>
        <ul className="st__sw">
          {TOKENS.map(([n, c], k) => (
            <li key={n} style={{ animationDelay: `${k * 0.25}s` }}>
              <i style={{ background: c }} />
              <span>{n}</span>
              <code>{c}</code>
            </li>
          ))}
        </ul>
      </div>
    );
  return (
    <div className="st st--journey">
      <h3>User journey</h3>
      <svg
        viewBox="0 0 320 120"
        role="img"
        aria-label="Visitor path from Home to Services, then Case study, then Contact"
      >
        <path d="M30 80 L110 40 L200 70 L290 35" pathLength="1" />
        {JOURNEY.map(([n, x, y], k) => (
          <g key={n} style={{ animationDelay: `${k * 0.5}s` }}>
            <circle cx={x} cy={y} r="7" />
            <text x={x} y={y + 24} textAnchor="middle">
              {n}
            </text>
          </g>
        ))}
      </svg>
      <p>
        Every page has one clear next step, so visitors move from first visit to
        enquiry without detours.
      </p>
    </div>
  );
}

function Studio() {
  return (
    <Section
      id="studio"
      title="UI/UX design studio"
      intro="Watch a wireframe become a finished interface: layout, components, type and colour are decided in a clear order."
    >
      <AutoTabs
        label="Design studio steps"
        tabs={STUDIO_TABS}
        interval={6500}
        className="tabs--studio"
      >
        {(i) => (
          <div className="studio">
            <div className="studio__canvas">
              <Browser url="design-preview">
                <SiteMock stage={STUDIO_STAGE[i]} />
              </Browser>
            </div>
            <StudioPanel i={i} />
          </div>
        )}
      </AutoTabs>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Responsive simulator                                             */
/* ------------------------------------------------------------------ */
const DEVICES = [
  {
    k: "desktop",
    l: "Desktop",
    px: "1440 × 900",
    bp: "@media (min-width: 1280px)",
    n: "Full navigation bar with hover states and a three-column product grid.",
    tags: ["Full nav bar", "3 columns", "Hover states"],
  },
  {
    k: "laptop",
    l: "Laptop",
    px: "1280 × 800",
    bp: "@media (min-width: 1024px)",
    n: "Condensed navigation and tighter spacing keep key content above the fold.",
    tags: ["Condensed nav", "3 columns", "Tighter spacing"],
  },
  {
    k: "tablet",
    l: "Tablet",
    px: "768 × 1024",
    bp: "@media (min-width: 640px)",
    n: "The menu collapses into a drawer, the grid drops to two columns and buttons grow for touch.",
    tags: ["Menu drawer", "2 columns", "Touch targets"],
  },
  {
    k: "mobile",
    l: "Mobile",
    px: "390 × 844",
    bp: "base styles (mobile first)",
    n: "Single column, a drawer menu and a sticky call to action within thumb reach.",
    tags: ["Single column", "Sticky CTA", "Thumb-friendly"],
  },
];
const APP_NAV = ["Products", "Ranges", "Delivery", "Contact"];
const APP_RANGES = [
  "Fixings",
  "Tools",
  "Safety",
  "Packaging",
  "Plumbing",
  "Electrical",
];

/** One fluid website, laid out per device. Text scales with the screen width. */
function SiteApp({ device }) {
  return (
    <div className="wr-app" data-device={device}>
      <div className="wr-app__nav">
        <b className="wr-app__logo">Northwind</b>
        <nav>
          {APP_NAV.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </nav>
        <span className="wr-app__search" />
        <em className="wr-app__cta">Get a quote</em>
        <i className="wr-app__burger" />
      </div>
      <div className="wr-app__view">
        <div className="wr-app__scroll">
          <div className="wr-app__hero">
            <div className="wr-app__copy">
              <small>Website redesign</small>
              <h4>Build with confidence</h4>
              <p>Quality supplies, delivered to your site.</p>
              <div className="wr-app__btns">
                <span className="p">Get a quote</span>
                <span className="g">View catalogue</span>
              </div>
            </div>
            <div className="wr-app__img">
              <span>Request a quote</span>
            </div>
          </div>
          <div className="wr-app__pills">
            {["Tools", "Fixings", "Safety", "Packaging", "Delivery"].map(
              (t) => (
                <i key={t}>{t}</i>
              ),
            )}
          </div>
          <h5 className="wr-app__title">Product ranges</h5>
          <div className="wr-app__grid">
            {APP_RANGES.map((t) => (
              <div key={t}>
                <b />
                <strong>{t}</strong>
                <i />
                <i />
              </div>
            ))}
          </div>
          <div className="wr-app__band">
            <b>Ready to order?</b>
            <span>Get a quote</span>
          </div>
          <div className="wr-app__foot">
            {[0, 1, 2, 3].map((c) => (
              <div key={c}>
                <b />
                <i />
                <i />
                <i />
              </div>
            ))}
          </div>
        </div>
        <div className="wr-app__drawer">
          {APP_NAV.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <span className="wr-app__sticky">Get a quote</span>
      </div>
      <span className="wr-app__pointer" />
    </div>
  );
}

function Responsive() {
  const i = useCycle(4, 6000, { still: 0 });
  const [pick, setPick] = useState(null);
  const d = DEVICES[pick === null ? i : pick];
  return (
    <Section
      id="responsive"
      title="Responsive design simulator"
      intro="One website, four screen sizes. Navigation, grids and buttons are reorganised at each size so nothing is cramped or hidden."
    >
      <div className="wr-rsim">
        <div className="wr-rsim__stage">
          <div className="wr-rsim__inner">
            <div className="wr-rsim__device">
              <div className={`wr-dev wr-dev--${d.k}`} aria-hidden="true">
                <div className="wr-dev__chrome">
                  <i />
                  <i />
                  <i />
                  <span>northwind.example</span>
                </div>
                <div className="wr-dev__status">
                  <b>9:41</b>
                  <span className="wr-dev__island" />
                  <span className="wr-dev__icons">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="wr-dev__screen">
                  <SiteApp key={d.k} device={d.k} />
                </div>
                <span className="wr-dev__home" />
              </div>
              <div
                className={cx("wr-rsim__base", d.k === "laptop" && "is-on")}
                aria-hidden="true"
              />
            </div>
            <div className="wr-rsim__meta">
              <strong>{d.l}</strong>
              <b>{d.px}</b>
              <code>{d.bp}</code>
            </div>
          </div>
        </div>
        <ul className="wr-rsim__list" aria-label="Screen sizes">
          {DEVICES.map((x) => (
            <li key={x.k} className={x.k === d.k ? "on" : ""}>
              <button
                type="button"
                aria-current={x.k === d.k ? "true" : undefined}
                onMouseEnter={() => setPick(DEVICES.indexOf(x))}
                onMouseLeave={() => setPick(null)}
                onFocus={() => setPick(DEVICES.indexOf(x))}
                onBlur={() => setPick(null)}
              >
                <span className="wr-rsim__row">
                  <strong>{x.l}</strong>
                  <span>{x.px}</span>
                </span>
                <span className="wr-rsim__more">
                  <span>
                    <small>{x.n}</small>
                    <span className="wr-rsim__tags">
                      {x.tags.map((t) => (
                        <em key={t}>{t}</em>
                      ))}
                    </span>
                  </span>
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
const BREAKPOINTS = ["640", "768", "1024", "1280"];

function ArchPanel({ idx }) {
  const f = FILES[idx];
  const n = useTypewriter(f.c);
  const bp = useCycle(4, 1200);
  const r = n / f.c.length;
  const head = idx > 0 || r > 0.5;
  // filled: the card row now appears on every file once the header has rendered,
  // so the preview box is never left half empty
  const cards = idx > 0 || r > 0.75;
  const styled = idx === 2 && r > 0.5;
  return (
    <div className="arch">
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
        <div
          className={cx("arch__preview", styled && "is-styled")}
          aria-hidden="true"
        >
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
          <ul className="arch__bp" aria-label="Responsive breakpoints">
            {BREAKPOINTS.map((b, k) => (
              <li key={b} className={k === bp ? "on" : ""}>
                {b}px
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Architecture() {
  return (
    <Section
      id="architecture"
      title="Website architecture and frontend modernization"
      intro="Your site is rebuilt as reusable components with organised styles, so future changes are faster and safer."
    >
      <AutoTabs
        label="Code files"
        tabs={FILES.map((f) => f.n)}
        interval={8000}
        className="tabs--dark"
      >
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

function VitalsPanel() {
  const after = useCycle(2, 2800, { still: 1 }) === 1;
  return (
    <div className="perf">
      <div className="perf__gauges">
        <Gauge
          label="Largest Contentful Paint"
          unit="s"
          from={4.2}
          to={1.9}
          max={5}
          dec={1}
          after={after}
        />
        <Gauge
          label="Interaction to Next Paint"
          unit="ms"
          from={380}
          to={140}
          max={500}
          dec={0}
          after={after}
        />
        <Gauge
          label="Cumulative Layout Shift"
          unit=""
          from={0.24}
          to={0.04}
          max={0.3}
          dec={2}
          after={after}
        />
      </div>
      <p className="perf__state">
        {after ? "After optimisation" : "Before optimisation"}
      </p>
    </div>
  );
}

const RES = [
  ["Images", 1800, 620],
  ["JavaScript", 950, 410],
  ["CSS", 220, 90],
  ["Fonts", 300, 120],
];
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

function ResourcesPanel() {
  const after = useCycle(2, 2800, { still: 1 }) === 1;
  return (
    <div className="perf">
      <ul className="perf__bars">
        {RES.map(([l, a, b]) => (
          <ResBar key={l} label={l} from={a} to={b} after={after} />
        ))}
      </ul>
      <ul className="chips">
        <li className={cx(after && "on")}>Image optimisation</li>
        <li className={cx(after && "on")}>Code splitting</li>
        <li className={cx(after && "on")}>Asset caching</li>
      </ul>
    </div>
  );
}

const T_BEFORE = [0, 8, 24, 46, 72, 92];
const T_AFTER = [0, 34, 70, 92, 100, 100];
const CHUNKS = ["main.js", "vendor.js", "services.chunk.js", "images (lazy)"];
function RenderPanel() {
  const after = useCycle(2, 3000, { still: 1 }) === 1;
  const t = useAnimatedNumber(after ? 1 : 0, 1200);
  const n = useSequence(CHUNKS.length, 700);
  const pts = (arr) => arr.map((v, k) => `${20 + k * 56},${110 - v}`).join(" ");
  const cur = T_BEFORE.map((b, k) => b + (T_AFTER[k] - b) * t);
  return (
    <div className="perf perf--render">
      <svg
        viewBox="0 0 320 130"
        role="img"
        aria-label="Demo chart of mobile visual progress over time, before and after optimisation"
      >
        <line x1="20" y1="110" x2="300" y2="110" className="axis" />
        <polyline points={pts(T_BEFORE)} className="line line--before" />
        <polyline points={pts(cur)} className="line line--after" />
        <text x="20" y="124">
          0 s
        </text>
        <text x="300" y="124" textAnchor="end">
          5 s
        </text>
      </svg>
      <ul className="chips">
        {CHUNKS.map((c, k) => (
          <li key={c} className={cx(k < n && "on")}>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Performance() {
  return (
    <Section
      id="performance"
      title="Performance and technical optimization"
      intro="We build with loading speed in mind and report results with measured before and after figures. The dashboard below uses sample values only."
    >
      <div className="perfwrap">
        <p className="demo-note">
          <span className="demo-badge">DEMO DATA</span> Illustrative figures.
          They are not client results and not a promise of any specific
          improvement.
        </p>
        <AutoTabs
          label="Performance views"
          tabs={["Core Web Vitals", "Resources", "Rendering"]}
          interval={7500}
        >
          {(i) =>
            i === 0 ? (
              <VitalsPanel />
            ) : i === 1 ? (
              <ResourcesPanel />
            ) : (
              <RenderPanel />
            )
          }
        </AutoTabs>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Conversion and UX                                                */
/* ------------------------------------------------------------------ */
const JSTEPS = ["Arrive", "Choose", "Start", "Fill form", "Done"];
const JMAP = [1, 2, 3, 3, 3, 4, 4];

function Conversion() {
  const s = useCycle(7, 1500, { still: 5 });
  const j = JMAP[s];
  return (
    <Section
      id="conversion"
      title="Conversion and user experience optimization"
      intro="A clearer layout shortens the path from landing to enquiry. This is an illustration of the interaction, not measured business results."
    >
      <div className="cv">
        <figure className="cv__side cv__before">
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
        <figure className="cv__side cv__after">
          <figcaption>After: 4 menu items, 3 form fields</figcaption>
          <Browser url="new-layout">
            <div className="cva" data-step={s} aria-hidden="true">
              <div className="cva__nav">
                <b>Northwind</b>
                <span>Products</span>
                <span className={cx(s === 0 && "hot")}>Services</span>
                <span>About</span>
                <span>Contact</span>
              </div>
              <div className="cva__hero">
                <h4>Plan your redesign</h4>
                <p>Tell us about your site in two minutes.</p>
                <em className={cx(s === 1 && "press")}>Start a redesign</em>
              </div>
              <div className={cx("cva__form", s >= 2 && "is-open")}>
                <label>
                  <span>Name</span>
                  <i className={cx("val", s >= 2 && "on")}>Alex Morgan</i>
                </label>
                <label>
                  <span>Email</span>
                  <i className={cx("val", s >= 3 && "on")}>alex@example.com</i>
                </label>
                <label>
                  <span>Website</span>
                  <i className={cx("val", s >= 3 && "on")}>northwind.example</i>
                </label>
                <em className={cx("send", s === 4 && "press")}>Send enquiry</em>
              </div>
              <p className={cx("cva__ok", s >= 5 && "on")}>
                Thanks, we will be in touch.
              </p>
              <span className="cva__cursor" />
            </div>
          </Browser>
          <ol
            className="cv__journey"
            aria-label="Visitor journey in the redesigned layout"
          >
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
  {
    t: "Website Audit",
    d: "We review structure, content, design, speed and accessibility of your current site.",
    o: ["Audit notes", "Issue priorities"],
  },
  {
    t: "Research & Discovery",
    d: "We learn about your visitors, goals, competitors and content before proposing changes.",
    o: ["Goals summary", "Content inventory"],
  },
  {
    t: "UX Planning",
    d: "Pages, navigation and visitor paths are planned around the actions that matter.",
    o: ["Sitemap", "Page flows"],
  },
  {
    t: "Wireframing",
    d: "Low-fidelity layouts show structure and content order before any visual styling.",
    o: ["Page wireframes", "Layout review"],
  },
  {
    t: "UI Design",
    d: "Typography, colour and components are designed in line with your brand.",
    o: ["Visual design", "Component set"],
  },
  {
    t: "React Development",
    d: "Approved designs are built as reusable React components with organised SCSS.",
    o: ["Page templates", "Component library"],
  },
  {
    t: "Responsive Testing",
    d: "Layouts, navigation and forms are checked across screen sizes and browsers.",
    o: ["Device checks", "Fix list"],
  },
  {
    t: "Launch & Optimization",
    d: "We launch with redirects in place, then review speed and usability.",
    o: ["Launch checklist", "Follow-up review"],
  },
];

function Process() {
  const s = useCycle(8, 2600);
  const [pick, setPick] = useState(null);
  const cur = pick === null ? s : pick;
  const p = PROCESS[cur];
  return (
    <Section
      id="process"
      title="Our website redesign process"
      intro="Eight connected stages, from the first audit to launch and follow-up."
    >
      <ol className="proc">
        {PROCESS.map((x, k) => (
          <li key={x.t} className={cx(k < cur && "done", k === cur && "now")}>
            <button
              type="button"
              aria-current={k === cur ? "step" : undefined}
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
        <h3>{p.t}</h3>
        <p>{p.d}</p>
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
  "Heading, 32 px, Bricolage Grotesque",
  "Subheading, 20 px, Bricolage Grotesque",
  "Body, 16 px, DM Sans",
];

function Preview({ c }) {
  if (c === 0)
    return (
      <div className="pv pv--btn">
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
  const c = useCycle(4, 1500);
  const sw = useCycle(4, 1100);
  const ty = useCycle(3, 1700);
  return (
    <div className="ws" style={{ "--ac": SW[sw] }}>
      <ul className="ws__list" aria-label="Components">
        {COMPS.map((x, k) => (
          <li key={x} className={k === c ? "on" : ""}>
            {x}
          </li>
        ))}
      </ul>
      <div className="ws__canvas" aria-hidden="true">
        <div key={c} className="ws__swap">
          <Preview c={c} />
        </div>
      </div>
      <div className="ws__side">
        <div className="sw" aria-label="Colour selection">
          {SW.map((x, k) => (
            <i
              key={x}
              className={k === sw ? "on" : ""}
              style={{ background: x }}
            />
          ))}
        </div>
        <ul className="ty">
          {TY.map((x, k) => (
            <li key={x} className={k === ty ? "on" : ""}>
              {x}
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
function DevTab() {
  const n = useSequence(LOGS.length, 650);
  const bp = useCycle(3, 1500);
  return (
    <div className="ws ws--dev">
      <ul className="ws__log" aria-label="Development log">
        {LOGS.slice(0, n).map((l) => (
          <li key={l}>{l}</li>
        ))}
        <li className="cur" aria-hidden="true" />
      </ul>
      <div className="ws__canvas" aria-hidden="true">
        <div className={`ws__frame bp${bp}`}>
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
        <p>{["Desktop", "Tablet", "Mobile"][bp]} preview</p>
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
function QATab() {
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
      </div>
    </div>
  );
}

function Workspace() {
  return (
    <Section
      id="workspace"
      title="Live website redesign workspace"
      intro="A look inside a redesign project: design, development and quality assurance running side by side."
    >
      <AutoTabs
        label="Workspace views"
        tabs={[
          "Design Workspace",
          "Development Workspace",
          "Quality Assurance",
        ]}
        interval={8000}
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
  {
    k: "user",
    t: "User-focused design",
    d: "Layouts start from what visitors need to do, then work back to structure and content.",
  },
  {
    k: "code",
    t: "Modern frontend development",
    d: "Clean React components and SCSS that your team can maintain.",
  },
  {
    k: "resp",
    t: "Responsive-first approach",
    d: "Every screen size is designed deliberately, starting with mobile.",
  },
  {
    k: "tree",
    t: "Clean architecture",
    d: "Organised files, reusable components and predictable styles.",
  },
  {
    k: "perf",
    t: "Performance-conscious development",
    d: "Images, scripts and caching are considered from the first build.",
  },
  {
    k: "brand",
    t: "Consistent branding",
    d: "One set of colours, type and components applied across every page.",
  },
  {
    k: "grow",
    t: "Scalable digital experiences",
    d: "A component library that grows with new pages and features.",
  },
];

function Why() {
  return (
    <Section
      id="why"
      title="Why choose WellCreator"
      intro="How we approach every redesign, shown rather than claimed."
    >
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
    scope: [
      "Up to [X] key pages",
      "Refreshed layout and typography",
      "Responsive build for mobile, tablet and desktop",
    ],
    deliver: [
      "Design direction",
      "Redesigned page templates",
      "Handover notes",
    ],
    rev: "[X] revision rounds",
    support: "[X] days of post-launch support",
  },
  {
    n: "Professional Redesign",
    f: "A full redesign for growing business websites",
    price: "[Add price]",
    scope: [
      "Up to [X] pages and templates",
      "UX planning and wireframes",
      "React build with reusable components",
      "Performance-conscious setup",
    ],
    deliver: [
      "Sitemap and wireframes",
      "Complete UI design",
      "Production-ready React and SCSS",
      "Responsive testing report",
    ],
    rev: "[X] revision rounds",
    support: "[X] days of post-launch support",
  },
  {
    n: "Complete Website Revamp",
    f: "End-to-end modernization of larger or legacy sites",
    price: "[Add price]",
    scope: [
      "Full audit and content review",
      "Branding and visual refresh",
      "Legacy to modern frontend migration",
      "URL mapping and redirect planning",
    ],
    deliver: [
      "Audit report",
      "Design system and component library",
      "Migrated, tested website",
      "Launch checklist",
    ],
    rev: "[X] revision rounds",
    support: "[X] days of post-launch support, with optional ongoing plans",
  },
];

function Plans({ onPick }) {
  return (
    <Section
      id="plans"
      title="Website redesign plans"
      intro="Pick the scope that fits. Final pricing, deliverables and timeline are confirmed in your project proposal."
    >
      <ul className="plans">
        {PLANS.map((p, k) => (
          <li key={p.n} className={cx("plan", k === 1 && "plan--mid")}>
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
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onPick(p.n)}
            >
              Request this plan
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
  [
    "What is website redesign?",
    "Website redesign rebuilds how your existing site looks, is organised and works, so it meets current design, usability and technical standards while still serving your business goals.",
  ],
  [
    "When should I redesign my website?",
    "Common signs are a dated look, poor mobile experience, slow loading, confusing navigation, a site that is hard to update, or branding that no longer matches your business.",
  ],
  [
    "Will my existing content be preserved?",
    "We start with a content audit. Existing copy, images and pages are kept where they still serve visitors, and we agree with you what is rewritten, merged or retired before design begins.",
  ],
  [
    "Can you redesign a WordPress website?",
    "Yes. We can redesign a WordPress site, or rebuild the frontend in React while keeping WordPress as the content source. The right route depends on your editing needs and budget, and we cover the options during the audit.",
  ],
  [
    "Will the new website be mobile responsive?",
    "Yes. Every redesign is designed and tested for mobile, tablet and desktop layouts.",
  ],
  [
    "Can you improve website performance?",
    "Yes. Image handling, code splitting and caching are part of the build, and we measure before and after. We do not promise specific scores because results depend on hosting, content and third-party scripts.",
  ],
  [
    "Will redesign affect SEO?",
    "It can if URLs, headings or content change without planning. We map existing URLs, set up redirects and keep important on-page content in place to reduce risk. No one can guarantee search rankings.",
  ],
  [
    "Can you modernize an existing React website?",
    "Yes. We can restructure components, tidy styling, improve accessibility and update the design of an existing React website without starting from zero.",
  ],
  [
    "Do you provide ongoing support?",
    "Yes. Support and maintenance options are available after launch, and the scope is set out in your plan or proposal.",
  ],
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
            <div
              className="faq__panel"
              id={`faq-p${k}`}
              role="region"
              aria-labelledby={`faq-b${k}`}
            >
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
  const [v, setV] = useState({
    name: "",
    email: "",
    website: "",
    service: SERVICE_OPTIONS[0],
    message: "",
  });
  const [err, setErr] = useState({});
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const x = {};
    if (!v.name.trim()) x.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email))
      x.email = "Enter a valid email address.";
    if (v.message.trim().length < 10)
      x.message =
        "Tell us a little about your project (at least 10 characters).";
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
    <form
      className="form"
      onSubmit={submit}
      noValidate
      aria-label="Website redesign project inquiry"
    >
      {plan && <p className="form__plan">Selected plan: {plan}</p>}
      <div className="form__row">
        {field("name", "Your name", { autoComplete: "name" })}
        {field("email", "Email address", {
          type: "email",
          autoComplete: "email",
        })}
      </div>
      <div className="form__row">
        {field("website", "Current website (optional)", {
          type: "url",
          placeholder: "https://",
        })}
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
          rows="4"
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
      <button
        type="submit"
        className="btn btn--primary"
        disabled={status === "sending"}
      >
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
            Transform your existing website into a modern, responsive and
            professionally designed digital experience with WellCreator.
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
      <main
        className="website-redesign"
        data-motion={reduced ? "reduced" : "full"}
      >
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
        <Plans onPick={pickPlan} />
        <Faq />
        <FinalCta plan={plan} onSubmit={onInquirySubmit} />
      </main>
    </MotionCtx.Provider>
  );
}