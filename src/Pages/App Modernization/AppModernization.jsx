import React, { useEffect, useRef, useState } from "react";
import "./AppModernization.scss";

/* ---------- data ---------- */
const ICONS = {
  arrow: "M5 12h14M12 5l7 7-7 7",
  zap: "M13 2 3 14h9l-1 8 10-12h-9z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  trend: "M22 7l-8.5 8.5-5-5L2 17M16 7h6v6",
  coin: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  layout: "M3 3h18v18H3zM3 9h18M9 21V9",
  plug: "M12 2v6M8 8h8v4a4 4 0 0 1-8 0zM12 16v6",
  server: "M2 3h20v7H2zM2 14h20v7H2zM6 6.5h.01M6 17.5h.01",
  cloud: "M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 0 1 0 9z",
  refresh: "M21 12a9 9 0 0 0-15-6.7L3 8M3 3v5h5M3 12a9 9 0 0 0 15 6.7l3-2.7M21 21v-5h-5",
  layers: "M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  up: "M12 19V5M5 12l7-7 7 7",
  link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
  gauge: "M12 14l4-4M3.3 19a10 10 0 1 1 17.4 0",
};

const BENEFITS = [
  { icon: "zap", title: "Improved Performance", pain: "Slow loads and laggy workflows.", fix: "Faster load times and smoother workflows." },
  { icon: "shield", title: "Enhanced Security", pain: "Known weaknesses left open.", fix: "Current standards replace known weaknesses." },
  { icon: "trend", title: "Better Scalability", pain: "Growth means another rebuild.", fix: "Grow users and features without rebuilds." },
  { icon: "coin", title: "Reduced Maintenance Costs", pain: "Constant patching and emergency fixes.", fix: "Less patching, fewer emergency fixes." },
  { icon: "layout", title: "Improved User Experience", pain: "Dated, confusing screens.", fix: "Clear, responsive interfaces people enjoy." },
  { icon: "plug", title: "Modern Technology Integration", pain: "Isolated from modern tools.", fix: "Connect cleanly to cloud, APIs and tools." },
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "platform", label: "Platform" },
  { id: "code", label: "Code & Architecture" },
  { id: "experience", label: "Experience & Speed" },
];

const SERVICES = [
  { icon: "server", cat: "platform", title: "Legacy Application Modernization", text: "Upgrade aging systems while keeping the logic that works." },
  { icon: "cloud", cat: "platform", title: "Cloud Application Migration", text: "Move workloads to the cloud with minimal downtime." },
  { icon: "refresh", cat: "code", title: "Application Re-Engineering", text: "Rework code and structure for clarity and speed." },
  { icon: "layout", cat: "experience", title: "UI/UX Modernization", text: "Refresh interfaces for usability and accessibility." },
  { icon: "layers", cat: "code", title: "Architecture Modernization", text: "Shift to modular, service-based designs." },
  { icon: "up", cat: "platform", title: "Technology Stack Upgrades", text: "Move to supported frameworks and runtimes." },
  { icon: "link", cat: "code", title: "API Integration and Modernization", text: "Expose and connect systems through secure APIs." },
  { icon: "gauge", cat: "experience", title: "Performance Optimization", text: "Find bottlenecks and tune for real workloads." },
];

const STEPS = [
  { title: "Application Assessment", text: "Review code, risks and dependencies.", detail: "We review the codebase, dependencies, data and risks to understand what to keep, change or retire." },
  { title: "Strategy and Planning", text: "Set goals, scope and roadmap.", detail: "Together we set goals, scope and a phased roadmap so the business keeps running throughout." },
  { title: "Architecture Redesign", text: "Design the target structure.", detail: "We design the target structure: modules or services, data flow, security and hosting." },
  { title: "Development and Migration", text: "Build and move in safe phases.", detail: "We build the new parts and move functionality over in safe phases, not one risky big-bang switch." },
  { title: "Testing and Optimization", text: "Verify quality and tune speed.", detail: "We verify quality, check behaviour against the old system and tune speed before launch." },
  { title: "Deployment and Support", text: "Launch and keep improving.", detail: "We launch the modernized application and keep improving it with ongoing support." },
];

const ROWS = [
  { label: "Architecture", legacy: "Outdated Architecture", modern: "Modern Architecture", l: 0.25, m: 0.9 },
  { label: "Scalability", legacy: "Limited Scalability", modern: "Flexible Scalability", l: 0.2, m: 0.95 },
  { label: "Security", legacy: "Security Vulnerabilities", modern: "Advanced Security", l: 0.3, m: 0.92 },
  { label: "Performance", legacy: "Slow Performance", modern: "Optimized Performance", l: 0.25, m: 0.9 },
  { label: "Maintenance", legacy: "High Maintenance", modern: "Easier Maintenance", l: 0.2, m: 0.88 },
];

const TECH = ["React", "Node.js", ".NET", "Python", "AWS", "Azure", "Docker", "Kubernetes"];

/* ---------- helpers ---------- */
const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Icon({ name }) {
  return (
    <span className="am-ico" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d={ICONS[name]} />
      </svg>
    </span>
  );
}

// Scroll-triggered reveal wrapper
function Reveal({ as: Tag = "div", className = "", delay = 0, onShow, children, ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [staggering, setStaggering] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) {
      setOn(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!on) return undefined;
    if (onShow) onShow();
    const t = setTimeout(() => setStaggering(false), 900 + delay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);

  return (
    <Tag
      ref={ref}
      className={`am-reveal${on ? " in" : ""}${className ? " " + className : ""}`}
      style={staggering && on ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Animated counter
function Stat({ end, label, delay }) {
  const [n, setN] = useState(0);
  const [go, setGo] = useState(false);

  useEffect(() => {
    if (!go) return undefined;
    if (reduceMotion()) {
      setN(end);
      return undefined;
    }
    let raf;
    let t0 = null;
    const tick = (t) => {
      if (t0 === null) t0 = t;
      const p = Math.min((t - t0) / 1200, 1);
      setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go, end]);

  return (
    <Reveal as="li" delay={delay} onShow={() => setGo(true)}>
      <strong>{n}</strong>
      <span>{label}</span>
    </Reveal>
  );
}

/* ---------- component ---------- */
export default function AppModernization() {
  const [filter, setFilter] = useState("all");
  const [step, setStep] = useState(0);
  const [p, setP] = useState(0); // 0 = legacy, 1 = modern
  const mode = p >= 0.5 ? "modern" : "legacy";

  return (
    <main className="am">
      {/* HERO */}
      <section className="am-hero" aria-labelledby="am-h-hero">
        <div className="am-wrap am-hero-grid">
          <Reveal>
            <p className="am-tag">Application Modernization</p>
            <h1 id="am-h-hero">Turn legacy applications into software built for what&rsquo;s next</h1>
            <p className="am-lead">
              We rebuild, re-platform and re-architect ageing systems into scalable, secure and fast
              applications, without stopping your business.
            </p>
            <div className="am-actions">
              <a className="am-btn am-btn-primary" href="/contact-us">
                Modernize Your Application <Icon name="arrow" />
              </a>
              <a className="am-btn am-btn-ghost" href="#am-process">
                Explore Our Approach
              </a>
            </div>
          </Reveal>

          <Reveal
            className="am-visual"
            role="img"
            aria-label="Legacy monolith transforming into connected modern services"
          >
            <div className="am-legacy">
              <span>Legacy monolith</span>
              <i /><i /><i /><i />
            </div>
            <div className="am-flow" aria-hidden="true">
              <b /><b /><b />
            </div>
            <div className="am-modern">
              <span>Modern services</span>
              <div className="am-nodes">
                <em>API</em><em>Auth</em><em>Data</em><em>UI</em>
              </div>
            </div>
            <span className="am-chip c1"><Icon name="cloud" />Cloud-ready</span>
            <span className="am-chip c2"><Icon name="shield" />Secure</span>
            <span className="am-chip c3"><Icon name="zap" />Fast</span>
          </Reveal>
        </div>

        <div className="am-wrap">
          <ul className="am-stats" aria-label="At a glance">
            <Stat end={SERVICES.length} label="Modernization services" delay={0} />
            <Stat end={STEPS.length} label="Phase process" delay={70} />
            <Stat end={BENEFITS.length} label="Core benefits" delay={140} />
            <Stat end={TECH.length} label="Technologies" delay={210} />
          </ul>
        </div>
      </section>

      {/* WHY */}
      <section className="am-why" aria-labelledby="am-h-why">
        <div className="am-wrap am-why-grid">
          <Reveal>
            <h2 id="am-h-why">Why Application Modernization?</h2>
            <p className="am-sub">
              Outdated software slows teams down and raises risk. Hover a card to see the problem turn
              into the fix.
            </p>
          </Reveal>
          <ul className="am-benefits">
            {BENEFITS.map((b, i) => (
              <Reveal as="li" key={b.title} className="am-benefit" delay={i * 70} tabIndex={0}>
                <Icon name={b.icon} />
                <div>
                  <h3>{b.title}</h3>
                  <p className="pain">{b.pain}</p>
                  <p className="fix">{b.fix}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="am-services" aria-labelledby="am-h-serv">
        <div className="am-wrap">
          <Reveal as="h2" id="am-h-serv">Our Modernization Services</Reveal>
          <Reveal className="am-filters" role="group" aria-label="Filter services">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={filter === f.id ? "is-on" : ""}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </Reveal>
          <div className="am-grid">
            {SERVICES.map((s, i) => (
              <Reveal
                as="article"
                key={s.title}
                className={`am-card${filter !== "all" && s.cat !== filter ? " is-off" : ""}`}
                delay={(i % 4) * 70}
              >
                <Icon name={s.icon} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="am-process" id="am-process" aria-labelledby="am-h-proc">
        <div className="am-wrap">
          <Reveal as="h2" id="am-h-proc">Our Modernization Process</Reveal>
          <Reveal
            as="ol"
            className="am-steps"
            style={{ "--p": step / (STEPS.length - 1) }}
          >
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <button
                  type="button"
                  className={`am-step${i === step ? " is-on" : ""}${i < step ? " is-done" : ""}`}
                  aria-current={i === step ? "step" : undefined}
                  onClick={() => setStep(i)}
                >
                  <b>{i + 1}</b>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </button>
              </li>
            ))}
          </Reveal>
          <Reveal className="am-panel" aria-live="polite">
            <div className="am-panel-body" key={step}>
              <h3>{STEPS[step].title}</h3>
              <p>{STEPS[step].detail}</p>
            </div>
            <div className="am-nav">
              <button
                type="button"
                className="prev"
                aria-label="Previous step"
                disabled={step === 0}
                onClick={() => setStep((v) => Math.max(0, v - 1))}
              >
                <Icon name="arrow" />
              </button>
              <button
                type="button"
                className="next"
                aria-label="Next step"
                disabled={step === STEPS.length - 1}
                onClick={() => setStep((v) => Math.min(STEPS.length - 1, v + 1))}
              >
                <Icon name="arrow" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMPARE */}
      <section className="am-compare" aria-labelledby="am-h-cmp">
        <div className="am-wrap am-cmp-grid">
          <Reveal>
            <h2 id="am-h-cmp">Legacy vs Modern Applications</h2>
            <p className="am-sub">Switch the view or drag the slider to see what changes.</p>
            <div className="am-toggle" role="group" aria-label="Compare view">
              <button
                type="button"
                className={mode === "legacy" ? "is-on" : ""}
                aria-pressed={mode === "legacy"}
                onClick={() => setP(0)}
              >
                Legacy
              </button>
              <button
                type="button"
                className={mode === "modern" ? "is-on" : ""}
                aria-pressed={mode === "modern"}
                onClick={() => setP(1)}
              >
                Modern
              </button>
            </div>
            <input
              className="am-range"
              type="range"
              min="0"
              max="100"
              value={Math.round(p * 100)}
              aria-label="Legacy to modern"
              onChange={(e) => setP(Number(e.target.value) / 100)}
            />
          </Reveal>
          <ul className="am-rows" style={{ "--p": p }} aria-live="polite">
            {ROWS.map((r, i) => (
              <Reveal as="li" key={r.label} delay={i * 70}>
                <span>{r.label}</span>
                <strong>{r[mode]}</strong>
                <i className="am-bar">
                  <u style={{ "--l": r.l, "--m": r.m }} />
                </i>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* TECH */}
      <section className="am-tech" aria-labelledby="am-h-tech">
        <div className="am-wrap">
          <Reveal as="h2" id="am-h-tech">Technologies We Work With</Reveal>
          <Reveal as="ul" className="am-badges">
            {TECH.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="am-cta" aria-labelledby="am-h-cta">
        <Reveal className="am-wrap am-cta-box">
          <div>
            <h2 id="am-h-cta">Ready to Modernize Your Applications?</h2>
            <p>
              Transform your legacy systems into scalable, secure, and future-ready applications with
              WellCreator.
            </p>
          </div>
          <a className="am-btn am-btn-primary" href="/contact-us">
            Let&rsquo;s Modernize Your Application
          </a>
        </Reveal>
      </section>
    </main>
  );
}