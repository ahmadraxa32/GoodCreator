import { useEffect, useRef, useState } from 'react';
import './FullCycleDevelopment.scss';

/**
 * Full-Cycle Development for Startups: landing page.
 *
 *   <FullCycleDevelopment contactHref="/contact-us" />
 *
 * Props: contactHref (where the call-to-action buttons go), className.
 * Load "Bricolage Grotesque" and "DM Sans" in your app (for example a Google Fonts link in index.html);
 * the styles fall back to system fonts if they are missing.
 */

/* ---------- Content ---------- */
const ICONS = {
  arrow: 'M5 12h14M12 5l7 7-7 7',
  plus: 'M12 5v14M5 12h14',
  check: 'M20 6 9 17l-5-5',
  bulb: 'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  rocket: 'M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2M12 15l-3-3a22 22 0 0 1 2-4 12 12 0 0 1 11-6c0 3-1 8-6 11a22 22 0 0 1-4 2z',
  trend: 'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',
  zap: 'M13 2 3 14h9l-1 8 10-12h-9z',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16 8l-2 6-6 2 2-6z',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  layout: 'M3 3h18v18H3zM3 9h18M9 21V9',
  phone: 'M7 2h10v20H7zM11 18h2',
  db: 'M3 5c0-1.7 4-3 9-3s9 1.3 9 3-4 3-9 3-9-1.3-9-3zM3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3',
  cloud: 'M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 0 1 0 9z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  wrench: 'M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-2.4-.6-.6-2.4z',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  coin: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  layers: 'M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  msg: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  wallet: 'M3 7h18v13H3zM3 7l3-4h12l3 4M16 14h2',
  cart: 'M6 6h15l-2 9H8zM6 6 5 2H2M9 20h.01M18 20h.01',
  heart: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z',
  store: 'M3 9l2-6h14l2 6M3 9h18v12H3zM9 21v-6h6v6',
  brief: 'M3 7h18v13H3zM8 7V3h8v4',
  bot: 'M4 8h16v12H4zM12 8V4M9 13h.01M15 13h.01M9 17h6',
  play: 'M6 4l14 8-14 8z',
  pause: 'M7 4h3v16H7zM14 4h3v16h-3z',
};

const HERO_NODES = [
  { label: 'Idea', short: 'Idea', icon: 'bulb', note: 'Your idea becomes a clear plan.' },
  { label: 'Design', short: 'Design', icon: 'pen', note: 'Interfaces and prototypes take shape.' },
  { label: 'Development', short: 'Dev', icon: 'code', note: 'The core product gets built.' },
  { label: 'Launch', short: 'Launch', icon: 'rocket', note: 'Tested, optimized and deployed.' },
  { label: 'Growth', short: 'Growth', icon: 'trend', note: 'Improvements and new features follow.' },
];

const STAGE_FILTERS = [['all', 'All'], ['plan', 'Plan'], ['design', 'Design'], ['build', 'Build'], ['launch', 'Launch & support']];
const SERVICES = [
  { icon: 'compass', title: 'Startup Consulting & Strategy', text: 'Shape your idea into a clear plan.', stage: 'plan' },
  { icon: 'search', title: 'Product Discovery', text: 'Validate users, needs and priorities.', stage: 'plan' },
  { icon: 'pen', title: 'UI/UX Design', text: 'Intuitive interfaces and prototypes.', stage: 'design' },
  { icon: 'rocket', title: 'MVP Development', text: 'Launch the core product quickly.', stage: 'build' },
  { icon: 'layout', title: 'Web Application Development', text: 'Fast, secure, scalable web apps.', stage: 'build' },
  { icon: 'phone', title: 'Mobile App Development', text: 'Android and iOS apps users love.', stage: 'build' },
  { icon: 'db', title: 'Backend & API Development', text: 'Reliable logic and clean APIs.', stage: 'build' },
  { icon: 'cloud', title: 'Cloud Infrastructure', text: 'Hosting that grows with you.', stage: 'build' },
  { icon: 'shield', title: 'QA & Testing', text: 'Catch issues before your users do.', stage: 'launch' },
  { icon: 'wrench', title: 'Deployment & Maintenance', text: 'Smooth releases and steady upkeep.', stage: 'launch' },
];

const STAGES = [
  { title: 'Discover', text: 'Understand the startup idea, business model, target audience, and product requirements.', tags: ['Business model', 'Target audience', 'Requirements'] },
  { title: 'Strategize', text: 'Define the product roadmap, technology stack, features, and MVP scope.', tags: ['Roadmap', 'Technology stack', 'Features', 'MVP scope'] },
  { title: 'Design', text: 'Create intuitive interfaces, wireframes, prototypes, and user experiences.', tags: ['Interfaces', 'Wireframes', 'Prototypes'] },
  { title: 'Develop', text: 'Build a functional, scalable, and secure digital product.', tags: ['Functional', 'Scalable', 'Secure'] },
  { title: 'Launch', text: 'Perform testing, optimize performance, and deploy the product.', tags: ['Testing', 'Performance', 'Deployment'] },
  { title: 'Grow', text: 'Provide continuous improvements, maintenance, and feature expansion.', tags: ['Improvements', 'Maintenance', 'Feature expansion'] },
];
const STAGE_MS = 4500;

const MVP_FEATURES = [
  { id: 'signup', label: 'Sign-up', core: true },
  { id: 'main', label: 'Main feature', core: true },
  { id: 'payments', label: 'Payments' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'admin', label: 'Admin' },
  { id: 'chat', label: 'Chat' },
];
const MVP_CHECKS = [
  'Validate your business idea.', 'Reduce initial development costs.', 'Test real user behavior.',
  'Launch faster.', 'Collect valuable feedback.', 'Improve your product based on market demand.',
];

const WHY = [
  { icon: 'users', title: 'One Team, Complete Ownership.', text: 'Strategy to support, handled together.' },
  { icon: 'clock', title: 'Faster Time to Market.', text: 'Focused scope and short build cycles.' },
  { icon: 'coin', title: 'Startup-Friendly Development.', text: 'Flexible plans that respect early budgets.' },
  { icon: 'layers', title: 'Scalable Architecture.', text: 'A foundation ready for growth.' },
  { icon: 'msg', title: 'Transparent Communication.', text: 'Regular updates and clear progress.' },
  { icon: 'wrench', title: 'Long-Term Technical Support.', text: 'We stay after launch.' },
];

const STACK = [
  ['Frontend', ['React', 'Next.js', 'Angular', 'Vue.js']],
  ['Backend', ['Node.js', 'Python', '.NET', 'PHP']],
  ['Mobile', ['React Native', 'Flutter', 'Kotlin']],
  ['Cloud & Infrastructure', ['AWS', 'Azure', 'Docker', 'Kubernetes']],
  ['Database', ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase']],
];

const BUILD = [
  ['cloud', 'SaaS Platforms'], ['wallet', 'Fintech Applications'], ['cart', 'E-commerce Platforms'], ['heart', 'Healthcare Applications'],
  ['store', 'Marketplace Platforms'], ['phone', 'On-Demand Applications'], ['brief', 'Business Management Software'], ['bot', 'AI-Powered Applications'],
];

const FAQS = [
  ['What is full-cycle startup development?', 'One team handles every stage of your product: strategy, design, development, launch and ongoing support, so nothing gets lost between vendors.'],
  ['How much does it cost to develop a startup application?', 'Cost depends on features, design complexity, integrations and timeline. After a short discovery call we share a clear estimate, and starting with an MVP keeps early spend focused.'],
  ['How long does it take to build an MVP?', 'It varies with scope. A focused MVP is usually built in weeks rather than months, and we confirm a timeline with milestones once requirements are clear.'],
  ['Can you help refine my startup idea?', 'Yes. Our discovery and consulting work helps you define users, core features and an MVP scope before any development begins.'],
  ['Which technologies are best for startup development?', 'It depends on your product. We recommend a stack that is proven, easy to hire for and ready to scale, such as React, Node.js or Python with a cloud database.'],
  ['Can you scale my application after launch?', 'Yes. We build on scalable architecture and cloud infrastructure, so you can add users, features and performance capacity as demand grows.'],
  ['Do you provide ongoing maintenance and support?', 'Yes. We offer updates, bug fixes, security checks, monitoring and feature development after launch.'],
];

/* ---------- Helpers ---------- */
const calm = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Icon = ({ name, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={ICONS[name]} /></svg>
);

const useInView = (ref, threshold = 0.25) => {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) { setSeen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return seen;
};

/* ---------- Hero: the product journey plays on its own, pauses on hover or focus ---------- */
const Hero = ({ contactHref, onExplore }) => {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || calm()) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % HERO_NODES.length), 1800);
    return () => clearInterval(t);
  }, [hold]);
  const pct = Math.round(((active + 1) / HERO_NODES.length) * 100);

  return (
    <section className="sd-hero" aria-labelledby="sd-h-hero">
      <div className="sd-wrap sd-hero-grid">
        <div className="sd-reveal">
          <p className="sd-tag">Full-Cycle Development for Startups</p>
          <h1 id="sd-h-hero">From Startup Idea to Market-Ready Digital Product</h1>
          <p className="sd-lead">Turn your startup vision into a scalable digital product with WellCreator. From initial strategy and UI/UX design to development, deployment, and ongoing support, we manage the entire journey.</p>
          <div className="sd-actions">
            <a className="sd-btn" href={contactHref}>Start Your Startup Journey <Icon name="arrow" size={16} /></a>
            <a className="sd-btn sd-btn-ghost" href="#sd-journey" onClick={onExplore}>Explore Our Process</a>
          </div>
        </div>

        <div className="sd-flow sd-reveal" role="group" aria-label="Startup journey: Idea, Design, Development, Launch, Growth"
          onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="sd-flow-top"><span>Product journey</span><b>{pct}%</b></div>
          <div className="sd-track" aria-hidden="true"><u style={{ width: `${pct}%` }} /></div>
          <ol className="sd-nodes">
            {HERO_NODES.map((n, i) => (
              <li key={n.label} className={i < active ? 'done' : ''}>
                <button type="button" className={`sd-node ${i === active ? 'on' : ''}`} onClick={() => setActive(i)} aria-current={i === active ? 'step' : undefined}>
                  <i><Icon name={n.icon} /></i>
                  <span><span className="sd-full">{n.label}</span><span className="sd-short">{n.short}</span></span>
                </button>
              </li>
            ))}
          </ol>
          <p className="sd-flow-note" key={active}><Icon name="check" size={14} />{HERO_NODES[active].note}</p>
          <span className="sd-chip s1"><Icon name="check" size={14} />MVP scoped</span>
          <span className="sd-chip s2"><Icon name="zap" size={14} />Shipped fast</span>
        </div>
      </div>
    </section>
  );
};

/* ---------- Services: filter by project stage ---------- */
const Services = () => {
  const [stage, setStage] = useState('all');
  const shown = SERVICES.filter((s) => stage === 'all' || s.stage === stage).length;
  return (
    <section className="sd-services" aria-labelledby="sd-h-serv">
      <div className="sd-wrap">
        <h2 id="sd-h-serv" className="sd-reveal">Everything Your Startup Needs to Get Started</h2>
        <div className="sd-filters sd-reveal" role="group" aria-label="Filter services by stage">
          {STAGE_FILTERS.map(([id, label]) => (
            <button key={id} type="button" className={stage === id ? 'on' : ''} aria-pressed={stage === id} onClick={() => setStage(id)}>{label}</button>
          ))}
          <p className="sd-count" role="status" aria-live="polite">{stage === 'all' ? '' : `${shown} of ${SERVICES.length} services`}</p>
        </div>
        <ul className="sd-grid">
          {SERVICES.map((s) => {
            const dim = stage !== 'all' && s.stage !== stage;
            return (
              <li key={s.title} className={`sd-svc sd-reveal ${dim ? 'is-dim' : ''}`}>
                <Icon name={s.icon} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

/* ---------- Journey: tabs that also auto-play while visible ---------- */
const Journey = () => {
  const ref = useRef(null);
  const visible = useInView(ref, 0.3);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(!calm());
  const [hover, setHover] = useState(false);
  const tabs = useRef([]);
  const running = playing && !calm();

  const pick = (k, focus) => { setPlaying(false); setI(k); if (focus && tabs.current[k]) tabs.current[k].focus(); };
  const onKey = (e, k) => {
    let n = null;
    if (e.key === 'ArrowRight') n = (k + 1) % STAGES.length;
    else if (e.key === 'ArrowLeft') n = (k + STAGES.length - 1) % STAGES.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = STAGES.length - 1;
    if (n !== null) { e.preventDefault(); pick(n, true); }
  };
  const s = STAGES[i];

  return (
    <section className="sd-journey" id="sd-journey" aria-labelledby="sd-h-jour" ref={ref}>
      <div className="sd-wrap">
        <h2 id="sd-h-jour" className="sd-reveal">Our Startup Development Journey</h2>
        <div className="sd-tl sd-reveal" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <div className="sd-tl-line" aria-hidden="true"><u style={{ width: `${(i / (STAGES.length - 1)) * 100}%` }} /></div>
          <div className="sd-tabs" role="tablist" aria-label="Development stages">
            {STAGES.map((st, k) => (
              <button key={st.title} type="button" role="tab" id={`sd-t${k}`} aria-controls="sd-tp" aria-selected={i === k} tabIndex={i === k ? 0 : -1}
                ref={(el) => { tabs.current[k] = el; }} className={k < i ? 'done' : ''} onClick={() => pick(k)} onKeyDown={(e) => onKey(e, k)}>
                <b>{String(k + 1).padStart(2, '0')}</b>{st.title}
              </button>
            ))}
          </div>
          <div className="sd-tl-panel" id="sd-tp" role="tabpanel" aria-labelledby={`sd-t${i}`} aria-live={playing ? 'off' : 'polite'} key={i}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul className="sd-tl-tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="sd-tl-ctl">
            <button type="button" className="sd-play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause automatic tour' : 'Play automatic tour'}>
              <Icon name={playing ? 'pause' : 'play'} size={14} />{playing ? 'Pause' : 'Play'}
            </button>
            <span className="sd-tl-timer" aria-hidden="true">
              {running && <i key={i} className={!visible || hover ? 'paused' : ''} style={{ animationDuration: `${STAGE_MS}ms` }}
                onAnimationEnd={() => setI((k) => (k + 1) % STAGES.length)} />}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- MVP: choose what goes into the first release ---------- */
const Mvp = () => {
  const [inMvp, setInMvp] = useState(() => MVP_FEATURES.filter((f) => f.core).map((f) => f.id));
  const toggle = (id) => setInMvp((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const now = MVP_FEATURES.filter((f) => inMvp.includes(f.id));
  const later = MVP_FEATURES.filter((f) => !inMvp.includes(f.id));
  const share = (now.length / MVP_FEATURES.length) * 100;
  const message = now.length === 0 ? 'Add at least one feature to launch.' : share > 50 ? 'A bigger first release means a longer wait for real feedback.' : 'A small, focused scope reaches real users sooner.';

  const chip = (f, isNow) => (
    <button key={f.id} type="button" className={`sd-feat ${isNow ? 'now' : ''}`} onClick={() => toggle(f.id)}
      aria-label={isNow ? `${f.label}: in the MVP. Move to later` : `${f.label}: planned for later. Add to the MVP`}>
      {f.label}<span aria-hidden="true">{isNow ? '×' : '+'}</span>
    </button>
  );

  return (
    <section className="sd-mvp" aria-labelledby="sd-h-mvp">
      <div className="sd-wrap sd-mvp-grid">
        <div className="sd-reveal">
          <p className="sd-tag">Start smart with MVP development</p>
          <h2 id="sd-h-mvp">Build Less. Learn Faster. Grow Smarter.</h2>
          <ul className="sd-checks">
            {MVP_CHECKS.map((c) => <li key={c}><Icon name="check" size={18} />{c}</li>)}
          </ul>
        </div>

        <div className="sd-mvp-vis sd-reveal">
          <p className="sd-hint">Try it: tap a feature to move it in or out of your first release.</p>
          <div className="sd-core">
            <span className="sd-zone">MVP core</span>
            {now.length ? now.map((f) => chip(f, true)) : <em className="sd-empty">Nothing yet</em>}
          </div>
          <div className="sd-full">
            <span className="sd-zone">Later</span>
            {later.length ? later.map((f) => chip(f, false)) : <em className="sd-empty">Everything is in the first release</em>}
          </div>
          <div className="sd-meter-wrap">
            <div className="sd-meter-top"><span>Relative effort to launch</span><b>{Math.round(share)}%</b></div>
            <div className="sd-meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(share)} aria-label="Relative effort to launch (illustrative)"><span style={{ width: `${share}%` }} /></div>
            <p className="sd-meter-note" role="status" aria-live="polite">{message} <small>Illustrative, not an estimate.</small></p>
          </div>
          <div className="sd-loop" aria-hidden="true"><b>Build</b><b>Measure</b><b>Learn</b></div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Why ---------- */
const Why = () => (
  <section className="sd-why" aria-labelledby="sd-h-why">
    <div className="sd-wrap">
      <h2 id="sd-h-why" className="sd-reveal">Why Startups Choose WellCreator</h2>
      <ul className="sd-why-list">
        {WHY.map((w) => (
          <li key={w.title} className="sd-reveal"><Icon name={w.icon} /><p><strong>{w.title}</strong> {w.text}</p></li>
        ))}
      </ul>
    </div>
  </section>
);

/* ---------- Technology stack: sketch your own stack ---------- */
const Tech = ({ contactHref }) => {
  const [picked, setPicked] = useState([]);
  const toggle = (t) => setPicked((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  return (
    <section className="sd-tech" aria-labelledby="sd-h-tech">
      <div className="sd-wrap">
        <h2 id="sd-h-tech" className="sd-reveal">Technology Stack</h2>
        <dl className="sd-stack sd-reveal">
          {STACK.map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.map((t) => <button key={t} type="button" className={picked.includes(t) ? 'on' : ''} aria-pressed={picked.includes(t)} onClick={() => toggle(t)}>{t}</button>)}</dd>
            </div>
          ))}
        </dl>
        <div className="sd-pick sd-reveal" role="status" aria-live="polite">
          {picked.length === 0
            ? <p>Tap technologies above to sketch your stack.</p>
            : (
              <>
                <p><strong>Your stack:</strong> {picked.join(' · ')}</p>
                <span className="sd-pick-actions">
                  <a href={contactHref}>Discuss this stack with us</a>
                  <button type="button" onClick={() => setPicked([])}>Clear</button>
                </span>
              </>
            )}
        </div>
      </div>
    </section>
  );
};

/* ---------- What we can build ---------- */
const Build = () => (
  <section className="sd-build" aria-labelledby="sd-h-build">
    <div className="sd-wrap">
      <h2 id="sd-h-build" className="sd-reveal">What We Can Build for Your Startup</h2>
      <ul className="sd-tiles">
        {BUILD.map(([icon, label]) => <li key={label} className="sd-reveal"><Icon name={icon} />{label}</li>)}
      </ul>
    </div>
  </section>
);

/* ---------- FAQ ---------- */
const Faq = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="sd-faq" aria-labelledby="sd-h-faq">
      <div className="sd-wrap sd-faq-grid">
        <h2 id="sd-h-faq" className="sd-reveal">Frequently Asked Questions</h2>
        <div className="sd-acc sd-reveal">
          {FAQS.map(([q, a], k) => (
            <div key={q} className={`sd-item ${open === k ? 'open' : ''}`}>
              <h3>
                <button type="button" id={`sd-q${k}`} aria-expanded={open === k} aria-controls={`sd-a${k}`} onClick={() => setOpen(open === k ? -1 : k)}>
                  {q}<Icon name="plus" size={18} />
                </button>
              </h3>
              <div className="sd-a" id={`sd-a${k}`} role="region" aria-labelledby={`sd-q${k}`}><p>{a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- Call to action ---------- */
const Cta = ({ contactHref }) => (
  <section className="sd-cta" aria-labelledby="sd-h-cta">
    <div className="sd-wrap sd-cta-box sd-reveal">
      <div>
        <h2 id="sd-h-cta">Have a Startup Idea? Let's Bring It to Life.</h2>
        <p>Partner with WellCreator to transform your idea into a powerful digital product. From your first concept to future growth, we're ready to build with you.</p>
      </div>
      <a className="sd-btn" href={contactHref}>Let's Build Your Startup</a>
    </div>
  </section>
);

/* ---------- Page ---------- */
const FullCycleDevelopment = ({ contactHref = '/contact-us', className = '' }) => {
  const rootRef = useRef(null);

  // Scroll reveal: staggered, and shown immediately without IntersectionObserver or with reduced motion.
  useEffect(() => {
    const els = rootRef.current ? rootRef.current.querySelectorAll('.sd-reveal') : [];
    if (!('IntersectionObserver' in window) || calm()) { els.forEach((el) => el.classList.add('in')); return undefined; }
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.setProperty('--d', `${n++ * 60}ms`);
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const explore = (e) => {
    const el = document.getElementById('sd-journey');
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className={`wc-sd ${className}`.trim()} ref={rootRef}>
      <Hero contactHref={contactHref} onExplore={explore} />
      <Services />
      <Journey />
      <Mvp />
      <Why />
      <Tech contactHref={contactHref} />
      <Build />
      <Faq />
      <Cta contactHref={contactHref} />
    </div>
  );
};

export default FullCycleDevelopment;