import React, { useEffect, useRef, useState } from "react";
import "./ITConsulting.scss";

/* ---------- data (copy comes from the original page) ---------- */
const ICONS = {
  arrow: "M5 12h14M12 5l7 7-7 7",
  down: "M12 5v14M5 12l7 7 7-7",
  plus: "M12 5v14M5 12h14",
  check: "M20 6 9 17l-5-5",
  x: "M18 6 6 18M6 6l12 12",
  play: "M6 3l14 9-14 9z",
  pause: "M6 4h4v16H6zM14 4h4v16h-4z",
  brief: "M3 7h18v13H3zM8 7V3h8v4",
  server: "M2 3h20v7H2zM2 14h20v7H2zM6 6.5h.01M6 17.5h.01",
  cloud: "M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 0 1 0 9z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  chart: "M3 3v18h18M7 14l4-4 3 3 5-6",
  compass: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16 8l-2 6-6 2 2-6z",
  zap: "M13 2 3 14h9l-1 8 10-12h-9z",
  coin: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  layers: "M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  refresh: "M21 12a9 9 0 0 0-15-6.7L3 8M3 3v5h5M3 12a9 9 0 0 0 15 6.7l3-2.7M21 21v-5h-5",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  kanban: "M3 3h18v18H3zM8 7v7M12 7v10M16 7v4",
  rocket: "M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2M12 15l-3-3a22 22 0 0 1 2-4 12 12 0 0 1 11-6c0 3-1 8-6 11a22 22 0 0 1-4 2z",
  store: "M3 9l2-6h14l2 6M3 9h18v12H3zM9 21v-6h6v6",
  trend: "M22 7l-8.5 8.5-5-5L2 17M16 7h6v6",
  building: "M4 21V3h10v18M14 9h6v12M8 7h2M8 11h2M8 15h2",
  target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  wrench: "M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-2.4-.6-.6-2.4z",
  code: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  msg: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
};

const NODES = [
  { icon: "server", name: "Infrastructure", x: 16, y: 22, text: "Reliable, efficient systems that keep operations running." },
  { icon: "cloud", name: "Cloud", x: 84, y: 22, text: "Cloud solutions chosen for scalability and flexibility." },
  { icon: "shield", name: "Security", x: 16, y: 78, text: "Practical protection that reduces risk." },
  { icon: "chart", name: "Analytics", x: 84, y: 78, text: "Performance insight that guides better decisions." },
];

const GAINS = [
  { icon: "compass", title: "Better Technology Decisions", text: "Choose tools and platforms with clear reasoning." },
  { icon: "zap", title: "Improved Operational Efficiency", text: "Streamline workflows and reduce manual effort." },
  { icon: "coin", title: "Reduced IT Costs", text: "Cut waste and focus spending where it counts." },
  { icon: "shield", title: "Stronger Cybersecurity", text: "Lower risk with sound security practices." },
  { icon: "layers", title: "Scalable Infrastructure", text: "Systems that grow with demand." },
  { icon: "refresh", title: "Digital Transformation", text: "Modernize operations with digital tools." },
];

const SERVICES = [
  { kind: "compass", wide: true, title: "IT Strategy & Planning", text: "Develop technology strategies aligned with business goals and future requirements." },
  { kind: "refresh", title: "Digital Transformation Consulting", text: "Modernize operations through digital tools, automation, and modern technologies." },
  { kind: "cloud", title: "Cloud Consulting", text: "Identify suitable cloud solutions for scalability, flexibility, and performance." },
  { kind: "layers", title: "Software Architecture Consulting", text: "Design reliable, scalable architectures that support business growth." },
  { kind: "server", title: "IT Infrastructure Consulting", text: "Improve reliability, performance, and resource utilization." },
  { kind: "shield", wide: true, title: "Cybersecurity Consulting", text: "Identify potential security risks and recommend appropriate protection strategies." },
  { kind: "search", wide: true, title: "Technology Assessment", text: "Evaluate existing systems, identify limitations, and recommend improvements." },
  { kind: "kanban", wide: true, title: "IT Project Management", text: "Plan, coordinate, and manage technology initiatives with clear objectives and milestones." },
];

const STEPS = [
  { title: "Understand", text: "Learn about your business, existing technology, objectives, and challenges." },
  { title: "Assess", text: "Evaluate your current IT infrastructure, applications, processes, and technology stack." },
  { title: "Strategize", text: "Identify opportunities and create a technology strategy aligned with your business goals." },
  { title: "Recommend", text: "Present practical solutions, technology recommendations, and implementation priorities." },
  { title: "Implement", text: "Help execute the recommended solutions and integrate them into existing workflows." },
  { title: "Optimize", text: "Monitor performance, identify improvements, and support continuous technology growth." },
];

const CHALLENGES = [
  { name: "Outdated Technology", problem: "Legacy systems slow teams down and struggle to work with modern tools.", solution: "Modernize existing systems and improve compatibility." },
  { name: "Rising IT Costs", problem: "Spending grows while the value you get from it does not.", solution: "Identify inefficient resources and optimize technology investments." },
  { name: "Security Concerns", problem: "Gaps in practices leave systems and data exposed.", solution: "Improve security practices and reduce potential vulnerabilities." },
  { name: "Poor System Performance", problem: "Slow systems frustrate users and hold back productivity.", solution: "Identify bottlenecks and recommend performance improvements." },
  { name: "Disconnected Systems", problem: "Applications do not share data, so teams work in silos.", solution: "Improve integrations and data flow between business applications." },
  { name: "Limited Scalability", problem: "Current technology cannot keep up as the business grows.", solution: "Build a technology strategy that supports future business expansion." },
];

const AREAS = [
  { name: "Cloud Computing", items: ["AWS", "Azure", "Google Cloud"] },
  { name: "Web Technologies", items: ["React", "Angular", "Vue.js", "Node.js"] },
  { name: "Backend Technologies", items: [".NET", "Python", "PHP", "Java"] },
  { name: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { name: "DevOps & Infrastructure", items: ["Docker", "Kubernetes", "CI/CD"] },
  { name: "Enterprise Systems", items: ["ERP", "CRM", "Business Automation"] },
  { name: "Mobile Technologies", items: ["Flutter", "React Native", "Android", "iOS"] },
];

const WHO = [
  { icon: "rocket", text: "Startups Building Their Technology Foundation" },
  { icon: "store", text: "Small Businesses Improving IT Operations" },
  { icon: "trend", text: "Growing Companies Scaling Infrastructure" },
  { icon: "building", text: "Enterprises Planning Digital Transformation" },
  { icon: "refresh", text: "Businesses Modernizing Legacy Systems" },
  { icon: "shield", text: "Organizations Improving Security and Compliance" },
];

const DIFF = [
  { icon: "target", pre: "", mark: "Business-First", post: " Thinking", text: "Every recommendation starts with your goals." },
  { icon: "wrench", pre: "", mark: "Practical", post: " Technology Recommendations", text: "Realistic options, not buzzwords." },
  { icon: "layers", pre: "", mark: "Scalable", post: " Solutions", text: "Built for where your business is going." },
  { icon: "code", pre: "Technology ", mark: "Expertise", post: "", text: "Experience across web, cloud, mobile and enterprise systems." },
  { icon: "msg", pre: "", mark: "Transparent", post: " Communication", text: "Clear updates and honest advice." },
  { icon: "compass", pre: "", mark: "Long-Term", post: " Technical Perspective", text: "Decisions that hold up as you grow." },
];

const FAQS = [
  ["What is IT consulting?", "IT consulting is expert guidance on how to use technology to meet business goals, covering strategy, infrastructure, software, cloud and security."],
  ["Why does my business need IT consulting?", "A consultant gives you an objective view of your technology, helps you avoid costly mistakes and makes sure your investments support where the business is heading."],
  ["How can IT consulting reduce operational costs?", "By finding unused or inefficient resources, simplifying systems and choosing the right tools, so your budget goes to what delivers value."],
  ["Can you assess our existing IT infrastructure?", "Yes. We review your systems, applications and processes, point out limitations and risks, and recommend practical improvements in order of priority."],
  ["Do you provide cloud consulting services?", "Yes. We help you choose suitable cloud solutions and plan migration or optimization for scalability, flexibility and performance."],
  ["Can you help with digital transformation?", "Yes. We help you modernize processes with digital tools, automation and modern technologies, step by step and in line with your goals."],
  ["How do you recommend the right technology stack?", "We look at your goals, budget, team skills, integrations and growth plans, then recommend proven technologies and explain the reasoning."],
  ["Do you provide ongoing IT consulting and support?", "Yes. We can stay involved after the initial recommendations to support implementation, review performance and plan future improvements."],
];

const TOPICS = [
  { id: "strategy", label: "Strategy" },
  { id: "cloud", label: "Cloud" },
  { id: "security", label: "Security" },
  { id: "infrastructure", label: "Infrastructure" },
];

/* ---------- helpers ---------- */
const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Icon({ name }) {
  return (
    <span className="ic-ico" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d={ICONS[name]} /></svg>
    </span>
  );
}

// simulations only run while their section is on screen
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
    <Tag ref={ref} className={`ic-reveal${seen ? " in" : ""}${className ? " " + className : ""}`} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------- 1. hero: technology ecosystem with data packets flowing to the core ---------- */
function Ecosystem() {
  const [ref, vis] = useInView(0.3);
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);
  useTick(() => setOn((v) => (v + 1) % NODES.length), 2600, vis && auto);
  const pick = (i) => { setAuto(false); setOn(i); };
  const n = NODES[on];
  const pkt = { "--x": `${n.x}%`, "--y": `${n.y}%` };
  return (
    <div className="ic-eco" ref={ref}>
      <div className="ic-eco-bar">
        <span><i className="ic-dot" />Technology ecosystem</span>
        <button type="button" className="ic-round" aria-label={auto ? "Pause simulation" : "Play simulation"} onClick={() => setAuto((a) => !a)}>
          <Icon name={auto ? "pause" : "play"} />
        </button>
      </div>
      <div className="ic-eco-stage">
        <svg className="ic-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {NODES.map((nd, i) => <line key={nd.name} x1="50" y1="50" x2={nd.x} y2={nd.y} className={i === on ? "on" : ""} />)}
        </svg>
        <div className="ic-core"><Icon name="brief" />Business strategy</div>
        {NODES.map((nd, i) => (
          <button key={nd.name} type="button" className={`ic-n${i === on ? " on" : ""}`} style={{ left: `${nd.x}%`, top: `${nd.y}%`, animationDelay: `${i}s` }} aria-pressed={i === on} onClick={() => pick(i)} onMouseEnter={() => pick(i)} onFocus={() => pick(i)}>
            <Icon name={nd.icon} />{nd.name}
          </button>
        ))}
        <i key={`a${on}`} className="ic-pkt" style={pkt} aria-hidden="true" />
        <i key={`b${on}`} className="ic-pkt ic-pkt--b" style={pkt} aria-hidden="true" />
      </div>
      <p className="ic-eco-text" aria-live="polite" key={on}>{n.text}</p>
    </div>
  );
}

/* ---------- 2. opportunities: challenges turn into opportunities, row by row ---------- */
function Gains() {
  const [ref, vis] = useInView(0.25);
  const [step, setStep] = useState(0);
  useTick(() => setStep((s) => (s + 1) % (GAINS.length + 3)), 1200, vis);
  return (
    <ul className="ic-rows" ref={ref}>
      {GAINS.map((g, i) => {
        const st = step > i ? "is-done" : step === i ? "is-run" : "";
        return (
          <li key={g.title} className={st}>
            <Icon name={g.icon} />
            <div className="ic-rows__body">
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
            <span className="ic-pill-s">{st === "is-done" ? "Opportunity" : st === "is-run" ? "Optimizing" : "Challenge"}</span>
            <u className="ic-rows__bar"><i /></u>
          </li>
        );
      })}
    </ul>
  );
}

/* ---------- 3. services: a micro-simulation per service ---------- */
function ServiceSim({ kind }) {
  const p = { className: `ic-sim ic-sim--${kind}`, viewBox: "0 0 56 32", "aria-hidden": "true", focusable: "false" };
  switch (kind) {
    case "compass": return (<svg {...p}><circle className="o" cx="28" cy="16" r="13" /><path className="needle" d="M28 6l3.5 10L28 26l-3.5-10z" /></svg>);
    case "refresh": return (<svg {...p}><circle className="spin" cx="28" cy="16" r="11" /><circle className="hub" cx="28" cy="16" r="3" /></svg>);
    case "cloud": return (<svg {...p}><path className="o" d="M40 24H18a7 7 0 1 1 2.5-13.5A9 9 0 0 1 38 12a6 6 0 0 1 2 12z" /><circle className="up" cx="22" cy="28" r="1.8" /><circle className="up up--b" cx="28" cy="28" r="1.8" /><circle className="up up--c" cx="34" cy="28" r="1.8" /></svg>);
    case "layers": return (<svg {...p}><rect className="lay" x="12" y="5" width="32" height="6" rx="2" /><rect className="lay lay--b" x="12" y="13" width="32" height="6" rx="2" /><rect className="lay lay--c" x="12" y="21" width="32" height="6" rx="2" /></svg>);
    case "server": return (<svg {...p}><rect className="o" x="10" y="4" width="36" height="10" rx="2" /><rect className="o" x="10" y="18" width="36" height="10" rx="2" /><circle className="led" cx="17" cy="9" r="1.8" /><circle className="led led--b" cx="17" cy="23" r="1.8" /><path className="o" d="M26 9h14M26 23h14" /></svg>);
    case "shield": return (<svg {...p}><path className="o" d="M28 3l12 4.5V16c0 6-5 10-12 13-7-3-12-7-12-13V7.5z" /><circle className="ring" cx="28" cy="16" r="5" /></svg>);
    case "search": return (<svg {...p}><path className="o" d="M8 8h40M8 16h30M8 24h36" /><g className="lens"><circle cx="16" cy="16" r="6" /><path d="M20.5 20.5 26 26" /></g></svg>);
    default: return (<svg {...p}><rect className="o" x="6" y="4" width="12" height="24" rx="2" /><rect className="o" x="22" y="4" width="12" height="24" rx="2" /><rect className="o" x="38" y="4" width="12" height="24" rx="2" /><rect className="blk" x="8" y="7" width="8" height="5" rx="1" /><rect className="blk blk--b" x="24" y="7" width="8" height="5" rx="1" /><rect className="blk blk--c" x="40" y="7" width="8" height="5" rx="1" /></svg>);
  }
}

function Services() {
  const [ref, vis] = useInView(0.15);
  return (
    <div className={`ic-bento${vis ? " is-live" : ""}`} ref={ref}>
      {SERVICES.map((s, i) => (
        <article key={s.title} className={`ic-s${s.wide ? " wide" : ""}`}>
          <b>{String(i + 1).padStart(2, "0")}</b>
          <ServiceSim kind={s.kind} />
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </article>
      ))}
    </div>
  );
}

/* ---------- 4. approach: the six steps play through ---------- */
function Approach() {
  const [ref, vis] = useInView(0.25);
  const [step, setStep] = useState(0);
  const [play, setPlay] = useState(true);
  useTick(() => setStep((s) => (s + 1) % STEPS.length), 2800, vis && play);
  const pick = (i) => { setPlay(false); setStep(i); };
  return (
    <div className="ic-flow" ref={ref}>
      <div className="ic-flow-head">
        <div className="ic-flow-line"><u style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>
        <button type="button" className="ic-round" aria-label={play ? "Pause" : "Play"} onClick={() => setPlay((p) => !p)}><Icon name={play ? "pause" : "play"} /></button>
      </div>
      <div className="ic-steps">
        {STEPS.map((s, i) => (
          <button key={s.title} type="button" className={i < step ? "is-done" : ""} aria-expanded={i === step} onClick={() => pick(i)} onFocus={() => pick(i)}>
            <b>{String(i + 1).padStart(2, "0")}</b>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- 5. challenges: a live diagnosis, problem -> fix ---------- */
function Challenges() {
  const [ref, vis] = useInView(0.25);
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);
  useTick(() => setOn((v) => (v + 1) % CHALLENGES.length), 4500, vis && auto);
  const c = CHALLENGES[on];
  const pick = (i) => { setAuto(false); setOn(i); };
  const onKey = (e, i) => {
    const n = CHALLENGES.length;
    let k = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") k = (i + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") k = (i + n - 1) % n;
    if (e.key === "Home") k = 0;
    if (e.key === "End") k = n - 1;
    if (k !== null) { e.preventDefault(); pick(k); const el = document.getElementById(`ic-ch${k}`); if (el) el.focus(); }
  };
  return (
    <div className="ic-chal-grid" ref={ref}>
      <ul className="ic-chal-list" role="tablist" aria-label="Challenges" aria-orientation="vertical">
        {CHALLENGES.map((x, i) => (
          <li key={x.name}>
            <button id={`ic-ch${i}`} type="button" role="tab" aria-selected={i === on} tabIndex={i === on ? 0 : -1} onClick={() => pick(i)} onKeyDown={(e) => onKey(e, i)}>
              {x.name}{i === on && auto && <u className="ic-timer" key={on} />}
            </button>
          </li>
        ))}
      </ul>
      <div className="ic-chal-panel" role="tabpanel" aria-live="polite" key={on}>
        <p className="ic-problem"><Icon name="x" /><span>{c.problem}</span></p>
        <span className="ic-arrow"><Icon name="down" /></span>
        <p className="ic-solution"><Icon name="check" /><span>{c.solution}</span></p>
      </div>
    </div>
  );
}

/* ---------- 6. technology areas: live stack scan + real technology count ---------- */
const TECH_TOTAL = AREAS.reduce((n, a) => n + a.items.length, 0);

function TechAreas() {
  const [ref, vis] = useInView(0.2);
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  const [count, setCount] = useState(0);
  useTick(() => setOn((v) => (v + 1) % AREAS.length), 1700, vis && !hold);
  useEffect(() => {
    if (!vis || count === TECH_TOTAL) return undefined;
    if (reduceMotion()) { setCount(TECH_TOTAL); return undefined; }
    const id = setTimeout(() => setCount((c) => c + 1), 45);
    return () => clearTimeout(id);
  }, [vis, count]);
  return (
    <div ref={ref} onMouseLeave={() => setHold(false)}>
      <p className="ic-scan"><i className="ic-dot" /><b>{count}</b> technologies across <b>{AREAS.length}</b> areas<span>Scanning: {AREAS[on].name}</span></p>
      <div className="ic-areas">
        {AREAS.map((a, i) => (
          <div key={a.name} className={i === on ? "is-on" : ""} tabIndex={0} onMouseEnter={() => { setHold(true); setOn(i); }} onFocus={() => { setHold(true); setOn(i); }} onBlur={() => setHold(false)}>
            <h3>{a.name}</h3>
            <ul>{a.items.map((t, k) => <li key={t} style={{ "--k": k }}>{t}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 7. who benefits: spotlight moves across the audiences ---------- */
function WhoPills() {
  const [ref, vis] = useInView(0.25);
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  useTick(() => setOn((v) => (v + 1) % WHO.length), 2200, vis && !hold);
  return (
    <ul className="ic-pills" ref={ref} onMouseLeave={() => setHold(false)}>
      {WHO.map((w, i) => (
        <li key={w.text} className={i === on ? "is-on" : ""} tabIndex={0} onMouseEnter={() => { setHold(true); setOn(i); }} onFocus={() => { setHold(true); setOn(i); }} onBlur={() => setHold(false)}>
          <Icon name={w.icon} />{w.text}{i === on && <Icon name="check" />}
        </li>
      ))}
    </ul>
  );
}

/* ---------- 8. what makes us different: highlighter sweeps each point ---------- */
function Diff() {
  const [ref, vis] = useInView(0.2);
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  useTick(() => setOn((v) => (v + 1) % DIFF.length), 2000, vis && !hold);
  return (
    <ul className="ic-diff-list" ref={ref} onMouseLeave={() => setHold(false)}>
      {DIFF.map((d, i) => (
        <li key={d.mark} className={i === on ? "is-on" : ""} tabIndex={0} onMouseEnter={() => { setHold(true); setOn(i); }} onFocus={() => { setHold(true); setOn(i); }} onBlur={() => setHold(false)}>
          <h3><Icon name={d.icon} /><span>{d.pre}<mark>{d.mark}</mark>{d.post}</span></h3>
          <p>{d.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* ---------- page ---------- */
export default function ITConsulting() {
  const [open, setOpen] = useState(0);
  const [topic, setTopic] = useState("strategy");
  return (
    <main className="ic">
      <section className="ic-hero" aria-labelledby="ic-h-hero">
        <div className="ic-wrap ic-hero-grid">
          <Reveal>
            <p className="ic-tag">IT Consulting</p>
            <h1 id="ic-h-hero">Smarter IT Decisions. Stronger Business Growth.</h1>
            <p className="ic-lead">
              Navigate the complexities of technology with confidence. WellCreator provides strategic IT consulting to help
              businesses optimize infrastructure, improve operational efficiency, strengthen security, and build technology
              solutions that support long-term growth.
            </p>
            <div className="ic-actions">
              <a className="ic-btn" href="/contact-us">Discuss Your IT Needs <Icon name="arrow" /></a>
              <a className="ic-btn ic-btn-ghost" href="#ic-services">Explore Our Expertise</a>
            </div>
          </Reveal>
          <Reveal><Ecosystem /></Reveal>
        </div>
      </section>

      <section className="ic-opp" aria-labelledby="ic-h-opp">
        <div className="ic-wrap ic-opp-grid">
          <Reveal className="ic-opp-head">
            <p className="ic-tag">Technology should drive your business forward</p>
            <h2 id="ic-h-opp">Turn Technology Challenges Into Business Opportunities</h2>
            <p>The right IT strategy improves business performance and removes the technical limits that hold teams back.</p>
          </Reveal>
          <Gains />
        </div>
      </section>

      <section className="ic-services" id="ic-services" aria-labelledby="ic-h-serv">
        <div className="ic-wrap">
          <Reveal as="h2" id="ic-h-serv">Our IT Consulting Services</Reveal>
          <Services />
        </div>
      </section>

      <section aria-labelledby="ic-h-app">
        <div className="ic-wrap">
          <Reveal as="h2" id="ic-h-app">From Technology Challenges to Clear Solutions</Reveal>
          <Approach />
        </div>
      </section>

      <section className="ic-chal" aria-labelledby="ic-h-chal">
        <div className="ic-wrap">
          <Reveal as="h2" id="ic-h-chal">IT Challenges We Help Solve</Reveal>
          <Challenges />
        </div>
      </section>

      <section aria-labelledby="ic-h-tech">
        <div className="ic-wrap">
          <Reveal as="h2" id="ic-h-tech">Technology Areas We Cover</Reveal>
          <TechAreas />
        </div>
      </section>

      <section className="ic-who" aria-labelledby="ic-h-who">
        <div className="ic-wrap ic-who-grid">
          <Reveal>
            <h2 id="ic-h-who">Who Can Benefit From IT Consulting?</h2>
            <p>Whatever your size or stage, clear technology guidance helps you move with confidence.</p>
          </Reveal>
          <WhoPills />
        </div>
      </section>

      <section aria-labelledby="ic-h-diff">
        <div className="ic-wrap">
          <Reveal as="h2" id="ic-h-diff">What Makes Our IT Consulting Different?</Reveal>
          <Diff />
        </div>
      </section>

      <section className="ic-faq" aria-labelledby="ic-h-faq">
        <div className="ic-wrap ic-faq-grid">
          <Reveal as="h2" id="ic-h-faq">Frequently Asked Questions</Reveal>
          <div className="ic-acc">
            {FAQS.map(([q, a], i) => (
              <div key={q} className={`ic-item${open === i ? " open" : ""}`}>
                <h3>
                  <button type="button" id={`ic-q${i}`} aria-expanded={open === i} aria-controls={`ic-a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                    {q}<Icon name="plus" />
                  </button>
                </h3>
                <div className="ic-a" id={`ic-a${i}`} role="region" aria-labelledby={`ic-q${i}`}><p>{a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ic-cta" aria-labelledby="ic-h-cta">
        <Reveal className="ic-wrap ic-cta-box">
          <div>
            <h2 id="ic-h-cta">Not Sure What&rsquo;s Next for Your Technology?</h2>
            <p>Let&rsquo;s understand your challenges, identify opportunities, and create a technology strategy that moves your business forward.</p>
            <div className="ic-topics" role="group" aria-label="Where would you like to start?">
              {TOPICS.map((t) => (
                <button key={t.id} type="button" aria-pressed={topic === t.id} onClick={() => setTopic(t.id)}>{t.label}</button>
              ))}
            </div>
          </div>
          <a className="ic-btn" href={`/contact-us?topic=${topic}`}>Talk to Our IT Experts</a>
        </Reveal>
      </section>
    </main>
  );
}