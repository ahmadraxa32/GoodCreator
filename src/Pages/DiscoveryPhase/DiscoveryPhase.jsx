import React, { useEffect, useRef, useState } from "react";
import "./DiscoveryPhase.scss";

/* ---------- data (copy comes from the original page) ---------- */
const ICONS = {
  arrow: "M5 12h14M12 5l7 7-7 7",
  plus: "M12 5v14M5 12h14",
  check: "M20 6 9 17l-5-5",
  x: "M18 6 6 18M6 6l12 12",
  play: "M6 3l14 9-14 9z",
  pause: "M6 4h4v16H6zM14 4h4v16h-4z",
  bulb: "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  chart: "M3 3v18h18M7 14l4-4 3 3 5-6",
  target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  route: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  frame: "M3 3h18v18H3zM7 7h10v10H7z",
  coin: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  zap: "M13 2 3 14h9l-1 8 10-12h-9z",
  doc: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6",
  layers: "M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  refresh: "M21 12a9 9 0 0 0-15-6.7L3 8M3 3v5h5M3 12a9 9 0 0 0 15 6.7l3-2.7M21 21v-5h-5",
  building: "M4 21V3h10v18M14 9h6v12M8 7h2M8 11h2M8 15h2",
  phone: "M7 2h10v20H7zM11 18h2",
  server: "M2 3h20v7H2zM2 14h20v7H2zM6 6.5h.01M6 17.5h.01",
};

const STAGES = [
  { icon: "bulb", name: "Idea", text: "Capture your vision, goals and constraints." },
  { icon: "search", name: "Research", text: "Study the market, competitors and users." },
  { icon: "chart", name: "Analysis", text: "Turn findings into requirements and risks." },
  { icon: "target", name: "Strategy", text: "Prioritize features, scope and approach." },
  { icon: "route", name: "Roadmap", text: "Deliver a clear plan for development." },
];

const WHY = [
  { icon: "target", title: "Clear Business Objectives", text: "Align the product with measurable goals." },
  { icon: "users", title: "Better Understanding of Users", text: "Build around real needs and behavior." },
  { icon: "shield", title: "Reduced Development Risks", text: "Spot problems before code is written." },
  { icon: "frame", title: "Accurate Project Scope", text: "Define exactly what is in and what is not." },
  { icon: "coin", title: "Smarter Budget Planning", text: "Estimate from real requirements." },
  { icon: "zap", title: "Faster Development Decisions", text: "Start building with a clear plan." },
];

const DISCOVER = [
  { title: "Business Understanding", text: "Understand your business model, objectives, challenges, and long-term vision." },
  { title: "Market Research", text: "Analyze competitors, market opportunities, industry trends, and customer expectations." },
  { title: "User Research", text: "Identify target audiences, user behavior, needs, and pain points." },
  { title: "Product Requirements", text: "Define essential features, functionality, user roles, and business requirements." },
  { title: "Technical Feasibility", text: "Evaluate suitable technologies, architecture, integrations, and technical limitations." },
  { title: "Project Planning", text: "Establish priorities, timelines, estimated resources, and development milestones." },
];

const STEPS = [
  { title: "Initial Consultation", text: "Discuss your idea, business goals, expectations, and challenges." },
  { title: "Research & Analysis", text: "Study your market, competitors, target audience, and product opportunities." },
  { title: "Requirement Gathering", text: "Identify core functionalities, user journeys, and technical requirements." },
  { title: "Technical Assessment", text: "Determine the technology stack, architecture, integrations, and feasibility." },
  { title: "Strategy & Planning", text: "Define project scope, priorities, estimated budget, and development approach." },
  { title: "Final Roadmap", text: "Deliver a structured product roadmap that guides the next development stages." },
];

const DELIVERABLES = [
  { title: "Product Requirement Document (PRD)", desc: "Features, user roles and requirements in one shared reference for the whole team." },
  { title: "Business Requirement Analysis", desc: "Goals, stakeholders, constraints and the measures that define success." },
  { title: "User Personas", desc: "Profiles of your key audiences, their goals and frustrations." },
  { title: "Competitor Analysis", desc: "How competitors compare, and where your product can stand out." },
  { title: "User Journey Maps", desc: "The steps users take to reach their goals, and where friction appears." },
  { title: "Feature Prioritization", desc: "Features sorted into must-haves, nice-to-haves and later phases." },
  { title: "Technical Architecture Recommendations", desc: "Recommended system structure, integrations and data flow." },
  { title: "Technology Stack Recommendations", desc: "Suggested technologies for your product, with the reasoning behind them." },
  { title: "Project Scope and Estimates", desc: "What is included in the build, with estimated time and effort." },
  { title: "Development Roadmap", desc: "Phased milestones that guide the next stages of development." },
];

const CHANGES = [
  ["Unclear project requirements", "Clearly defined requirements"],
  ["Undefined target audience", "Identified target users"],
  ["Uncertain development costs", "Better cost estimation"],
  ["Unplanned features", "Prioritized features"],
  ["Technical uncertainties", "Evaluated technical solutions"],
  ["No structured roadmap", "Actionable development roadmap"],
];

const WHO = [
  { icon: "bulb", title: "Startups with New Ideas", text: "Validate before you invest." },
  { icon: "layers", title: "Businesses Building SaaS Products", text: "Plan features, tiers and scale." },
  { icon: "refresh", title: "Companies Modernizing Existing Software", text: "Know what to keep, change and retire." },
  { icon: "building", title: "Enterprises Planning Digital Transformation", text: "Align teams, systems and goals." },
  { icon: "phone", title: "Businesses Developing Mobile Applications", text: "Define platforms and user flows." },
  { icon: "server", title: "Organizations Rebuilding Legacy Systems", text: "Reduce risk before migration." },
];

const FAQS = [
  ["What is the discovery phase in software development?", "It is the planning stage before development, where we research your market and users, define requirements, assess technology and produce a roadmap."],
  ["Why is discovery important before development?", "It reduces risk, prevents costly rework and gives you a clear scope, so every development decision rests on evidence instead of assumptions."],
  ["How long does the discovery phase take?", "It depends on the size and complexity of your product. Most discovery phases take a few weeks, and we confirm the timeline after our first consultation."],
  ["What information do I need to provide?", "Share your idea, business goals, target users and any existing documents or systems. A rough concept is enough, and we help with the rest."],
  ["What deliverables will I receive?", "You receive a PRD, requirement analysis, personas, competitor analysis, journey maps, feature priorities, technical recommendations, estimates and a development roadmap."],
  ["Does the discovery phase include UI/UX design?", "Discovery covers user research and journey mapping. Detailed interface design usually follows in the design stage, and we can plan it with you."],
  ["Can project requirements change after discovery?", "Yes. Discovery gives you a strong baseline, and changes can be reviewed and prioritized as your product and market evolve."],
  ["What happens after the discovery phase?", "You take the roadmap and deliverables forward. You can continue with WellCreator into design and development, or use them with any team you choose."],
];

/* ---------- helpers ---------- */
const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Icon({ name }) {
  return (
    <span className="db-ico" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d={ICONS[name]} /></svg>
    </span>
  );
}

// true only while the element is on screen: simulations pause off-screen
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) { setVis(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, vis];
}

function useTick(fn, ms, active) {
  const saved = useRef(fn);
  saved.current = fn;
  useEffect(() => {
    if (!active || reduceMotion()) return undefined;
    const id = setInterval(() => saved.current(), ms);
    return () => clearInterval(id);
  }, [ms, active]);
}

function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const [ref, vis] = useInView(0.1);
  const [seen, setSeen] = useState(false);
  useEffect(() => { if (vis) setSeen(true); }, [vis]);
  return (
    <Tag ref={ref} className={`db-reveal${seen ? " in" : ""}${className ? " " + className : ""}`} {...rest}>
      {children}
    </Tag>
  );
}

function Sheet({ no, tag, id, children }) {
  return (
    <Reveal className="db-sheet">
      <span className="db-sheet__no">{no}</span>
      <div><p className="db-sheet__tag">{tag}</p><h2 id={id}>{children}</h2></div>
    </Reveal>
  );
}

/* ---------- 1. hero: a blueprint that draws itself, panel by panel ---------- */
function Blueprint() {
  const [ref, vis] = useInView(0.3);
  const [stage, setStage] = useState(0); // 0-4 build the drawing, 5 = stamped "ready"
  const [auto, setAuto] = useState(true);
  useTick(() => setStage((s) => (s + 1) % 6), 1700, vis && auto);
  const cur = Math.min(stage, 4);
  const panel = (i) => `db-panel${stage >= i ? " is-on" : ""}${cur === i && stage < 5 ? " is-now" : ""}`;

  return (
    <div className="db-canvas" ref={ref}>
      <div className="db-canvas__bar">
        <span>blueprint.live</span>
        <b className={auto ? "is-live" : ""}>{auto ? "LIVE" : "PAUSED"}</b>
      </div>

      <div className="db-canvas__grid" aria-hidden="true">
        <div className={`${panel(0)} p-vision`}>
          <p className="db-panel__t">Vision</p>
          <u /><u /><u className="short" />
        </div>
        <div className={`${panel(1)} p-users`}>
          <p className="db-panel__t">Users</p>
          <div className="db-avatars"><i /><i /><i /></div>
        </div>
        <div className={`${panel(2)} p-find`}>
          <p className="db-panel__t">Findings</p>
          <div className="db-bars"><u style={{ "--h": "45%" }} /><u style={{ "--h": "75%" }} /><u style={{ "--h": "55%" }} /><u style={{ "--h": "90%" }} /></div>
        </div>
        <div className={`${panel(3)} p-prio`}>
          <p className="db-panel__t">Priorities</p>
          <ul><li><Icon name="check" />Must have</li><li><Icon name="check" />Should have</li><li><Icon name="check" />Later</li></ul>
        </div>
        <div className={`${panel(4)} p-road`}>
          <p className="db-panel__t">Roadmap</p>
          <div className="db-track"><span /><i /><i /><i /><i /></div>
        </div>
        <div className={`db-stamp${stage === 5 ? " is-on" : ""}`}>Roadmap ready</div>
      </div>

      <p className="db-canvas__text" aria-live="polite">{STAGES[cur].text}</p>

      <div className="db-canvas__ctrl">
        <div className="db-chips" role="group" aria-label="Discovery stages">
          {STAGES.map((s, i) => (
            <button key={s.name} type="button" className={`${i === cur ? "is-on" : ""}${i < cur ? " is-done" : ""}`} aria-pressed={i === cur} onClick={() => { setAuto(false); setStage(i); }}>
              <Icon name={s.icon} /><span>{s.name}</span>
            </button>
          ))}
        </div>
        <button type="button" className="db-round" aria-label={auto ? "Pause simulation" : "Play simulation"} onClick={() => setAuto((a) => !a)}>
          <Icon name={auto ? "pause" : "play"} />
        </button>
      </div>
    </div>
  );
}

/* ---------- 2. why: decision board, benefits move from Unclear to Decided ---------- */
function Board() {
  const [ref, vis] = useInView(0.25);
  const [step, setStep] = useState(0);
  const total = WHY.length + 4;
  useTick(() => setStep((s) => (s + 1) % (total + 2)), 900, vis);
  const colOf = (i) => Math.max(0, Math.min(2, step - i));
  const cols = [
    { name: "Unclear", note: "Open questions" },
    { name: "In discovery", note: "Being researched" },
    { name: "Decided", note: "Ready to build" },
  ];
  return (
    <div className="db-board" ref={ref}>
      {cols.map((c, ci) => {
        const items = WHY.filter((_, i) => colOf(i) === ci);
        return (
          <section className={`db-col db-col--${ci}`} key={c.name} aria-label={c.name}>
            <header><b>{c.name}</b><span>{items.length}</span></header>
            <ul>
              {items.map((w) => (
                <li key={w.title} className="db-k">
                  <Icon name={ci === 2 ? "check" : w.icon} />
                  <span><b>{w.title}</b><em>{w.text}</em></span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

/* ---------- 3. what we discover: radar sweep ---------- */
const BLIPS = DISCOVER.map((_, i) => {
  const a = ((i * 60 - 25) * Math.PI) / 180;
  const r = 40 + (i % 3) * 18;
  return { x: 100 + r * Math.sin(a), y: 100 - r * Math.cos(a) };
});

function Radar() {
  const [ref, vis] = useInView(0.25);
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  useTick(() => setOn((v) => (v + 1) % DISCOVER.length), 2000, vis && !hold);
  return (
    <div className="db-radar" ref={ref} onMouseLeave={() => setHold(false)}>
      <svg className={`db-radar__svg${vis ? " is-live" : ""}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="db-sweep-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d61c4e" stopOpacity="0" />
            <stop offset="1" stopColor="#d61c4e" stopOpacity=".35" />
          </linearGradient>
        </defs>
        <circle className="r" cx="100" cy="100" r="92" /><circle className="r" cx="100" cy="100" r="62" /><circle className="r" cx="100" cy="100" r="32" />
        <path className="r" d="M100 8v184M8 100h184" />
        <g className="db-sweep"><path d="M100 100V8A92 92 0 0 1 165 35z" fill="url(#db-sweep-grad)" /></g>
        {BLIPS.map((b, i) => (
          <g key={i} className={`blip${i === on ? " is-on" : ""}`}>
            <circle className="halo" cx={b.x} cy={b.y} r="9" /><circle className="dot" cx={b.x} cy={b.y} r="4" />
          </g>
        ))}
        <circle className="core" cx="100" cy="100" r="5" />
      </svg>
      <ol className="db-radar__list">
        {DISCOVER.map((d, i) => (
          <li key={d.title}>
            <button type="button" className={i === on ? "is-on" : ""} aria-expanded={i === on} onClick={() => { setHold(true); setOn(i); }} onFocus={() => { setHold(true); setOn(i); }} onBlur={() => setHold(false)}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <span><strong>{d.title}</strong>{i === on && <em>{d.text}</em>}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- 4. process: gantt that plays itself ---------- */
function Gantt() {
  const [ref, vis] = useInView(0.25);
  const [now, setNow] = useState(0); // 0-5 running, 6 = all done, 7 = pause
  const [play, setPlay] = useState(true);
  useTick(() => setNow((v) => (v + 1) % 8), 1900, vis && play);
  const cur = Math.min(now, 5);
  return (
    <div ref={ref}>
      <ol className="db-gantt">
        {STEPS.map((s, i) => {
          const st = now > i ? "is-done" : now === i ? "is-run" : "";
          return (
            <li key={s.title} className={st}>
              <button type="button" onClick={() => { setPlay(false); setNow(i); }} aria-current={now === i ? "step" : undefined}>
                <b>{String(i + 1).padStart(2, "0")}</b><span>{s.title}</span>
              </button>
              <div className="db-gantt__track"><u style={{ left: `${i * 12}%`, width: "28%" }}><i /></u></div>
            </li>
          );
        })}
      </ol>
      <div className="db-callout" aria-live="polite">
        <div key={cur}><b>Step {cur + 1} of {STEPS.length}</b><p>{STEPS[cur].text}</p></div>
        <button type="button" className="db-btn db-btn--ghost" onClick={() => setPlay((p) => !p)}>
          <Icon name={play ? "pause" : "play"} />{play ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}

/* ---------- 5. deliverables: files being produced, with a progress ring ---------- */
function Files() {
  const [ref, vis] = useInView(0.25);
  const [done, setDone] = useState(0);
  const [sel, setSel] = useState(null);
  const total = DELIVERABLES.length;
  useTick(() => setDone((d) => (d >= total + 2 ? 0 : d + 1)), 850, vis);
  const n = Math.min(done, total);
  const shown = sel === null ? Math.min(done, total - 1) : sel;
  const C = 2 * Math.PI * 34;
  return (
    <div ref={ref}>
      <div className="db-files">
        <div className="db-ring" role="img" aria-label={`${n} of ${total} deliverables generated`}>
          <svg viewBox="0 0 80 80"><circle className="bg" cx="40" cy="40" r="34" /><circle className="fg" cx="40" cy="40" r="34" strokeDasharray={`${(n / total) * C} ${C}`} /></svg>
          <b>{n}<small>/{total}</small></b>
        </div>
        <ul className="db-files__grid">
          {DELIVERABLES.map((d, i) => {
            const st = i < done ? "done" : i === done ? "busy" : "queued";
            return (
              <li key={d.title}>
                <button type="button" className={`${st}${shown === i ? " is-sel" : ""}`} onClick={() => setSel(i)}>
                  <span className="db-st">{st === "done" ? <Icon name="check" /> : st === "busy" ? <i className="db-spin" /> : <Icon name="doc" />}</span>
                  <span>{d.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="db-preview" aria-live="polite">
        <div key={`${shown}-${sel === null}`}><b>{DELIVERABLES[shown].title}</b><p>{DELIVERABLES[shown].desc}</p></div>
        {sel !== null && <button type="button" onClick={() => setSel(null)}>Follow live</button>}
      </div>
    </div>
  );
}

/* ---------- 6. before / after: reveal slider that sweeps on its own ---------- */
function Wipe() {
  const [ref, vis] = useInView(0.3);
  const [x, setX] = useState(reduceMotion() ? 100 : 12);
  const [auto, setAuto] = useState(true);
  const dir = useRef(1);
  useTick(() => {
    setX((v) => {
      let n = v + dir.current * 1.3;
      if (n >= 100) { n = 100; dir.current = -1; }
      if (n <= 0) { n = 0; dir.current = 1; }
      return n;
    });
  }, 40, vis && auto);
  return (
    <div ref={ref}>
      <div className="db-wipe" style={{ "--x": `${x}%` }}>
        <div className="db-wipe__head" aria-hidden="true"><span>Before Discovery</span><span>After Discovery</span></div>
        <ul>
          {CHANGES.map(([b, a]) => (
            <li key={b}>
              <p className="b"><Icon name="x" />{b}</p>
              <p className="a" aria-hidden="true"><Icon name="check" />{a}</p>
            </li>
          ))}
        </ul>
        <span className="db-wipe__line" aria-hidden="true" />
      </div>
      <div className="db-wipe__ctrl">
        <label htmlFor="db-reveal">Drag to reveal the outcome</label>
        <input id="db-reveal" type="range" min="0" max="100" value={Math.round(x)} onChange={(e) => { setAuto(false); setX(Number(e.target.value)); }} />
        <button type="button" className="db-round" aria-label={auto ? "Pause animation" : "Play animation"} onClick={() => setAuto((a) => !a)}>
          <Icon name={auto ? "pause" : "play"} />
        </button>
      </div>
      <ul className="db-sr">{CHANGES.map(([b, a]) => <li key={a}>{b}: {a}</li>)}</ul>
    </div>
  );
}

/* ---------- 7. who needs it: situation -> discovery focus ---------- */
function Who() {
  const [ref, vis] = useInView(0.25);
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  useTick(() => setOn((v) => (v + 1) % WHO.length), 2400, vis && !hold);
  return (
    <div ref={ref} onMouseLeave={() => setHold(false)}>
      <div className="db-tabs" role="tablist" aria-label="Who needs a discovery phase">
        {WHO.map((w, i) => (
          <button key={w.title} type="button" role="tab" aria-selected={i === on} className={i === on ? "is-on" : ""} onClick={() => { setHold(true); setOn(i); }}>
            <Icon name={w.icon} /><span>{w.title}</span>
          </button>
        ))}
      </div>
      <div className="db-match" role="tabpanel" aria-live="polite">
        <div className="db-node" key={`n${on}`}><Icon name={WHO[on].icon} /><h3>{WHO[on].title}</h3></div>
        <span className="db-wire" aria-hidden="true" />
        <div className="db-node db-node--out" key={`o${on}`}><span>Discovery focus</span><p>{WHO[on].text}</p></div>
      </div>
    </div>
  );
}

/* ---------- 8. faq: a conversation ---------- */
function Chat() {
  const [open, setOpen] = useState(0);
  const [typing, setTyping] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const toggle = (i) => {
    clearTimeout(timer.current);
    if (open === i) { setOpen(-1); setTyping(false); return; }
    setOpen(i);
    if (reduceMotion()) { setTyping(false); return; }
    setTyping(true);
    timer.current = setTimeout(() => setTyping(false), 700);
  };
  return (
    <div className="db-chat">
      {FAQS.map(([q, a], i) => (
        <div key={q} className={`db-qa${open === i ? " open" : ""}`}>
          <h3>
            <button type="button" className="db-q" id={`db-q${i}`} aria-expanded={open === i} aria-controls={`db-a${i}`} onClick={() => toggle(i)}>
              {q}<Icon name="plus" />
            </button>
          </h3>
          <div className="db-a" id={`db-a${i}`} role="region" aria-labelledby={`db-q${i}`} hidden={open !== i}>
            {open === i && (typing ? <span className="db-typing" role="status" aria-label="Typing"><i /><i /><i /></span> : <p>{a}</p>)}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- page ---------- */
export default function DiscoveryPhase() {
  return (
    <main className="db">
      <section className="db-hero" aria-labelledby="db-h-hero">
        <div className="db-wrap db-hero__grid">
          <Reveal>
            <p className="db-pill">Discovery Phase</p>
            <h1 id="db-h-hero">Turn Your Vision Into a Clear Development Roadmap</h1>
            <p className="db-lead">
              Before writing a single line of code, understand what to build, who you&rsquo;re building it for, and how to make it
              successful. WellCreator&rsquo;s Discovery Phase transforms your ideas into a clear, actionable product strategy.
            </p>
            <div className="db-actions">
              <a className="db-btn" href="/contact-us">Start Your Discovery <Icon name="arrow" /></a>
              <a className="db-btn db-btn--ghost" href="#db-process">Explore Our Process</a>
            </div>
          </Reveal>
          <Reveal><Blueprint /></Reveal>
        </div>
      </section>

      <section aria-labelledby="db-h-why">
        <div className="db-wrap">
          <Sheet no="01" tag="Why does the discovery phase matter?" id="db-h-why">Build the Right Product Before Building the Product</Sheet>
          <p className="db-intro">Discovery helps you avoid costly mistakes and make better development decisions from day one.</p>
          <Board />
        </div>
      </section>

      <section className="db-alt" aria-labelledby="db-h-disc">
        <div className="db-wrap">
          <Sheet no="02" tag="Scanning your project" id="db-h-disc">What We Discover</Sheet>
          <Radar />
        </div>
      </section>

      <section id="db-process" aria-labelledby="db-h-proc">
        <div className="db-wrap">
          <Sheet no="03" tag="Six steps to a roadmap" id="db-h-proc">Our Discovery Process</Sheet>
          <Gantt />
        </div>
      </section>

      <section className="db-alt" aria-labelledby="db-h-del">
        <div className="db-wrap">
          <Sheet no="04" tag="Deliverables" id="db-h-del">What You Get From the Discovery Phase</Sheet>
          <Files />
        </div>
      </section>

      <section aria-labelledby="db-h-chg">
        <div className="db-wrap">
          <Sheet no="05" tag="Before and after" id="db-h-chg">From Unclear Idea to Clear Strategy</Sheet>
          <Wipe />
        </div>
      </section>

      <section className="db-alt" aria-labelledby="db-h-who">
        <div className="db-wrap">
          <Sheet no="06" tag="Is it for you?" id="db-h-who">Who Needs a Discovery Phase?</Sheet>
          <Who />
        </div>
      </section>

      <section aria-labelledby="db-h-faq">
        <div className="db-wrap db-faq">
          <Sheet no="07" tag="Answers" id="db-h-faq">Frequently Asked Questions</Sheet>
          <Chat />
        </div>
      </section>

      <section className="db-cta" aria-labelledby="db-h-cta">
        <Reveal className="db-wrap db-cta__box">
          <div>
            <h2 id="db-h-cta">Have an Idea? Let&rsquo;s Discover Its Potential.</h2>
            <p>Start with clarity, make informed decisions, and build a product with purpose. Let&rsquo;s turn your vision into a practical development strategy.</p>
          </div>
          <a className="db-btn" href="/contact-us">Start Your Discovery Phase</a>
        </Reveal>
      </section>
    </main>
  );
}