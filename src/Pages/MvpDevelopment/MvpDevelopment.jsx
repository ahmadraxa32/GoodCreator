import { useEffect, useRef, useState } from 'react';
import './MvpDevelopment.scss';

/**
 * MVP Development landing page.
 *
 *   <MvpDevelopment contactHref="/contact-us" />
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
  target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  rocket: 'M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2M12 15l-3-3a22 22 0 0 1 2-4 12 12 0 0 1 11-6c0 3-1 8-6 11a22 22 0 0 1-4 2z',
  msg: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  coin: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  refresh: 'M21 12a9 9 0 0 0-15-6.7L3 8M3 3v5h5M3 12a9 9 0 0 0 15 6.7l3-2.7M21 21v-5h-5',
  layers: 'M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  cloud: 'M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 0 1 0 9z',
  phone: 'M7 2h10v20H7zM11 18h2',
  store: 'M3 9l2-6h14l2 6M3 9h18v12H3zM9 21v-6h6v6',
  cart: 'M6 6h15l-2 9H8zM6 6 5 2H2M9 20h.01M18 20h.01',
  zap: 'M13 2 3 14h9l-1 8 10-12h-9z',
  bot: 'M4 8h16v12H4zM12 8V4M9 13h.01M15 13h.01M9 17h6',
  wallet: 'M3 7h18v13H3zM3 7l3-4h12l3 4M16 14h2',
  brief: 'M3 7h18v13H3zM8 7V3h8v4',
  flag: 'M4 22V4M4 4h14l-2 4 2 4H4',
};

const HERO_STOPS = [['bulb', 'Idea'], ['target', 'Core Features'], ['pen', 'MVP Design'], ['code', 'Development'], ['rocket', 'Launch'], ['msg', 'User Feedback']];
const HERO_BASE = [5, 25, 45, 70, 100, 100];
const HERO_SCALE = [0.05, 0.1, 0.15, 0.3, 0.7, 1];
const HERO_SHAPE = [30, 45, 40, 65, 55, 80, 95];
const HERO_FEATS = [['Sign-up', 1], ['Dashboard', 0.8], ['Payments', 0.6]];

const WHAT_CHECKS = ['Focus on Essential Features.', 'Validate Real Market Demand.', 'Reduce Initial Investment.', 'Get Faster User Feedback.', 'Identify Product Improvements.', 'Build with Future Scalability in Mind.'];
const RINGS = [
  { id: 'core', label: 'MVP core', chips: ['Sign-up', 'Main workflow'] },
  { id: 'should', label: 'Should-have', chips: ['Notifications', 'Basic analytics', 'Profile management'] },
  { id: 'future', label: 'Future enhancements', chips: ['Advanced analytics', 'AI-powered features'] },
];

const WHY = [
  { icon: 'clock', title: 'Faster Time to Market', text: 'Launch an initial version of your product without waiting for a fully featured application.' },
  { icon: 'coin', title: 'Lower Development Costs', text: 'Prioritize essential functionality and avoid investing in unnecessary features too early.' },
  { icon: 'users', title: 'Real User Validation', text: 'Understand how actual users interact with your product.' },
  { icon: 'shield', title: 'Reduced Business Risk', text: 'Test your assumptions before committing to a larger development investment.' },
  { icon: 'refresh', title: 'Flexible Product Evolution', text: 'Improve and expand your application based on user feedback.' },
  { icon: 'layers', title: 'Scalable Foundation', text: 'Build your MVP with an architecture that can support future growth.' },
];

const STEPS = [
  ['Idea Discovery', 'Understand your business concept, target audience, goals, and market opportunity.'],
  ['Market & User Research', 'Identify customer needs, validate assumptions, and understand competitors.'],
  ['Feature Prioritization', 'Define essential features and separate MVP requirements from future enhancements.'],
  ['UI/UX Design', 'Create intuitive wireframes, prototypes, and user-friendly interfaces.'],
  ['MVP Development', 'Build, integrate, and test the core functionality of your product.'],
  ['Launch & Validation', 'Deploy the MVP, gather user feedback, analyze results, and plan improvements.'],
];

const BOARD = [
  { id: 'must', title: 'Must-Have Features', icon: 'flag', pick: true, items: ['Core user registration and authentication.', 'Essential product functionality.', 'Basic user dashboard.', 'Main business workflow.', 'Necessary payment or integration functionality where relevant.'] },
  { id: 'should', title: 'Should-Have Features', icon: 'plus', pick: true, items: ['User notifications.', 'Basic analytics.', 'Profile management.', 'Additional workflow improvements.'] },
  { id: 'future', title: 'Future Enhancements', icon: 'rocket', pick: false, items: ['Advanced analytics.', 'AI-powered features.', 'Complex automation.', 'Advanced personalization.', 'Additional integrations.'] },
];
const BOARD_FILTERS = [['all', 'All'], ['must', 'Must-Have'], ['should', 'Should-Have'], ['future', 'Future']];
const BOARD_NOTES = {
  all: 'In your MVP: the Must-Have features, plus a few Should-Have items where they help validate your idea. Future enhancements wait for real feedback.',
  must: 'Essential for launch. Without these, the product cannot deliver its core value.',
  should: 'Valuable additions that improve the experience once the core works.',
  future: 'Ideas to revisit after you have real user feedback and proven demand.',
};

const TYPES = [
  ['cloud', 'SaaS MVP Development', 'Subscription software, launched lean.'],
  ['phone', 'Mobile App MVP Development', 'Core mobile experiences for Android and iOS.'],
  ['store', 'Marketplace MVP Development', 'Connect buyers and sellers from day one.'],
  ['cart', 'E-commerce MVP Development', 'Test products and checkout with real shoppers.'],
  ['zap', 'On-Demand App MVP Development', 'Request-and-fulfil services, focused on the essentials.'],
  ['bot', 'AI-Powered MVP Development', 'Validate AI-driven ideas with a focused first version.'],
  ['wallet', 'Fintech MVP Development', 'Financial products built with care for the basics.'],
  ['brief', 'Business Management MVP Development', 'Internal tools that streamline daily operations.'],
];

const STACK = [
  ['Frontend', ['React', 'Next.js', 'Angular', 'Vue.js'], 'web'],
  ['Backend', ['Node.js', 'Python', '.NET', 'PHP'], 'both'],
  ['Mobile', ['React Native', 'Flutter', 'Kotlin'], 'mobile'],
  ['Database', ['PostgreSQL', 'MongoDB', 'MySQL', 'Firebase'], 'both'],
  ['Cloud & Infrastructure', ['AWS', 'Azure', 'Docker', 'Kubernetes'], 'both'],
];
const PLATFORMS = [['all', 'Web + Mobile'], ['web', 'Web'], ['mobile', 'Mobile']];

const COMPARE = [
  ['Essential features', 'Extensive features'], ['Focused functionality', 'Advanced functionality'], ['Faster initial launch', 'Longer development cycle'],
  ['Initial market validation', 'Mature market offering'], ['Controlled initial investment', 'Larger investment'], ['Feedback-driven improvements', 'Continuous product expansion'],
];

const STAIRS = [
  { title: 'MVP', text: 'Your first version goes live.' },
  { title: 'Validation', items: ['Analyze User Feedback.', 'Monitor Product Performance.'] },
  { title: 'Improvement', items: ['Improve Existing Features.', 'Introduce New Functionality.'] },
  { title: 'Scaling', items: ['Optimize Performance.', 'Scale Infrastructure.', 'Expand to New Markets.'] },
];

const FAQS = [
  ['What is MVP development?', 'MVP development means building the first working version of a product with only its essential features, so you can test your idea with real users before investing in a full build.'],
  ['How long does it take to build an MVP?', 'It depends on scope and complexity. A focused MVP is usually built in weeks rather than months, and we confirm a timeline once your requirements are clear.'],
  ['How much does MVP development cost?', 'Cost depends on the features, design needs, integrations and platforms you choose. Keeping the scope focused controls the initial investment, and we provide a clear estimate after reviewing your idea.'],
  ['What features should an MVP include?', "Only the features needed to solve your users' main problem and test your core assumption, typically sign-up, the main workflow and a basic dashboard."],
  ['Can I add more features after launching my MVP?', 'Yes. We build on a scalable foundation, so you can add features based on user feedback and business priorities.'],
  ['Is MVP development suitable for startups?', 'Yes. It is a popular approach for startups because it limits upfront cost and risk while giving you real market feedback early.'],
  ['Can you develop both web and mobile MVPs?', 'Yes. We build web and mobile MVPs, and we help you decide which platform to start with based on your users and goals.'],
  ['What happens after my MVP is launched?', 'We help you gather and analyze feedback, monitor performance, improve existing features, add new functionality and scale the product as demand grows.'],
];

/* ---------- Helpers ---------- */
const calm = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Icon = ({ name, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={ICONS[name]} /></svg>
);

// once: true stays true after the first time the element is seen; otherwise it follows visibility.
const useInView = (ref, threshold = 0.3, once = false) => {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) { setSeen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); if (once) io.disconnect(); } else if (!once) setSeen(false);
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, once]);
  return seen;
};

// Advances `count` items on a timer while `active` is true. Used by the looping demos.
const useLoop = (active, count, ms, setIndex) => {
  useEffect(() => {
    if (!active || calm()) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), ms);
    return () => clearInterval(t);
  }, [active, count, ms, setIndex]);
};

/* ---------- Hero: the MVP journey drives the dashboard preview ---------- */
const Hero = ({ contactHref, onExplore }) => {
  const [step, setStep] = useState(calm() ? HERO_STOPS.length - 1 : 0);
  const [hold, setHold] = useState(false);
  useLoop(!hold, HERO_STOPS.length, 1800, setStep);

  return (
    <section className="mv-hero" aria-labelledby="mv-h-hero">
      <div className="mv-wrap mv-hero-grid">
        <div className="mv-reveal">
          <p className="mv-tag">MVP Development</p>
          <h1 id="mv-h-hero">Launch Your Product Idea Faster with MVP Development</h1>
          <p className="mv-lead">Have a great idea but don't know where to start? WellCreator helps startups and businesses transform concepts into functional Minimum Viable Products. Validate your idea, reach real users, and build a strong foundation for future growth without unnecessary development costs.</p>
          <div className="mv-actions">
            <a className="mv-btn" href={contactHref}>Build Your MVP <Icon name="arrow" size={16} /></a>
            <a className="mv-btn mv-btn-ghost" href="#mv-process" onClick={onExplore}>Explore Our Process</a>
          </div>
        </div>

        <div className="mv-app mv-reveal" role="group" aria-label="Illustrative MVP dashboard showing development progress from idea to user feedback"
          onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="mv-app-bar"><span /><span /><span /><em>MVP dashboard</em></div>
          <ol className="mv-journey">
            {HERO_STOPS.map(([icon, label], k) => (
              <li key={label}>
                <button type="button" className={`${k === step ? 'on' : ''} ${k < step ? 'done' : ''}`} aria-current={k === step ? 'step' : undefined} onClick={() => setStep(k)}>
                  <Icon name={icon} size={16} />{label}
                </button>
              </li>
            ))}
          </ol>
          <div className="mv-app-body">
            <div className="mv-feats">
              <p>Feature progress</p>
              {HERO_FEATS.map(([name, k]) => (
                <div key={name}><span>{name}</span><i className="bar"><u style={{ width: `${Math.min(100, HERO_BASE[step] * k)}%` }} /></i></div>
              ))}
            </div>
            <div className="mv-users">
              <p>User activity</p>
              <div className="cols">
                {HERO_SHAPE.map((h, k) => <u key={k} className={step >= 4 && k >= 4 ? 'hi' : ''} style={{ height: `${Math.max(6, h * HERO_SCALE[step])}%` }} />)}
              </div>
            </div>
            <div className="mv-ui"><span className="tog" /><span className="btn">Get started</span><span className="chip">v1.0</span></div>
          </div>
          <p className="mv-note">Illustrative preview</p>
        </div>
      </div>
    </section>
  );
};

/* ---------- What is an MVP: nested scope rings that grow outward ---------- */
const What = () => {
  const ref = useRef(null);
  const visible = useInView(ref, 0.35);
  const [ring, setRing] = useState(0);
  const [hold, setHold] = useState(false);
  useLoop(visible && !hold, RINGS.length, 2800, setRing);

  const chips = (k) => RINGS[k].chips.map((c) => <em key={c}>{c}</em>);
  return (
    <section className="mv-what" aria-labelledby="mv-h-what" ref={ref}>
      <div className="mv-wrap mv-what-grid">
        <div className="mv-reveal">
          <p className="mv-tag">What is MVP development?</p>
          <h2 id="mv-h-what">Start Small. Validate Smart. Scale with Confidence.</h2>
          <p>A Minimum Viable Product is the first working version of your product, built with only the essential features. Launching it first lets you learn from real users before building the complete product.</p>
          <ul className="mv-checks">
            {WHAT_CHECKS.map((c) => <li key={c}><Icon name="check" size={18} />{c}</li>)}
          </ul>
        </div>

        <div className="mv-rings mv-reveal" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="mv-ring-picker" role="group" aria-label="Show scope level">
            {RINGS.map((r, k) => <button key={r.id} type="button" className={ring === k ? 'on' : ''} aria-pressed={ring === k} onClick={() => setRing(k)}>{r.label}</button>)}
          </div>
          <div className={`r3 ${ring === 2 ? 'is-on' : ''}`}><span>Future enhancements</span>
            <div className="chips">{chips(2)}</div>
            <div className={`r2 ${ring === 1 ? 'is-on' : ''}`}><span>Should-have</span>
              <div className="chips">{chips(1)}</div>
              <div className={`r1 ${ring === 0 ? 'is-on' : ''}`}><span>MVP core</span>
                <div className="chips">{chips(0)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Why ---------- */
const Why = () => (
  <section className="mv-why" aria-labelledby="mv-h-why">
    <div className="mv-wrap">
      <h2 id="mv-h-why" className="mv-reveal">Why Build an MVP with WellCreator?</h2>
      <div className="mv-adv">
        {WHY.map((w, k) => (
          <article key={w.title} className={`mv-reveal ${k === 0 ? 'mv-feature' : ''}`}>
            <Icon name={w.icon} /><h3>{w.title}</h3><p>{w.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Process: steps light up in order, click any step, replay ---------- */
const Process = () => {
  const ref = useRef(null);
  const seen = useInView(ref, 0.3, true);
  const [lit, setLit] = useState(0);
  const timers = useRef([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const play = () => {
    clear(); setLit(0);
    STEPS.forEach((_, k) => timers.current.push(setTimeout(() => setLit(k + 1), calm() ? 0 : 350 + k * 350)));
  };
  useEffect(() => { if (seen) play(); return clear; }, [seen]); // eslint-disable-line react-hooks/exhaustive-deps
  const jump = (k) => { clear(); setLit(k + 1); };

  return (
    <section className="mv-process" id="mv-process" aria-labelledby="mv-h-proc" ref={ref}>
      <div className="mv-wrap">
        <div className="mv-process-head mv-reveal">
          <h2 id="mv-h-proc">From Startup Idea to Working MVP</h2>
          <button type="button" className="mv-replay" onClick={play}><Icon name="refresh" size={14} />Replay</button>
        </div>
        <ol className="mv-track" style={{ '--fill': `${lit <= 1 ? 0 : ((lit - 1) / (STEPS.length - 1)) * 100}%` }}>
          {STEPS.map(([title, text], k) => (
            <li key={title} className={k < lit ? 'on' : ''}>
              <button type="button" onClick={() => jump(k)} aria-label={`Step ${k + 1}: ${title}`}><b>{String(k + 1).padStart(2, '0')}</b></button>
              <h3>{title}</h3><p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

/* ---------- Feature board: tick what goes into your MVP ---------- */
const Board = () => {
  const [f, setF] = useState('all');
  const [picked, setPicked] = useState(() => BOARD[0].items.map((_, k) => `must-${k}`));
  const toggle = (id) => setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const count = (g) => picked.filter((id) => id.startsWith(`${g}-`)).length;
  const mustMissing = BOARD[0].items.length - count('must');
  const shouldCount = count('should');

  return (
    <section className="mv-board-sec" aria-labelledby="mv-h-feat">
      <div className="mv-wrap">
        <div className="mv-board-head mv-reveal">
          <div><p className="mv-tag">What should your MVP include?</p><h2 id="mv-h-feat">Only the Features That Matter Most</h2></div>
          <div className="mv-seg" role="group" aria-label="Highlight a feature group">
            {BOARD_FILTERS.map(([id, label]) => <button key={id} type="button" aria-pressed={f === id} onClick={() => setF(id)}>{label}</button>)}
          </div>
        </div>
        <div className="mv-board mv-reveal" data-f={f}>
          {BOARD.map((g) => (
            <div key={g.id} className={`col ${g.id}`}>
              <h3><Icon name={g.icon} size={18} />{g.title}</h3>
              <ul>
                {g.items.map((item, k) => {
                  const id = `${g.id}-${k}`;
                  return g.pick ? (
                    <li key={id}><label><input type="checkbox" checked={picked.includes(id)} onChange={() => toggle(id)} /><span>{item}</span></label></li>
                  ) : <li key={id}>{item}</li>;
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="mv-board-note" role="status" aria-live="polite">
          <p>{BOARD_NOTES[f]}</p>
          <p className={`mv-tally ${mustMissing ? 'warn' : ''}`}>
            Your MVP: <strong>{count('must')} of {BOARD[0].items.length}</strong> Must-Have and <strong>{shouldCount}</strong> Should-Have selected.
            {mustMissing > 0 ? ' Without all Must-Have features the product may not deliver its core value.' : ' Future enhancements wait for real feedback.'}
          </p>
        </div>
      </div>
    </section>
  );
};

/* ---------- Types ---------- */
const Types = () => (
  <section className="mv-types" aria-labelledby="mv-h-types">
    <div className="mv-wrap">
      <h2 id="mv-h-types" className="mv-reveal">What Types of MVPs Can We Build?</h2>
      <ul className="mv-type-list">
        {TYPES.map(([icon, title, text]) => (
          <li key={title} className="mv-reveal"><i><Icon name={icon} /></i><div><h3>{title}</h3><p>{text}</p></div></li>
        ))}
      </ul>
    </div>
  </section>
);

/* ---------- Tech stack: pick a platform to see which groups apply ---------- */
const Tech = () => {
  const [platform, setPlatform] = useState('all');
  const relevant = (g) => platform === 'all' || g === 'both' || g === platform;
  const caption = { all: 'A web and mobile MVP draws on every group.', web: 'A web MVP uses Frontend, Backend, Database and Cloud.', mobile: 'A mobile MVP uses Mobile, Backend, Database and Cloud.' }[platform];
  return (
    <section className="mv-tech" aria-labelledby="mv-h-tech">
      <div className="mv-wrap">
        <div className="mv-tech-head mv-reveal">
          <h2 id="mv-h-tech">Our Technology Stack</h2>
          <div className="mv-seg" role="group" aria-label="Choose a platform">
            {PLATFORMS.map(([id, label]) => <button key={id} type="button" aria-pressed={platform === id} onClick={() => setPlatform(id)}>{label}</button>)}
          </div>
        </div>
        <div className="mv-stack mv-reveal">
          {STACK.map(([group, items, g]) => (
            <div key={group} className={relevant(g) ? '' : 'is-dim'}><h3>{group}</h3><ul>{items.map((t) => <li key={t}>{t}</li>)}</ul></div>
          ))}
        </div>
        <p className="mv-stack-note" role="status" aria-live="polite">{caption}</p>
      </div>
    </section>
  );
};

/* ---------- MVP vs full-scale: drag the slider ---------- */
const Compare = () => {
  const [v, setV] = useState(0);
  const side = v < 50 ? 'mvp' : 'full';
  return (
    <section className="mv-cmp" aria-labelledby="mv-h-cmp">
      <div className="mv-wrap">
        <div className="mv-cmp-head mv-reveal">
          <h2 id="mv-h-cmp">MVP vs Full-Scale Product</h2>
          <label className="mv-slider">Drag to compare
            <span><b>MVP</b><input type="range" min="0" max="100" value={v} onChange={(e) => setV(Number(e.target.value))} aria-label="Compare MVP and full-scale product" /><b>Full-Scale</b></span>
          </label>
        </div>
        <div className="mv-table mv-reveal" data-side={side}>
          <div className="hd"><span className="m">MVP</span><span className="f">Full-Scale Product</span></div>
          {COMPARE.map(([m, f]) => <div className="rw" key={m}><span className="m">{m}</span><span className="f">{f}</span></div>)}
        </div>
        <div className="mv-time mv-reveal" data-side={side}>
          <p>Relative time to first launch <small>(illustrative)</small></p>
          <div className="mv-time-row m"><span>MVP</span><i className="bar"><u /></i></div>
          <div className="mv-time-row f"><span>Full-Scale</span><i className="bar"><u /></i></div>
        </div>
      </div>
    </section>
  );
};

/* ---------- After launch: climb the stairs ---------- */
const After = () => {
  const ref = useRef(null);
  const visible = useInView(ref, 0.35);
  const [at, setAt] = useState(0);
  const [hold, setHold] = useState(false);
  useLoop(visible && !hold, STAIRS.length, 2200, setAt);
  return (
    <section className="mv-after" aria-labelledby="mv-h-after" ref={ref}>
      <div className="mv-wrap">
        <div className="mv-reveal">
          <p className="mv-tag">What happens after your MVP launch?</p>
          <h2 id="mv-h-after">Your MVP Is Just the Beginning</h2>
        </div>
        <ol className="mv-stairs" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          {STAIRS.map((s, k) => (
            <li key={s.title} className={`s${k + 1} mv-reveal ${k <= at ? 'lit' : ''} ${k === at ? 'now' : ''}`}>
              <h3><button type="button" onClick={() => setAt(k)} aria-current={k === at ? 'step' : undefined}>{s.title}</button></h3>
              {s.text && <p>{s.text}</p>}
              {s.items && <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

/* ---------- FAQ ---------- */
const Faq = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="mv-faq" aria-labelledby="mv-h-faq">
      <div className="mv-wrap mv-faq-grid">
        <h2 id="mv-h-faq" className="mv-reveal">Frequently Asked Questions</h2>
        <div className="mv-acc mv-reveal">
          {FAQS.map(([q, a], k) => (
            <div key={q} className={`mv-item ${open === k ? 'open' : ''}`}>
              <h3><button type="button" id={`mv-q${k}`} aria-expanded={open === k} aria-controls={`mv-a${k}`} onClick={() => setOpen(open === k ? -1 : k)}>{q}<Icon name="plus" size={18} /></button></h3>
              <div className="mv-a" id={`mv-a${k}`} role="region" aria-labelledby={`mv-q${k}`}><p>{a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- CTA: the progress path fills when it comes into view ---------- */
const CTA_STOPS = ['Idea', 'MVP', 'Launch', 'Growth'];
const Cta = ({ contactHref }) => {
  const ref = useRef(null);
  const seen = useInView(ref, 0.4, true);
  const [lit, setLit] = useState(0);
  useEffect(() => {
    if (!seen) return undefined;
    if (calm()) { setLit(CTA_STOPS.length); return undefined; }
    const timers = CTA_STOPS.map((_, k) => setTimeout(() => setLit(k + 1), 300 + k * 450));
    return () => timers.forEach(clearTimeout);
  }, [seen]);
  return (
    <section className="mv-cta" aria-labelledby="mv-h-cta">
      <div className="mv-wrap mv-cta-box mv-reveal" ref={ref}>
        <div>
          <h2 id="mv-h-cta">Your Idea Deserves a Real-World Test.</h2>
          <p>Turn your vision into a working product, validate your market, and take the first confident step toward building something bigger with WellCreator.</p>
          <div className="mv-prog" aria-hidden="true">
            <i className="bar"><u style={{ width: `${(lit / CTA_STOPS.length) * 100}%` }} /></i>
            <span>{CTA_STOPS.map((s, k) => <em key={s} className={k < lit ? 'on' : ''}>{s}</em>)}</span>
          </div>
        </div>
        <a className="mv-btn" href={contactHref}>Start Building Your MVP</a>
      </div>
    </section>
  );
};

/* ---------- Page ---------- */
const MvpDevelopment = ({ contactHref = '/contact-us', className = '' }) => {
  const rootRef = useRef(null);

  // Scroll reveal: staggered, and shown immediately without IntersectionObserver or with reduced motion.
  useEffect(() => {
    const els = rootRef.current ? rootRef.current.querySelectorAll('.mv-reveal') : [];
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
    const el = document.getElementById('mv-process');
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className={`wc-mv ${className}`.trim()} ref={rootRef}>
      <Hero contactHref={contactHref} onExplore={explore} />
      <What />
      <Why />
      <Process />
      <Board />
      <Types />
      <Tech />
      <Compare />
      <After />
      <Faq />
      <Cta contactHref={contactHref} />
    </div>
  );
};

export default MvpDevelopment;