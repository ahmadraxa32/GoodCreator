import React, {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import "./UIUX.scss";

/* ==========================================================================
   Helpers / data
   ========================================================================== */

const ICONS = {
  arrow: "M5 12h14M12 5l7 7-7 7",
  plus: "M12 5v14M5 12h14",
  check: "M20 6 9 17l-5-5",
  left: "M15 18l-6-6 6-6",
  right: "M9 18l6-6-6-6",
  monitor: "M2 3h20v14H2zM8 21h8M12 17v4",
  laptop: "M4 5h16v10H4zM2 19h20",
  tablet: "M5 2h14v20H5zM11 18h2",
  phone: "M7 2h10v20H7zM11 18h2",
  layout: "M3 3h18v18H3zM3 9h18M9 9v12",
  type: "M4 7V4h16v3M9 20h6M12 4v16",
  cursor: "M3 3l7 18 2.5-7.5L20 11z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  layers: "M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  route: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15",
  compass: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16 8l-2 6-6 2 2-6z",
  chart: "M3 3v18h18M7 14l4-4 3 3 5-6",
  cart: "M6 6h15l-2 9H8zM6 6 5 2H2M9 20h.01M18 20h.01",
  pen: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  users:
    "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  eye: "M2 12s4-8 10-8 10 8 10 8-4 8-10 8-10-8-10-8zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  target:
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
};

const Icon = ({ name }) => (
  <i data-i={name}>
    {ICONS[name] && (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={ICONS[name]} />
      </svg>
    )}
  </i>
);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const DEFAULT_CARDS =
  "Fluid grids|Layouts that flex;Flexible media|Images that scale;Breakpoints|Smart changes";

function parseCards(raw) {
  return (raw || DEFAULT_CARDS).split(";").map((pair) => {
    const parts = pair.split("|");
    return { t: (parts[0] || "").trim(), d: (parts[1] || "").trim() };
  });
}

/** Re-mounts when `value` changes so the CSS "tick" animation replays. */
function Tick({ as: Tag = "span", value, className = "", ...rest }) {
  return (
    <Tag key={value} className={`${className} tick`.trim()} {...rest}>
      {value}
    </Tag>
  );
}

/* ---------- Shared hero/CTA stage cycle (1 → 2 → 3 → 1 …) ---------- */
const cycleStore = (() => {
  let stage = 3;
  let step = 1;
  let timer = null;
  const listeners = new Set();

  const start = () => {
    if (timer || prefersReducedMotion()) return;
    timer = window.setInterval(() => {
      step = (step % 3) + 1;
      stage = step;
      listeners.forEach((fn) => fn());
    }, 2400);
  };

  const stop = () => {
    window.clearInterval(timer);
    timer = null;
  };

  return {
    subscribe(fn) {
      listeners.add(fn);
      start();
      return () => {
        listeners.delete(fn);
        if (!listeners.size) stop();
      };
    },
    get: () => stage,
  };
})();

const useCycleStage = () =>
  useSyncExternalStore(cycleStore.subscribe, cycleStore.get, () => 3);

/* ---------- Mac-style preview window state ---------- */
function useWindowState() {
  const [state, setState] = useState("");
  const act = (action) =>
    setState((cur) => {
      if (action === "close") return "closed";
      if (action === "minimize") return cur === "minimized" ? "" : "minimized";
      if (action === "expand") return cur === "expanded" ? "" : "expanded";
      return ""; // restore
    });
  return [state ? ` is-${state}` : "", act];
}

function WsBar({ label, onAction }) {
  return (
    <div className="ws-bar">
      <div className="mac-controls" aria-label="Preview window controls">
        <button type="button" className="mac-dot mac-red" aria-label="Close preview" onClick={() => onAction("close")}>
          <span>×</span>
        </button>
        <button type="button" className="mac-dot mac-yellow" aria-label="Minimize preview" onClick={() => onAction("minimize")}>
          <span>−</span>
        </button>
        <button type="button" className="mac-dot mac-green" aria-label="Expand preview" onClick={() => onAction("expand")}>
          <span>↗</span>
        </button>
      </div>
      <em>{label}</em>
      <button className="mac-restore" type="button" onClick={() => onAction("restore")}>
        Reopen preview
      </button>
    </div>
  );
}

/* ==========================================================================
   Mock site (replaces the <template id="mockTpl"> + DOM cloning)
   ========================================================================== */

const NAV_LINKS = [
  ["Home", "Home"],
  ["Features", "Features"],
  ["About", "About"],
  ["Contact-us", "Contact Us"],
  ["Help", "Help"],
  ["Pricing", "Pricing"],
];

const DEFAULT_MOCK_CARDS = [
  ["Plan", "Organize tasks"],
  ["Track", "See progress"],
  ["Share", "Work together"],
];

function RsCard({ c }) {
  return c ? (
    <span>
      <b>{c.t}</b>
      {c.d}
    </span>
  ) : null;
}

function RsScene({ brand, title, text, btn, cta, cards }) {
  const c = parseCards(cards);
  return (
    <div className="rs" aria-hidden="true">
      <div className="rs-laptop">
        <div className="rs-lid">
          <div className="rs-screen">
            <div className="rs-site">
              <div className="rs-nav">
                <b>{brand}</b>
                <span>Home</span>
                <span>Work</span>
                <span>Pricing</span>
                <em className="rs-btn">{cta}</em>
              </div>
              <div className="rs-hero">
                <div className="rs-copy">
                  <span className="rs-eyebrow">Responsive design</span>
                  <b className="rs-h">{title}</b>
                  <span className="rs-p">{text}</span>
                  <em className="rs-btn">{btn}</em>
                </div>
                <div className="rs-pic" />
              </div>
              <div className="rs-row">
                <RsCard c={c[0]} />
                <RsCard c={c[1]} />
                <RsCard c={c[2]} />
              </div>
            </div>
          </div>
        </div>
        <div className="rs-base" />
      </div>

      <div className="rs-tablet">
        <div className="rs-screen">
          <div className="rs-site">
            <div className="rs-nav">
              <b>{brand}</b>
              <i className="rs-burger" />
            </div>
            <div className="rs-pic wide" />
            <div className="rs-copy">
              <b className="rs-h">{title}</b>
              <em className="rs-btn">{btn}</em>
            </div>
            <div className="rs-row two">
              <RsCard c={c[0]} />
              <RsCard c={c[1]} />
            </div>
          </div>
        </div>
      </div>

      <div className="rs-phone">
        <i className="rs-notch" />
        <div className="rs-screen">
          <div className="rs-site">
            <div className="rs-nav">
              <b>{brand}</b>
              <i className="rs-burger" />
            </div>
            <div className="rs-pic wide" />
            <div className="rs-copy">
              <b className="rs-h">{title}</b>
              <em className="rs-btn full">{btn}</em>
            </div>
            <div className="rs-tabbar">
              <i className="on" />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>

      <span className="rs-tag t-d">Desktop · 1440px</span>
      <span className="rs-tag t-t">Tablet · 768px</span>
      <span className="rs-tag t-m">Mobile · 375px</span>
    </div>
  );
}

const Mock = memo(function Mock({
  stage = 3,
  art,
  display = false,
  brand,
  title,
  text,
  btn,
  cta,
  cards,
}) {
  const [form, setForm] = useState({ open: false, signup: false });
  const [menu, setMenu] = useState(false);
  const [current, setCurrent] = useState(null);
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  const openForm = (signup) => setForm({ open: true, signup });
  const closeForm = () => setForm({ open: false, signup: false });

  const showToast = (message) => {
    setToast({ text: message, show: true });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(
      () => setToast((t) => ({ ...t, show: false })),
      2400
    );
  };

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  // Escape closes the form and the mobile menu
  useEffect(() => {
    if (!form.open && !menu) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        closeForm();
        setMenu(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [form.open, menu]);

  const cardData = cards
    ? parseCards(cards).map((c, i) => [
        c.t || DEFAULT_MOCK_CARDS[i][0],
        c.d || DEFAULT_MOCK_CARDS[i][1],
      ])
    : DEFAULT_MOCK_CARDS;

  const onNav = (key) => {
    setCurrent(key);
    setMenu(false);
    showToast(`${key} preview selected`);
  };

  return (
    <div data-mock data-stage={stage} data-art={art}>
      <div
        className={`mk${form.signup ? " is-signup" : ""}`}
        data-stage={stage}
        data-art={art}
        data-display={display ? "" : undefined}
      >
        <div className="mk-nav" data-brand={brand || undefined}>
          <div className={`mk-links${menu ? " open" : ""}`}>
            {NAV_LINKS.map(([key, label]) => (
              <button
                type="button"
                key={key}
                data-mock-nav={key}
                className={current === key ? "is-current" : undefined}
                onClick={() => onNav(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`mk-menu-toggle${menu ? " active" : ""}`}
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
          >
            <span />
            <span />
            <span />
          </button>

          <button
            type="button"
            className="mk-cta"
            onClick={display ? undefined : () => openForm(false)}
          >
            {cta || "Sign in"}
          </button>
        </div>

        <div className="mk-hero">
          <div className="mk-text">
            <h4 className="mk-h t">{title || "Plan your day, effortlessly"}</h4>
            <p className="mk-p t">{text || "A simple, clear way to manage tasks."}</p>
            <button
              type="button"
              className="mk-btn"
              onClick={display ? undefined : () => openForm(true)}
            >
              {btn || "Get Started"}
            </button>
          </div>

          <div className="mk-img">
            {art === "responsive" && (
              <RsScene
                brand={brand || "Orbit"}
                title={title || "One design, every screen"}
                text={text || "Layouts that flex from desktop to phone."}
                btn={btn || "See it adapt"}
                cta={cta || "Contact"}
                cards={cards}
              />
            )}
          </div>
        </div>

        <div className="mk-cards">
          {cardData.map(([t, d]) => (
            <div key={t}>
              <b className="t">{t}</b>
              <span className="t">{d}</span>
            </div>
          ))}
        </div>

        <div className={`mk-toast${toast.show ? " show" : ""}`}>{toast.text}</div>

        {!display && (
          <div
            className={`mk-overlay${form.open ? " is-open" : ""}`}
            aria-hidden={!form.open}
            onClick={(e) => e.target === e.currentTarget && closeForm()}
          >
            <div
              className="mk-form-card"
              role="dialog"
              aria-modal="true"
              aria-label="Sign in or create an account preview"
            >
              <button
                type="button"
                className="mk-form-close"
                aria-label="Close form"
                onClick={closeForm}
              >
                ×
              </button>

              <h3 className="mk-form-title">
                {form.signup ? "Create your account" : "Welcome back"}
              </h3>

              <p className="mk-form-desc">
                {form.signup
                  ? "A few details and your workspace is ready."
                  : "Sign in to continue to your workspace."}
              </p>

              <form className="mk-demo-form" noValidate onSubmit={(e) => e.preventDefault()}>
                <label className="mk-signup-only">
                  Your name
                  <input type="text" placeholder="Alex Morgan" disabled tabIndex={-1} autoComplete="off" />
                </label>
                <label>
                  Email
                  <input type="email" placeholder="you@example.com" disabled tabIndex={-1} autoComplete="off" />
                </label>
                <label>
                  Password
                  <input type="password" placeholder="••••••••" disabled tabIndex={-1} autoComplete="off" />
                </label>
                <button className="mk-form-submit" type="button" disabled tabIndex={-1} aria-disabled="true">
                  {form.signup ? "Create account" : "Sign in"}
                </button>
              </form>

              <div className="mk-form-switch">
                <span className="mk-switch-login">
                  New here?{" "}
                  <button type="button" className="mk-form-submit" onClick={() => openForm(!form.signup)}>
                    Create an account
                  </button>
                </span>
                <span className="mk-switch-signup">
                  Have an account?{" "}
                  <button type="button" className="mk-form-submit" onClick={() => openForm(!form.signup)}>
                    Sign in
                  </button>
                </span>
              </div>

              <small className="mk-demo-note">Preview only</small>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

/* ==========================================================================
   Sections
   ========================================================================== */

/* ---------- Hero ---------- */
function Hero() {
  const stage = useCycleStage();
  const wsRef = useRef(null);
  const [deskState, deskAct] = useWindowState();

  const canParallax = () =>
    !prefersReducedMotion() && window.matchMedia("(hover:hover)").matches;

  const onMove = (e) => {
    const ws = wsRef.current;
    if (!ws || !canParallax()) return;
    const r = ws.getBoundingClientRect();
    ws.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5) * 2);
    ws.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const onLeave = () => {
    const ws = wsRef.current;
    if (!ws) return;
    ws.style.setProperty("--mx", 0);
    ws.style.setProperty("--my", 0);
  };

  return (
    <section className="ux-hero" aria-labelledby="h-hero">
      <div className="ux-wrap ux-hero-grid">
        <div className="ux-reveal">
          <p className="ux-tag">UI/UX Design</p>
          <h1 id="h-hero">Designing Digital Experiences That Feel Effortless.</h1>
          <p className="ux-lead">
            Great design is more than how things look. It's about how they work, how people
            interact with them, and how effortlessly they solve problems. Wellcreator creates
            intuitive, engaging, and user-centered digital experiences that turn visitors into
            satisfied users.
          </p>
          <div className="ux-actions">
            <a className="ux-btn" href="/contact-us">
              Start Your Design Project <Icon name="arrow" />
            </a>
            <a className="ux-btn ux-btn-ghost" href="#showcase">
              Explore Our Work
            </a>
          </div>
        </div>

        <div
          className="ws ux-reveal"
          id="ws"
          ref={wsRef}
          aria-label="Interactive design workspace preview"
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <div className={`ws-desk${deskState}`}>
            <WsBar label="Design workspace" onAction={deskAct} />
            <Mock stage={stage} art="hero" />
          </div>

          <div className="ws-phone f2">
            <i className="ph-btn ph-silent" />
            <i className="ph-btn ph-vol-up" />
            <i className="ph-btn ph-vol-dn" />
            <i className="ph-btn ph-power" />
            <div className="ph-screen">
              <i className="ph-notch" />
              <Mock stage={stage} art="hero" />
            </div>
          </div>

          <div className="ws-chip pal f1">
            <i style={{ background: "#d61c4e" }} />
            <i style={{ background: "#293462" }} />
            <i style={{ background: "#fdeef2" }} />
            <i style={{ background: "#e2e5f0" }} />
          </div>

          <div className="ws-chip typ f3">
            <b>Aa</b>
            <span>Bricolage Grotesque</span>
            <b className="bd">Aa</b>
            <span>DM Sans</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- User journey simulator ---------- */
const JOURNEY = [
  { url: "orbit.com", mood: "Curious", clicks: "1", time: "0:08", friction: "Low", note: "A clear headline and one obvious action." },
  { url: "orbit.com/features", mood: "Interested", clicks: "2", time: "0:19", friction: "Low", note: "Scannable features help visitors self-select." },
  { url: "orbit.com/pricing", mood: "Weighing options", clicks: "3", time: "0:34", friction: "Medium", note: "Plans side by side make choosing feel easy." },
  { url: "orbit.com/signup", mood: "Delighted", clicks: "4", time: "0:52", friction: "Low", note: "Short form, instant feedback: done in seconds." },
];
const J_POINTS = [[10, 34], [43, 22], [77, 30], [110, 8]];
const J_FRAC = [0, 32, 64, 100];
const J_MS = 3400;
const J_LABELS = ["Land", "Explore", "Compare", "Sign up"];
const J_MAP = ["Home", "Features", "Pricing", "Sign up"];

function Journey() {
  const [idx, setIdx] = useState(0);
  const [clicked, setClicked] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [restart, setRestart] = useState(0);

  const rootRef = useRef(null);
  const screenRef = useRef(null);
  const cursorRef = useRef(null);
  const idxRef = useRef(0);
  const paused = useRef(false);
  const visible = useRef(false);
  const placed = useRef(false);
  idxRef.current = idx;

  const reduce = prefersReducedMotion();
  const data = JOURNEY[idx];

  const place = useCallback(() => {
    const root = rootRef.current;
    const screen = screenRef.current;
    const cursor = cursorRef.current;
    if (!root || !screen || !cursor || !root.offsetParent) return;

    const page = screen.querySelectorAll(".fj-page")[idxRef.current];
    const target = page && page.querySelector(".fj-target");
    if (!target) return;

    let x = 0;
    let y = 0;
    let node = target;
    while (node && node !== screen) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent;
    }

    const cx = x + target.offsetWidth * 0.6 - 2;
    const cy = y + target.offsetHeight * 0.6 - 1;

    if (!placed.current) cursor.style.transition = "none";
    cursor.style.setProperty("--cx", `${cx}px`);
    cursor.style.setProperty("--cy", `${cy}px`);
    if (!placed.current) {
      void cursor.offsetWidth;
      cursor.style.transition = "";
      placed.current = true;
    }
  }, []);

  // reposition the cursor + schedule the "click" for each step
  useEffect(() => {
    place();
    setClicked(false);
    setPressed(false);

    let t2;
    const t1 = window.setTimeout(() => {
      setClicked(true);
      setPressed(true);
      t2 = window.setTimeout(() => setPressed(false), 350);
    }, reduce ? 0 : 950);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [idx, place, reduce]);

  // autoplay
  useEffect(() => {
    if (reduce) return undefined;
    const id = window.setInterval(() => {
      const root = rootRef.current;
      if (paused.current || !visible.current || document.hidden || !root || !root.offsetParent) return;
      setIdx((i) => (i + 1) % JOURNEY.length);
    }, J_MS);
    return () => window.clearInterval(id);
  }, [reduce, restart]);

  // visibility + resize
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        visible.current = entries[0].isIntersecting;
        if (visible.current) place();
      });
      io.observe(root);
    } else {
      visible.current = true;
    }

    let ro;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(place);
      ro.observe(root);
    }

    window.addEventListener("resize", place);
    return () => {
      io && io.disconnect();
      ro && ro.disconnect();
      window.removeEventListener("resize", place);
    };
  }, [place]);

  const last = JOURNEY.length - 1;
  const tgt = (k, extra = "") =>
    `fj-target${pressed && idx === k ? " pressed" : ""}${extra}`;

  return (
    <div
      className="vis flow"
      data-p="ux"
      id="journey"
      ref={rootRef}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className="fj-head">
        <p className="fl-t">User journey</p>
        <span className="fj-live"><i />Live simulation</span>
      </div>

      <div className="fj-steps" style={{ "--fj-p": `${(idx / last) * 100}%` }}>
        <span className="fj-rail" />
        {J_LABELS.map((label, k) => (
          <button
            type="button"
            key={label}
            className={`fj-step${k === idx ? " is-on" : ""}${k < idx ? " is-done" : ""}`}
            aria-current={k === idx ? "step" : undefined}
            onClick={() => {
              setIdx(k);
              setRestart((r) => r + 1);
            }}
          >
            <b>{k + 1}</b>
            {label}
          </button>
        ))}
      </div>

      <div className="fj-stage">
        <div className="fj-screen" aria-hidden="true" ref={screenRef}>
          <div className="fj-bar">
            <i /><i /><i />
            <Tick className="fj-url" value={data.url} />
          </div>

          <div className="fj-pages">
            <div className={`fj-page${idx === 0 ? " is-on" : ""}`}>
              <div className="fj-nav">Orbit<i /><i /></div>
              <div className="fj-hd">Design that<br />just works</div>
              <div className="fj-tx">Plan, design and ship faster.</div>
              <span className={`fj-cta ${tgt(0)}`}>Get started</span>
            </div>

            <div className={`fj-page${idx === 1 ? " is-on" : ""}`}>
              <div className="fj-nav">Orbit<i /><i /></div>
              <div className="fj-hd">Everything you need</div>
              <div className="fj-tiles">
                <span className="fj-tile">Fast</span>
                <span className={`fj-tile ${tgt(1)}`}>Secure</span>
                <span className="fj-tile">Simple</span>
              </div>
            </div>

            <div className={`fj-page${idx === 2 ? " is-on" : ""}`}>
              <div className="fj-nav">Orbit<i /><i /></div>
              <div className="fj-hd">Pick your plan</div>
              <div className="fj-plans">
                <span className="fj-plan"><em>Starter</em><b>$9</b></span>
                <span className="fj-plan pro">
                  <em>Pro</em><b>$19</b>
                  <span className={`fj-cta ${tgt(2)}`}>Choose</span>
                </span>
              </div>
            </div>

            <div className={`fj-page${idx === 3 ? " is-on" : ""}${idx === last && clicked ? " is-ok" : ""}`}>
              <div className="fj-nav">Orbit<i /><i /></div>
              <div className="fj-hd">Create account</div>
              <div className="fj-field">you@email.com</div>
              <div className="fj-field">Password</div>
              <span className={`fj-cta full ${tgt(3)}`}>Sign up</span>
              <div className="fj-done">Welcome aboard!</div>
            </div>
          </div>

          <span className={`fj-cursor${clicked ? " click" : ""}`} ref={cursorRef} />
        </div>

        <div className="fj-side">
          <div className="fj-mood">
            <div className="fj-mood-top">
              <span>User mood</span>
              <Tick as="b" value={data.mood} />
            </div>
            <svg className="fj-curve" viewBox="0 0 120 44" aria-hidden="true">
              <path className="fj-base" d="M10 34L43 22L77 30L110 8" />
              <path
                className="fj-prog"
                pathLength="100"
                d="M10 34L43 22L77 30L110 8"
                style={{ strokeDashoffset: 100 - J_FRAC[idx] }}
              />
              {J_POINTS.map(([cx, cy]) => (
                <circle className="fj-node" key={cx} cx={cx} cy={cy} r="1.8" />
              ))}
              <g
                className="fj-dot"
                style={{ transform: `translate(${J_POINTS[idx][0]}px,${J_POINTS[idx][1]}px)` }}
              >
                <circle r="3.4" />
              </g>
            </svg>
          </div>

          <div className="fj-stats">
            <span className="fj-stat">Clicks<Tick as="b" value={data.clicks} /></span>
            <span className="fj-stat">Time<Tick as="b" value={data.time} /></span>
            <span className="fj-stat">
              Friction
              <Tick as="b" value={data.friction} className={data.friction === "Medium" ? "warn" : ""} />
            </span>
          </div>
        </div>
      </div>

      <div className="fl-map">
        {J_MAP.map((label, k) => (
          <React.Fragment key={label}>
            {k > 0 && <i />}
            <span className={k === idx ? "on" : k < idx ? "seen" : undefined}>{label}</span>
          </React.Fragment>
        ))}
      </div>

      <Tick as="p" className="fl-n" value={data.note} />
    </div>
  );
}

/* ---------- UI / UX toggle ---------- */
function Beyond() {
  const [view, setView] = useState("ui");

  return (
    <section className="ux-beyond" aria-labelledby="h-beyond" data-view={view} id="beyond">
      <div className="ux-wrap ux-beyond-grid">
        <div className="ux-reveal">
          <p className="ux-tag">Design that goes beyond appearance</p>
          <h2 id="h-beyond">Beautiful Interfaces. Meaningful Experiences.</h2>
          <p>UI shapes how a product looks. UX shapes how it works and feels. Great products need both.</p>

          <div className="ux-seg" role="group" aria-label="Choose UI or UX">
            <button type="button" aria-pressed={view === "ui"} onClick={() => setView("ui")}>
              UI Design
            </button>
            <button type="button" aria-pressed={view === "ux"} onClick={() => setView("ux")}>
              UX Design
            </button>
          </div>

          <div className="ux-pane-text" data-p="ui">
            <h3>User Interface Design</h3>
            <p>Focus on the visual experience.</p>
            <ul>
              <li><Icon name="layout" />Layout and Composition</li>
              <li><Icon name="type" />Typography and Color Systems</li>
              <li><Icon name="cursor" />Buttons and Interactive Elements</li>
              <li><Icon name="check" />Visual Consistency</li>
              <li><Icon name="phone" />Responsive Interfaces</li>
            </ul>
          </div>

          <div className="ux-pane-text" data-p="ux">
            <h3>User Experience Design</h3>
            <p>Focus on how users interact with the product.</p>
            <ul>
              <li><Icon name="search" />User Research</li>
              <li><Icon name="layers" />Information Architecture</li>
              <li><Icon name="route" />User Journeys</li>
              <li><Icon name="compass" />Navigation and Usability</li>
              <li><Icon name="cursor" />Interaction Design</li>
            </ul>
          </div>
        </div>

        <div className="ux-beyond-vis ux-reveal">
          <div className="vis" data-p="ui">
            <Mock stage={3} art="ux" />
          </div>
          <Journey />
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
const SERVICES = [
  ["monitor", "Website UI/UX Design", "Create modern, responsive, and user-friendly website experiences.", "s7"],
  ["phone", "Mobile App UI/UX Design", "Design intuitive mobile experiences for Android and iOS applications.", "s5"],
  ["chart", "SaaS Dashboard Design", "Build structured dashboards that simplify complex workflows and data.", "s4"],
  ["layout", "Web Application Design", "Design functional and visually consistent interfaces for web applications.", "s4"],
  ["cart", "E-commerce UI/UX Design", "Create shopping experiences that make product discovery and checkout effortless.", "s4"],
  ["pen", "Wireframing & Prototyping", "Transform ideas into structured layouts and interactive prototypes.", "s4"],
  ["search", "UX Research & Strategy", "Understand user behavior, identify pain points, and improve product usability.", "s4"],
  ["grid", "Design Systems", "Create reusable design components and consistent visual standards.", "s4"],
];

function Services() {
  return (
    <section className="ux-services" aria-labelledby="h-serv">
      <div className="ux-wrap">
        <h2 id="h-serv" className="ux-reveal">Our UI/UX Design Services</h2>
        <div className="ux-bento">
          {SERVICES.map(([icon, title, desc, size], i) => (
            <article className={`ux-reveal ${size}`} key={title}>
              <Icon name={icon} />
              <b>{String(i + 1).padStart(2, "0")}</b>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Process (scroll-driven) ---------- */
const PROCESS = [
  ["Discover", "Understand business objectives, target users, product requirements, and challenges."],
  ["Research", "Analyze user behavior, competitors, market expectations, and usability opportunities."],
  ["Define", "Establish user personas, information architecture, and user journey maps."],
  ["Wireframe", "Create low-fidelity layouts to organize content, structure, and functionality."],
  ["Visual Design", "Develop polished interfaces using typography, colors, spacing, and reusable components."],
  ["Prototype", "Transform static designs into interactive prototypes to test user flows."],
  ["Refine & Deliver", "Improve designs based on feedback and prepare organized design assets for development."],
];
const PROC_STAGE_MAP = [0, 0, 0, 1, 2, 3, 3];
const PROC_NAMES = ["Sketch", "Sketch", "Sketch", "Wireframe", "Visual design", "Prototype", "Final delivery"];

function Process() {
  const olRef = useRef(null);
  const [onKey, setOnKey] = useState("0".repeat(PROCESS.length));
  const [winState, winAct] = useWindowState();

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const ol = olRef.current;
      if (!ol) return;

      const trigger = window.innerHeight * 0.6;
      const key = Array.from(ol.children)
        .map((li) => (li.getBoundingClientRect().top < trigger ? "1" : "0"))
        .join("");
      setOnKey((prev) => (prev === key ? prev : key));

      const rect = ol.getBoundingClientRect();
      const pct = rect.height
        ? Math.min(100, Math.max(0, ((trigger - rect.top) / rect.height) * 100))
        : 0;
      ol.style.setProperty("--fill", `${pct}%`);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  const lastActive = Math.max(0, onKey.lastIndexOf("1"));

  return (
    <section className="ux-process" aria-labelledby="h-proc">
      <div className="ux-wrap ux-proc-grid">
        <div>
          <h2 id="h-proc" className="ux-reveal">From First Sketch to Final Experience</h2>
          <ol className="ux-steps" id="steps" ref={olRef}>
            {PROCESS.map(([title, desc], i) => (
              <li key={title} className={onKey[i] === "1" ? "on" : undefined}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className={`proc-vis ux-reveal${winState}`}>
          <WsBar label={PROC_NAMES[lastActive]} onAction={winAct} />
          <Mock stage={PROC_STAGE_MAP[lastActive] || 0} art="process" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Design stages (tabs) ---------- */
const STAGE_NOTES = {
  1: "Structure first: layout, hierarchy and content placement in simple black and white.",
  2: "Color, typography, imagery and polished components bring the structure to life.",
  3: "The finished, responsive interface with interactive states and feedback.",
};
const STAGE_NAMES = { 1: "Wireframe", 2: "Visual Design", 3: "Final Experience" };

function Stages() {
  const [stage, setStage] = useState(1);
  const tabRefs = useRef([]);
  const [winState, winAct] = useWindowState();

  const select = (index, focus) => {
    setStage(index + 1);
    if (focus && tabRefs.current[index]) tabRefs.current[index].focus();
  };

  const onKeyDown = (e, index) => {
    const n = 3;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (index + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (index + n - 1) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;

    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  };

  return (
    <section className="ux-stages" aria-labelledby="h-stage">
      <div className="ux-wrap ux-stage-grid">
        <div className="ux-reveal">
          <p className="ux-tag">From wireframe to reality</p>
          <h2 id="h-stage">See How Ideas Become Experiences</h2>

          <div className="ux-tabs" id="stageTabs" role="tablist" aria-label="Design stage">
            {[1, 2, 3].map((n, i) => (
              <button
                key={n}
                role="tab"
                ref={(el) => (tabRefs.current[i] = el)}
                aria-selected={stage === n}
                tabIndex={stage === n ? 0 : -1}
                onClick={() => select(i, false)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <b>{n}</b>
                {STAGE_NAMES[n]}
              </button>
            ))}
          </div>

          <p className="stage-note" aria-live="polite">{STAGE_NOTES[stage]}</p>
        </div>

        <div className="ux-reveal">
          <div className={`proc-vis big${winState}`}>
            <WsBar label={`Stage ${stage} · ${STAGE_NAMES[stage]}`} onAction={winAct} />
            <Mock stage={stage} art="stages" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Differentiators ---------- */
const PRINCIPLES = [
  ["users", <><mark>User-Centered</mark> Approach</>],
  ["layout", <><mark>Clean</mark> and Modern Interfaces</>],
  ["grid", <><mark>Consistent</mark> Design Systems</>],
  ["eye", <><mark>Accessibility-Focused</mark> Design</>],
  ["phone", <><mark>Responsive</mark> Experiences</>],
  ["target", <><mark>Conversion-Oriented</mark> Layouts</>],
  ["layers", <><mark>Scalable</mark> Design Components</>],
  ["search", <>Attention to <mark>Every Detail</mark></>],
];

function Differentiators() {
  return (
    <section className="ux-diff" aria-labelledby="h-diff">
      <div className="ux-wrap">
        <h2 id="h-diff" className="ux-reveal">What Makes Our Designs Different?</h2>
        <ul className="ux-principles">
          {PRINCIPLES.map(([icon, label], i) => (
            <li className="ux-reveal" key={i}>
              <Icon name={icon} />
              <h3>{label}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Showcase (slider) ---------- */
const SLIDES = [
  {
    h: "Business Websites",
    p: "Clear structure and strong first impressions.",
    body: (
      <>
        <div className="v-chrome"><i /><i /><i /><span>northwind.co</span></div>
        <div className="v-nav">
          <span className="v-logo">Northwind</span>
          <span className="v-links"><span>Home</span><span>Services</span><span>About</span></span>
          <span className="v-pill">Contact</span>
        </div>
        <div className="v-split">
          <div className="v-copy">
            <span className="v-eyebrow">Business consulting</span>
            <b className="v-title">Grow your business with confidence</b>
            <span className="v-sub">Strategy, design and growth with one trusted partner.</span>
            <span className="v-btn">Get a free quote</span>
          </div>
          <div className="v-photo" />
        </div>
        <div className="v-stats">
          <span><b>12k+</b>Clients</span>
          <span><b>98%</b>Retention</span>
          <span><b>24/7</b>Support</span>
        </div>
      </>
    ),
  },
  {
    h: "SaaS Platforms",
    p: "Onboarding and dashboards that guide users.",
    body: (
      <div className="v-app">
        <div className="v-side"><i className="on" /><i /><i /><i /></div>
        <div className="v-body">
          <div className="v-top"><b>Overview</b><span className="v-search">Search…</span><span className="v-avatar" /></div>
          <div className="v-kpis">
            <span>Revenue<b>$48.2k</b><small>+12%</small></span>
            <span>Users<b>3,420</b><small>+8%</small></span>
            <span>Churn<b>1.9%</b><small className="dn">-0.4%</small></span>
          </div>
          <div className="v-chart">
            <svg viewBox="0 0 120 40" preserveAspectRatio="none">
              <path d="M0 34C14 30 20 16 34 20S58 32 72 16 100 10 120 4V40H0Z" fill="rgba(214,28,78,.12)" stroke="none" />
              <path pathLength="140" vectorEffect="non-scaling-stroke" d="M0 34C14 30 20 16 34 20S58 32 72 16 100 10 120 4" fill="none" stroke="#d61c4e" />
            </svg>
          </div>
        </div>
      </div>
    ),
  },
  {
    h: "Mobile Applications",
    p: "Thumb-friendly flows for Android and iOS.",
    cls: " pv--soft",
    body: (
      <div className="v-phone">
        <div className="v-st"><span>9:41</span><span>5G</span></div>
        <b className="v-hi">Where to next, Sara?</b>
        <span className="v-field">Search destinations</span>
        <span className="v-dest d1"><b>Lisbon</b>from $420</span>
        <span className="v-dest d2"><b>Kyoto</b>from $780</span>
        <div className="v-tabbar"><i className="on" /><i /><i /><i /></div>
      </div>
    ),
  },
  {
    h: "E-commerce Stores",
    p: "Product discovery and a simple checkout.",
    body: (
      <>
        <div className="v-nav">
          <span className="v-logo">Atelier</span>
          <span className="v-links"><span>New</span><span>Men</span><span>Women</span></span>
          <span className="v-cart">Cart <b>2</b></span>
        </div>
        <div className="v-banner">
          <span><b>Summer Sale</b>Up to 40% off selected styles</span>
          <span className="v-pill">Shop now</span>
        </div>
        <div className="v-label">Best sellers</div>
        <div className="v-prods">
          <div className="v-prod"><span className="v-thumb t1" /><span>Linen Shirt</span><b>$48</b></div>
          <div className="v-prod"><span className="v-thumb t2" /><span>Denim Jacket</span><b>$92</b></div>
          <div className="v-prod"><span className="v-thumb t3" /><span>Canvas Tote</span><b>$29</b></div>
        </div>
      </>
    ),
  },
  {
    h: "Admin Dashboards",
    p: "Dense data made easy to scan.",
    body: (
      <div className="v-app">
        <div className="v-side"><i /><i className="on" /><i /><i /></div>
        <div className="v-body">
          <div className="v-top"><b>Orders</b><span className="v-pill">+ New</span></div>
          <div className="v-tbl">
            <div className="v-tr v-th"><span>Customer</span><span>Status</span><span>Total</span></div>
            <div className="v-tr"><span><i />Maya Khan</span><span><em className="v-chip ok">Paid</em></span><span>$320</span></div>
            <div className="v-tr"><span><i />Omar Sheikh</span><span><em className="v-chip wait">Pending</em></span><span>$148</span></div>
            <div className="v-tr"><span><i />Lina Park</span><span><em className="v-chip ok">Paid</em></span><span>$89</span></div>
            <div className="v-tr"><span><i />Ben Carter</span><span><em className="v-chip no">Refund</em></span><span>$210</span></div>
          </div>
        </div>
      </div>
    ),
  },
  {
    h: "Healthcare Applications",
    p: "Calm, accessible interfaces for sensitive tasks.",
    body: (
      <div className="v-pad">
        <div className="v-hd">
          <div><em>Good morning</em><b>Sara Ahmed</b></div>
          <span className="v-avatar" />
        </div>
        <div className="v-ecg">
          <div><em>Heart rate</em><b>72 bpm</b></div>
          <svg viewBox="0 0 120 30" preserveAspectRatio="none">
            <path pathLength="140" vectorEffect="non-scaling-stroke" d="M0 15H20L24 15 28 4 33 26 38 15H60L64 15 68 5 73 25 78 15H120" fill="none" stroke="#d61c4e" />
          </svg>
        </div>
        <div className="v-vitals">
          <span>Blood pressure<b>118/76</b></span>
          <span>SpO₂<b>98%</b></span>
          <span>Sleep<b>7h 20m</b></span>
        </div>
        <div className="v-appt">
          <span className="v-avatar" />
          <div><b>Dr. Hamza · Cardiology</b><em>Today · 4:30 PM</em></div>
          <span className="v-pill">Join</span>
        </div>
      </div>
    ),
  },
  {
    h: "Fintech Applications",
    p: "Trustworthy, readable financial data.",
    body: (
      <div className="v-pad">
        <div className="v-card">
          <em>Total balance</em>
          <b>$24,580.00</b>
          <svg viewBox="0 0 120 20" preserveAspectRatio="none">
            <path pathLength="140" vectorEffect="non-scaling-stroke" d="M0 16 12 12 24 14 36 8 48 11 60 5 72 9 84 3 96 6 108 2 120 4" fill="none" stroke="#fff" />
          </svg>
        </div>
        <div className="v-acts"><span>Send</span><span>Request</span><span>Top up</span></div>
        <div className="v-tx">
          <div className="v-txr"><i /><span><b>Spotify</b><em>Subscriptions</em></span><b>-$9.99</b></div>
          <div className="v-txr"><i className="in" /><span><b>Salary</b><em>Income</em></span><b className="plus">+$2,400</b></div>
          <div className="v-txr"><i /><span><b>Uber</b><em>Transport</em></span><b>-$14.20</b></div>
        </div>
      </div>
    ),
  },
  {
    h: "Enterprise Software",
    p: "Complex workflows, organized clearly.",
    body: (
      <>
        <div className="v-nav">
          <span className="v-logo">FlowOps</span>
          <span className="v-links"><span>Board</span><span>Reports</span><span>Team</span></span>
          <span className="v-avatars"><i /><i /><i /></span>
        </div>
        <div className="v-board">
          <div className="v-col">
            <em>To do</em>
            <span className="v-k"><b>Vendor audit</b><small>Legal</small></span>
            <span className="v-k"><b>Q4 forecast</b><small className="bl">Finance</small></span>
            <span className="v-k"><b>Onboarding SOP</b><small className="gr">HR</small></span>
          </div>
          <div className="v-col">
            <em>In progress</em>
            <span className="v-k"><b>Access review</b><small>IT</small><span className="v-bar" /></span>
            <span className="v-k"><b>Budget sign-off</b><small className="bl">Finance</small><span className="v-bar" /></span>
          </div>
          <div className="v-col">
            <em>Done</em>
            <span className="v-k"><b>Policy update</b><small className="gr">Legal</small></span>
            <span className="v-k"><b>Hiring plan</b><small className="gr">HR</small></span>
          </div>
        </div>
      </>
    ),
  },
  {
    h: "Landing Pages",
    p: "Focused layouts that guide visitors to act.",
    cls: " pv--glow",
    body: (
      <>
        <div className="v-nav">
          <span className="v-logo">Launchly</span>
          <span className="v-links"><span>Features</span><span>Pricing</span></span>
          <span className="v-pill">Log in</span>
        </div>
        <div className="v-center">
          <span className="v-eyebrow">New · Version 2.0</span>
          <b className="v-title lg">Ship your product faster</b>
          <span className="v-sub">The all-in-one workspace for modern teams.</span>
          <div className="v-capture"><span>you@company.com</span><span className="v-pill">Join free</span></div>
          <div className="v-proof">
            <span className="v-avatars"><i /><i /><i /></span>
            <span><span className="v-stars">★★★★★</span> 4.9 from 2,000+ teams</span>
          </div>
        </div>
      </>
    ),
  },
  {
    h: "Marketplace Platforms",
    p: "Listings, search and trust signals in balance.",
    body: (
      <>
        <div className="v-nav">
          <span className="v-logo">Bazaar</span>
          <span className="v-searchbar">Search 12,000+ listings</span>
          <span className="v-avatar" />
        </div>
        <div className="v-chips"><span className="on">All</span><span>Design</span><span>Dev</span><span>Writing</span></div>
        <div className="v-list">
          <div className="v-item"><span className="v-thumb t2" /><b>Logo design</b><em>★ 4.9 · Verified</em><b className="pr">from $45</b></div>
          <div className="v-item"><span className="v-thumb t1" /><b>Web build</b><em>★ 4.8 · Verified</em><b className="pr">from $220</b></div>
          <div className="v-item"><span className="v-thumb t3" /><b>Copywriting</b><em>★ 5.0 · Top rated</em><b className="pr">from $30</b></div>
        </div>
      </>
    ),
  },
];

const DOT_COUNT = 6;
const AUTOPLAY_MS = 3800;

function Showcase() {
  const viewRef = useRef(null);
  const galRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [maxShift, setMaxShift] = useState(0);
  const [restart, setRestart] = useState(0);
  const hovering = useRef(false);
  const maxRef = useRef(0);
  const startX = useRef(null);

  const measure = useCallback(() => {
    const view = viewRef.current;
    const cards = galRef.current ? galRef.current.querySelectorAll("li") : [];
    const last = cards[cards.length - 1];
    const m =
      view && last
        ? Math.max(0, last.offsetLeft + last.offsetWidth - view.clientWidth)
        : 0;
    maxRef.current = m;
    setMaxShift(m);
  }, []);

  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, [measure]);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const id = window.setInterval(() => {
      if (!hovering.current && !document.hidden && maxRef.current >= 2) {
        setCurrent((c) => (c + 1) % DOT_COUNT);
      }
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [restart]);

  const go = (i) => {
    setCurrent(((i % DOT_COUNT) + DOT_COUNT) % DOT_COUNT);
    setRestart((r) => r + 1);
  };

  const hoverProps = {
    onMouseEnter: () => (hovering.current = true),
    onMouseLeave: () => (hovering.current = false),
    onFocus: () => (hovering.current = true),
    onBlur: () => (hovering.current = false),
  };

  const x = -maxShift * (current / (DOT_COUNT - 1));

  return (
    <section className="ux-show" id="showcase" aria-labelledby="h-show">
      <div className="ux-wrap">
        <div className="ux-show-head ux-reveal">
          <div>
            <h2 id="h-show">Design for Every Digital Product</h2>
            <p className="ux-cap">Original illustrative interface concepts, not client work.</p>
          </div>
          <div className="ux-nav">
            <button type="button" aria-label="Previous" onClick={() => go(current - 1)}>
              <Icon name="left" />
            </button>
            <button type="button" aria-label="Next" onClick={() => go(current + 1)}>
              <Icon name="right" />
            </button>
          </div>
        </div>

        <div
          className="ux-gal-view"
          id="galView"
          ref={viewRef}
          {...hoverProps}
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const d = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(d) > 40) go(current + (d < 0 ? 1 : -1));
          }}
          onPointerCancel={() => (startX.current = null)}
        >
          <ul
            className="ux-gal"
            id="gallery"
            ref={galRef}
            tabIndex={0}
            aria-label="Product design concepts"
            style={{ transform: `translate3d(${x}px,0,0)` }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                go(current + 1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                go(current - 1);
              }
            }}
          >
            {SLIDES.map((s) => (
              <li key={s.h}>
                <div className={`pv${s.cls || ""}`} aria-hidden="true">
                  {s.body}
                </div>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="ux-dots"
          id="gDots"
          role="group"
          aria-label="Gallery navigation"
          hidden={maxShift < 2}
          {...hoverProps}
        >
          {Array.from({ length: DOT_COUNT }, (_, i) => (
            <button
              type="button"
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === current ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Toolkit ---------- */
// Put these files in your public/ folder (or import them as modules).
const BADGES = [
  "figma-color.svg",
  "adobe-photoshop-logo_svgstack_com_29091795083233.svg",
  "adobe-illustrator-logo_svgstack_com_7381795052849.svg",
  "adobe-xd-logo_svgstack_com_31591795052891.svg",
  "figma-color.svg",
  "framer-logo_svgstack_com_50311795053133.svg",
  "sketch-logo_svgstack_com_31351795053171.svg",
];

function Tools() {
  return (
    <section className="ux-tools" aria-labelledby="h-tools">
      <div className="ux-wrap ux-tools-row">
        <h2 id="h-tools" className="ux-reveal">Our Design Toolkit</h2>
        <ul className="ux-badges ux-reveal">
          {BADGES.map((src, i) => (
            <li key={i}><img src={src} alt="" /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Responsive design ---------- */
const getBand = () =>
  window.matchMedia("(max-width: 767px)").matches
    ? "mobile"
    : window.matchMedia("(min-width: 768px) and (max-width: 1024px)").matches
    ? "tablet"
    : "desktop";

function Responsive() {
  const stage = useCycleStage();
  const [mode, setMode] = useState("desktop");
  const manual = useRef(null); // { mode, band } once the user clicks a device

  useEffect(() => {
    const mqM = window.matchMedia("(max-width: 767px)");
    const mqT = window.matchMedia("(min-width: 768px) and (max-width: 1024px)");

    // Manual choice is kept while the viewport stays in the same band.
    const sync = () => {
      const band = getBand();
      if (manual.current && manual.current.band === band) {
        setMode(manual.current.mode);
      } else {
        manual.current = null;
        setMode(band);
      }
    };

    mqM.addEventListener("change", sync);
    mqT.addEventListener("change", sync);
    window.addEventListener("orientationchange", sync);
    sync();
    return () => {
      mqM.removeEventListener("change", sync);
      mqT.removeEventListener("change", sync);
      window.removeEventListener("orientationchange", sync);
    };
  }, []);

  const choose = (m) => {
    manual.current = { mode: m, band: getBand() };
    setMode(m);
  };

  const DEVICES = [
    ["desktop", "monitor", "Desktop"],
    ["tablet", "tablet", "Tablet"],
    ["mobile", "phone", "Mobile"],
  ];

  return (
    <section className="ux-resp" aria-labelledby="h-resp">
      <div className="ux-wrap">
        <div className="ux-resp-head ux-reveal">
          <div>
            <p className="ux-tag">Responsive design: every screen matters</p>
            <h2 id="h-resp">One Experience. Every Screen.</h2>
          </div>

          <div className="ux-devices" id="devices" role="group" aria-label="Preview device">
            {DEVICES.map(([w, icon, label]) => (
              <button type="button" key={w} aria-pressed={mode === w} data-w={w} onClick={() => choose(w)}>
                <Icon name={icon} />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="stage ux-reveal">
          <div className="frame" id="frame" data-w={mode}>
            <Mock
              display
              stage={stage}
              art="responsive"
              brand="Orbit"
              title="One design, every screen"
              text="Layouts that flex from desktop to phone."
              btn="See it adapt"
              cta="Contact"
              cards="Fluid grids|Layouts that flex;Flexible media|Images that scale;Breakpoints|Smart changes"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
const FAQ = [
  ["What is UI/UX design?", "It is the practice of designing how a digital product looks (UI) and how it works and feels to use (UX), so people can reach their goals easily."],
  ["What is the difference between UI and UX?", "UI covers the visual layer: layouts, typography, colors and components. UX covers the whole experience: research, structure, flows and usability. Strong products need both."],
  ["How long does a UI/UX design project take?", "It depends on scope, the number of screens and how much research is needed. We share a clear timeline after reviewing your requirements."],
  ["What is included in your UI/UX design services?", "Depending on the project: research, user flows, wireframes, visual design, interactive prototypes, design systems and organized files for development."],
  ["Do you provide wireframes and interactive prototypes?", "Yes. Wireframes organize structure first, and interactive prototypes let you and your users test flows before development starts."],
  ["Can you redesign an existing website or application?", "Yes. We review what you have, find usability and visual issues, and redesign it to better serve your users and business goals."],
  ["Do you create responsive designs for mobile and desktop?", "Yes. Every design is planned to work across desktop, laptop, tablet and mobile screens."],
  ["Which tools do you use for UI/UX design?", "We work with Figma, FigJam, Adobe Photoshop, Illustrator and XD, Framer and Sketch, choosing the right tools for each project."],
  ["Do you provide design files for developers?", "Yes. We deliver organized design files, assets and specifications so developers can build the interface accurately."],
];

function Faq() {
  const [open, setOpen] = useState(0); // first item open by default

  return (
    <section className="ux-faq" aria-labelledby="h-faq">
      <div className="ux-wrap ux-faq-grid">
        <h2 id="h-faq" className="ux-reveal">Frequently Asked Questions</h2>

        <div className="ux-acc ux-reveal" id="acc">
          {FAQ.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div className={`ux-item${isOpen ? " open" : ""}`} key={q}>
                <h3>
                  <button
                    type="button"
                    id={`q${i + 1}`}
                    aria-expanded={isOpen}
                    aria-controls={`a${i + 1}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    {q}
                    <Icon name="plus" />
                  </button>
                </h3>
                <div className="ux-a" id={`a${i + 1}`} role="region" aria-labelledby={`q${i + 1}`}>
                  <p>{a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
function Cta() {
  const stage = useCycleStage();

  return (
    <section className="ux-cta" aria-labelledby="h-cta">
      <div className="ux-wrap ux-cta-box ux-reveal">
        <div>
          <h2 id="h-cta">Your Next Great Digital Experience Starts Here.</h2>
          <p>
            Have an idea, an existing product, or a design that needs improvement? Let's create an
            experience your users will love.
          </p>
          <a className="ux-btn" href="/contact-us">
            Start Your Design Project <Icon name="arrow" />
          </a>
        </div>

        <div className="ux-mini" aria-hidden="true">
          <Mock stage={stage} art="cta" />
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   Page
   ========================================================================== */

export default function UIUXDesign() {
  const rootRef = useRef(null);

  // <title> + Google Fonts (move these into index.html if you prefer)
  useEffect(() => {
    document.title = "UI/UX Design | Wellcreator";

    const href =
      "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=DM+Sans:wght@400;500;600&display=swap";
    if (document.querySelector(`link[href="${href}"]`)) return undefined;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  // Scroll reveal for every .ux-reveal element
  useEffect(() => {
    const items = rootRef.current
      ? rootRef.current.querySelectorAll(".ux-reveal")
      : [];

    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      items.forEach((el) => el.classList.add("in"));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (!entry.isIntersecting) return;
          entry.target.style.transitionDelay = `${index * 45}ms`;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="ux" ref={rootRef}>
      <Hero />
      <Beyond />
      <Services />
      <Process />
      <Stages />
      <Differentiators />
      <Showcase />
      <Tools />
      <Responsive />
      <Faq />
      <Cta />
    </main>
  );
}