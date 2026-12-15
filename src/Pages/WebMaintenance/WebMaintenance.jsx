import { useEffect, useRef, useState } from "react";
import "./WebMaintenance.scss";

const TITLE = "Website Maintenance Services & Support | WellCreator";
const DESC =
  "Ongoing website maintenance: updates, security, backups, performance, uptime monitoring and WordPress support from WellCreator.";
const URL_ = "https://wellcreator.com/web-maintenance"; // canonical placeholder

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pick = (list, n) => list[n % list.length];

/* ticks only while the element is on screen and the tab is visible */
function useLive(ms) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const [seen, setSeen] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setOn(e.isIntersecting);
      if (e.isIntersecting) setSeen(true);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on || reduced()) return undefined;
    const id = setInterval(() => !document.hidden && setN((x) => x + 1), ms);
    return () => clearInterval(id);
  }, [on, ms]);
  return [ref, n, seen];
}

function Num({ to, unit = "" }) {
  const [v, setV] = useState(0);
  const last = useRef(0);
  useEffect(() => {
    if (reduced()) return setV(to);
    let raf;
    const from = last.current;
    const start = performance.now();
    const step = (now) => {
      const p = Math.max(0, Math.min((now - start) / 700, 1));
      last.current = Math.round(from + (to - from) * p);
      setV(last.current);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return (
    <>
      {v}
      {unit}
    </>
  );
}

const Section = ({ title, text, ms = 1800, dark, id, children }) => {
  const [ref, n, seen] = useLive(ms);
  return (
    <section
      ref={ref}
      id={id}
      className={`sec${dark ? " sec--dark" : ""}${seen ? " seen" : ""}`}
    >
      <div className="wrap">
        <h2>{title}</h2>
        <p className="intro">{text}</p>
        {children(n)}
      </div>
    </section>
  );
};
const Panel = ({ title, children }) => (
  <div className="panel">
    <div className="panel__bar">
      <b>{title}</b>
      <em>DEMO DATA</em>
    </div>
    {children}
  </div>
);
const Rows = ({ items, states, n }) => (
  <ul className="rows">
    {items.map((x, i) => {
      const s = (n + items.length - i) % states.length;
      return (
        <li key={x}>
          <span>{x}</span>
          <em className={`s${s}`}>{states[s]}</em>
        </li>
      );
    })}
  </ul>
);
const Log = ({ lines, n, size = 4 }) => (
  <ol className="log">
    {Array.from({ length: size }, (_, i) => (
      <li key={n + i}>{pick(lines, n + i)}</li>
    ))}
  </ol>
);
const Metrics = ({ items, n }) => (
  <div className="metrics">
    {items.map(([label, base, unit, swing], i) => (
      <div key={label}>
        <small>{label}</small>
        <b>
          <Num to={base + (swing ? (n * 7 + i * 3) % swing : 0)} unit={unit} />
        </b>
        <i style={{ "--w": `${55 + ((n * 11 + i * 17) % 45)}%` }} />
      </div>
    ))}
  </div>
);

/* auto rotating tabs; pause on hover and keyboard focus */
function Tabs({ names, children }) {
  const [tab, setTab] = useState(0);
  const [hold, setHold] = useState(false);
  const [ref, n] = useLive(1500);
  useEffect(() => {
    if (n && n % 5 === 0 && !hold) setTab((t) => (t + 1) % names.length);
  }, [n]);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="tabs">
        {names.map((x, i) => (
          <button
            type="button"
            key={x}
            aria-pressed={i === tab}
            onClick={() => setTab(i)}
          >
            {x}
          </button>
        ))}
      </div>
      <div className="fade" key={tab}>
        {children(tab, n)}
      </div>
    </div>
  );
}

const LOG = [
  "uptime check: 200 OK",
  "plugin update tested on staging",
  "database backup verified",
  "firewall blocked a login attempt",
  "SSL certificate valid",
  "image cache rebuilt",
  "form delivery test passed",
];

const SERVICES = [
  [
    "Website Updates & Management",
    "Planned core and software updates, tested before they reach your live site.",
  ],
  [
    "Security Monitoring & Protection",
    "Scans, hardening and review of suspicious activity.",
  ],
  [
    "Website Backup & Recovery",
    "Scheduled copies of files and data, with a clear restore process.",
  ],
  [
    "Performance Optimization",
    "Faster pages through caching, image and code improvements.",
  ],
  [
    "Bug Fixing & Technical Support",
    "Diagnosis and repair of broken layouts, forms and features.",
  ],
  [
    "WordPress & CMS Maintenance",
    "Care for WordPress and other content management systems.",
  ],
  [
    "Database Maintenance",
    "Clean-up and optimisation to keep queries efficient.",
  ],
  [
    "Uptime Monitoring",
    "Regular availability checks with alerts when something fails.",
  ],
  [
    "Plugin & Theme Updates",
    "Compatibility checks and safe updates for extensions and themes.",
  ],
  [
    "Content & Website Management",
    "Text, image and page changes handled for you.",
  ],
];

function Mini({ i, n }) {
  const k = n % 4;
  if (i === 0)
    return (
      <div className="mini mono">
        v6.{k} → v6.{k + 1} <b>{k === 3 ? "released" : "staging"}</b>
      </div>
    );
  if (i === 1)
    return (
      <div className="mini">
        <span className="radar" />{" "}
        {k === 2 ? "1 threat blocked" : "Scanning files"}
      </div>
    );
  if (i === 2)
    return (
      <div className="mini">
        <span className="ring" style={{ "--v": `${(k + 1) * 25}%` }} />{" "}
        {k === 3 ? "Verified" : "Copying"}
      </div>
    );
  if (i === 3)
    return (
      <div className="mini versus">
        <span>
          Before 4.1s
          <i style={{ width: "90%" }} />
        </span>
        <span>
          After {[3.2, 2.4, 1.9, 1.6][k]}s
          <i style={{ width: `${[70, 55, 42, 34][k]}%` }} />
        </span>
      </div>
    );
  if (i === 4)
    return (
      <div className="mini">
        Ticket: checkout button{" "}
        <b>{["New", "Diagnosing", "Fixing", "Resolved"][k]}</b>
      </div>
    );
  if (i === 5)
    return (
      <div className="mini chips">
        {["Core", "Media", "Users", "Forms"].map((x, j) => (
          <span key={x} className={j <= k ? "on" : ""}>
            {x}
          </span>
        ))}
      </div>
    );
  if (i === 6)
    return (
      <div className="mini cells">
        {Array.from({ length: 16 }, (_, j) => (
          <i key={j} className={j < (k + 1) * 4 ? "on" : ""} />
        ))}
      </div>
    );
  if (i === 7)
    return (
      <div className="mini beats">
        {Array.from({ length: 20 }, (_, j) => (
          <i key={j} className={(j + n) % 19 === 0 ? "down" : ""} />
        ))}
      </div>
    );
  if (i === 8)
    return (
      <ul className="mini checks">
        {["SEO plugin", "Shop theme", "Forms"].map((x, j) => (
          <li key={x}>
            {j < k ? "✓" : "○"} {x}
          </li>
        ))}
      </ul>
    );
  return (
    <div className="mini mono">
      {"Spring offer now live".slice(0, 5 + k * 6)}▌
    </div>
  );
}

const FLOW = [
  "Website Assessment",
  "Technical Audit",
  "Maintenance Planning",
  "Implementation",
  "Testing & Verification",
  "Continuous Monitoring",
  "Reporting",
];
const WHY = [
  [
    "Proactive maintenance",
    "Issues are looked for before visitors find them.",
    ["Checking links", "Reviewing updates"],
  ],
  [
    "Security-focused approach",
    "Updates and access are handled with care.",
    ["Reviewing logins", "Patching plugin"],
  ],
  [
    "Reliable technical support",
    "One place to report problems and follow progress.",
    ["Ticket received", "Fix in review"],
  ],
  [
    "Performance optimization",
    "Speed is reviewed as your content grows.",
    ["Compressing images", "Refreshing cache"],
  ],
  [
    "Transparent reporting",
    "Clear notes on what was checked and changed.",
    ["Compiling notes", "Report ready"],
  ],
  [
    "Scalable maintenance solutions",
    "Support that can grow with your site.",
    ["One site", "Several sites"],
  ],
];
/* edit prices and inclusions here */

/* 1) Replace the existing PLANS array (and delete the old hasPrice helper) with this.
      Fill in each `null` from https://wellcreator.com/our-packages. Leave null where nothing is published
      and the card shows "Custom Quote". Copy price text exactly as published, including the currency symbol. */
const PLANS = [
  {
    name: "Essential Maintenance",
    description: "Monthly maintenance with email support",
    price: null, 
    billing: null,
    yearly: null,
    frequency: "Monthly maintenance",
    support: "Email support",
    features: [
      { text: "Core and plugin updates" },
      { text: "Scheduled website backups" },
      { text: "Uptime monitoring" },
      { text: "Basic security checks" },
      { text: "Monthly maintenance summary" },
    ],
    cta: { label: "Choose Essential", href: "#contact" },
  },
  {
    name: "Professional Maintenance",
    description: "Fortnightly maintenance with email and ticket support",
    price: null,
    billing: null,
    yearly: null,
    frequency: "Fortnightly maintenance",
    support: "Email and ticket support",
    features: [
      { text: "Everything in Essential", inherit: true },
      { text: "Fortnightly maintenance checks", premium: true },
      { text: "Advanced security monitoring", premium: true },
      { text: "Performance optimization", premium: true },
      { text: "Minor content updates", premium: true },
      { text: "Detailed maintenance reports", premium: true },
    ],
    cta: { label: "Choose Professional", href: "#contact" },
  },
  {
    name: "Advanced Maintenance",
    description: "Weekly maintenance with priority queue support",
    price: null,
    billing: null,
    yearly: null,
    frequency: "Weekly maintenance",
    support: "Priority queue support",
    features: [
      { text: "Everything in Professional", inherit: true },
      { text: "Weekly maintenance checks", premium: true },
      { text: "Database optimization", premium: true },
      { text: "Staging and update testing", premium: true },
      { text: "Recovery assistance", premium: true },
      { text: "Detailed technical reports", premium: true },
    ],
    cta: { label: "Choose Advanced", href: "#contact" },
  },
];

const FAQS = [
  [
    "What is website maintenance?",
    "The ongoing work of updating, securing, backing up, monitoring and improving a live website.",
  ],
  [
    "Why does a website need regular maintenance?",
    "Software, browsers and threats change. Regular care reduces breakages, security risk and slow pages.",
  ],
  [
    "How often should a website be maintained?",
    "It depends on how busy and complex the site is. Many tasks suit a weekly or monthly schedule.",
  ],
  [
    "Do you provide WordPress maintenance?",
    "Yes, including core, plugin and theme updates.",
  ],
  [
    "Do you handle security updates?",
    "Yes. Security updates and checks are part of our maintenance work. No site can be made risk-free.",
  ],
  [
    "Do you provide website backups?",
    "Yes. Backup frequency and retention are agreed as part of your plan.",
  ],
  [
    "Can you maintain an existing website?",
    "Yes. We start with an assessment, even if someone else built it.",
  ],
  [
    "What happens if my website goes offline?",
    "Monitoring raises an alert, then the cause is investigated and a recovery step agreed. Timing depends on your plan and the cause.",
  ],
  [
    "Can I request emergency technical support?",
    "You can raise an urgent request. Ask us what availability your plan includes.",
  ],
];

function Inquiry({ onSubmit }) {
  const [v, setV] = useState({ name: "", email: "", site: "", message: "" });
  const [status, setStatus] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    if (!onSubmit) return setStatus("Preview mode: nothing was sent.");
    try {
      await onSubmit(v);
      setStatus("Thank you. Your enquiry has been received.");
    } catch {
      setStatus("Not sent. Please email info@wellcreator.com.");
    }
  };
  const field = (name, label, type = "text") => (
    <label>
      {label}
      <input
        name={name}
        type={type}
        required
        value={v[name]}
        onChange={(e) => setV({ ...v, [name]: e.target.value })}
      />
    </label>
  );
  return (
    <form onSubmit={submit}>
      {field("name", "Name")}
      {field("email", "Email", "email")}
      {field("site", "Website address")}
      <label>
        How can we help?
        <textarea
          required
          rows="3"
          value={v.message}
          onChange={(e) => setV({ ...v, message: e.target.value })}
        />
      </label>
      <div className="mono preview">
        ticket draft: {v.site || "your-site.com"} ·{" "}
        {v.message ? "details added" : "awaiting details"}
      </div>
      <button className="btn">Get Started With Website Maintenance</button>
      {status && <p role="status">{status}</p>}
    </form>
  );
}
/* 1) Paste this helper next to the PLANS array (above export default function WebMaintenance).
      PLANS itself is unchanged. */
const hasPrice = (price) => /\d/.test(price); // "Add price" placeholders show as Custom Quote

const Tick = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12l5 5 9-10" />
  </svg>
);


export default function WebMaintenance({ onSubmit }) {
  useEffect(() => {
    const before = document.title;
    document.title = TITLE;
    const tags = [
      ["meta", { name: "description", content: DESC }],
      ["meta", { property: "og:title", content: TITLE }],
      ["meta", { property: "og:description", content: DESC }],
      ["meta", { property: "og:type", content: "website" }],
      ["meta", { property: "og:url", content: URL_ }],
      ["link", { rel: "canonical", href: URL_ }],
    ].map(([tag, attrs]) => {
      const el = document.createElement(tag);
      Object.entries(attrs).forEach(([k, val]) => el.setAttribute(k, val));
      return document.head.appendChild(el);
    });
    return () => {
      document.title = before;
      tags.forEach((el) => el.remove());
    };
  }, []);
  const [heroRef, h] = useLive(1700);

  return (
    <div className="web-maintenance">
      <header className="hero" ref={heroRef}>
        <div className="wrap split">
          <div>
            <h1>
              Website Maintenance That <span>Never Sleeps</span>
            </h1>
            <p>
              Website maintenance and support services that keep your site
              updated, backed up, monitored and performing, so you can focus on
              your business.
            </p>
            <div className="actions">
              <a className="btn" href="#contact">
                Get a Maintenance Plan
              </a>
              <a className="btn btn--ghost" href="#services">
                Explore Our Services
              </a>
            </div>
            <ul className="trust">
              <li>✓ WordPress and CMS care</li>
              <li>✓ Backups and recovery</li>
              <li>✓ Clear reporting</li>
            </ul>
          </div>
          <Panel title="Site monitor · your-site.com">
            <Metrics
              n={h}
              items={[
                ["Uptime", 99, "%"],
                ["Server load", 31, "%", 18],
                ["Performance", 91, "/100", 7],
              ]}
            />
            <Rows
              n={h >> 1}
              items={["Security", "Backup"]}
              states={["Checking", "Healthy", "Healthy"]}
            />
            <Log lines={LOG} n={h} size={3} />
          </Panel>
        </div>
      </header>

      <main>
        <Section
          title="Website Health Command Center"
          text="Availability, speed, security and data health in one view."
        >
          {(n) => (
            <div className="split">
              <Panel title="Health overview">
                <Metrics
                  n={n}
                  items={[
                    ["Availability", 99, "%"],
                    ["Server response", 180, "ms", 90],
                    ["Page performance", 90, "/100", 8],
                    ["Security health", 94, "%", 5],
                    ["Database queries", 42, "/s", 30],
                    ["SSL days left", 74, " days"],
                  ]}
                />
              </Panel>
              <Panel title="Activity log">
                <Log lines={LOG} n={n} size={7} />
              </Panel>
            </div>
          )}
        </Section>

        <Section
          id="services"
          title="Our Web Maintenance Services"
          text="Website management services covering the day-to-day and the unexpected."
        >
          {(n) => (
            <div className="services">
              {SERVICES.map(([t, d], i) => (
                <article key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <Mini i={i} n={n + i} />
                </article>
              ))}
            </div>
          )}
        </Section>

        <Section
          dark
          title="Live Website Security Monitoring"
          text="Website security maintenance, from scanning to alert handling."
        >
          {() => (
            <Tabs names={["Security scan", "Firewall", "Alerts"]}>
              {(tab, n) => (
                <Panel title="Security console">
                  {tab === 0 && (
                    <Rows
                      n={n}
                      items={[
                        "Malware scan",
                        "Vulnerability check",
                        "SSL verification",
                        "File integrity",
                      ]}
                      states={["Queued", "Running", "Passed", "Passed"]}
                    />
                  )}
                  {tab === 1 && (
                    <Log
                      n={n}
                      size={6}
                      lines={[
                        "ALLOW GET /home",
                        "BLOCK repeated login attempts",
                        "ALLOW GET /services",
                        "BLOCK suspicious query string",
                        "RATE-LIMIT /wp-login",
                        "ALLOW POST /contact",
                      ]}
                    />
                  )}
                  {tab === 2 && (
                    <Rows
                      n={n}
                      items={[
                        "Unusual login location",
                        "Outdated plugin",
                        "Traffic spike",
                      ]}
                      states={["Open", "Reviewing", "Resolved"]}
                    />
                  )}
                </Panel>
              )}
            </Tabs>
          )}
        </Section>

        <Section
          ms={1400}
          title="Website Backup & Recovery"
          text="Scheduled, verified backups and a defined route back if something goes wrong."
        >
          {(n) => {
            const steps = [
              "Scheduled backup",
              "File backup",
              "Database backup",
              "Verification",
              "Cloud sync",
              "Recovery test",
            ];
            const at = n % (steps.length + 1);
            return (
              <Panel title="Backup manager">
                <ol className="timeline">
                  {steps.map((x, i) => (
                    <li
                      key={x}
                      className={i < at ? "done" : i === at ? "now" : ""}
                    >
                      <b>{x}</b>
                      <small>
                        {i < at
                          ? "Complete"
                          : i === at
                            ? "In progress"
                            : "Waiting"}
                      </small>
                    </li>
                  ))}
                </ol>
                <div className="bar">
                  <i style={{ width: `${(at / steps.length) * 100}%` }} />
                </div>
              </Panel>
            );
          }}
        </Section>

        <Section
          ms={2600}
          title="Website Performance Optimization"
          text="Core Web Vitals, caching, images and database tuning. All figures are illustrative demo data."
        >
          {(n) => {
            const after = n % 2 === 0;
            const pts = (
              after ? [60, 52, 40, 34, 26, 20] : [20, 18, 30, 22, 34, 28]
            )
              .map((y, i) => `${i * 60},${y}`)
              .join(" ");
            return (
              <div className="split">
                <Panel
                  title={after ? "After optimization" : "Before optimization"}
                >
                  <Metrics
                    n={0}
                    items={[
                      ["LCP", after ? 18 : 41, " ×0.1s"],
                      ["INP", after ? 120 : 380, "ms"],
                      ["CLS", after ? 4 : 21, " ×0.01"],
                    ]}
                  />
                  <svg
                    className="chart"
                    viewBox="0 0 300 70"
                    role="img"
                    aria-label="Illustrative load time trend"
                  >
                    <polyline key={n} points={pts} pathLength="1" />
                  </svg>
                </Panel>
                <Panel title="Optimization tasks">
                  <Rows
                    n={n}
                    items={[
                      "Image compression",
                      "Browser caching",
                      "Database clean-up",
                      "Script and style loading",
                    ]}
                    states={["Analysing", "Applying", "Done"]}
                  />
                </Panel>
              </div>
            );
          }}
        </Section>

        <Section
          ms={900}
          dark
          title="Continuous Website Monitoring"
          text="Automatic checks, incident detection, alerts and recovery status."
        >
          {(n) => {
            const phase = n % 24;
            const state =
              phase < 14
                ? "Operational"
                : phase < 17
                  ? "Incident detected"
                  : phase < 20
                    ? "Recovering"
                    : "Recovered";
            return (
              <Panel title={`Monitor: ${state}`}>
                <div className="beats beats--big">
                  {Array.from({ length: 40 }, (_, i) => {
                    const p = (n - 39 + i + 240) % 24;
                    return (
                      <i
                        key={i}
                        className={p >= 14 && p < 17 ? "down" : ""}
                        style={{
                          height: `${50 + (((n - 39 + i + 240) * 13) % 50)}%`,
                        }}
                      />
                    );
                  })}
                </div>
                <p className="toast" key={state}>
                  {phase < 14
                    ? `Health check passed · ${160 + (n % 7) * 12}ms`
                    : phase < 17
                      ? "Alert sent to support team"
                      : phase < 20
                        ? "Service restarting"
                        : "Availability restored"}
                </p>
              </Panel>
            );
          }}
        </Section>

        <Section
          ms={1500}
          title="Our Maintenance Workflow"
          text="A repeatable process for ongoing website maintenance."
        >
          {(n) => (
            <ol className="wm-flow">
              {FLOW.map((x, i) => (
                <li
                  key={x}
                  className={i < n % 7 ? "done" : i === n % 7 ? "now" : ""}
                >
                  <span className="wm-flow__number">{i + 1}</span>
                  <b className="wm-flow__title">{x}</b>
                  {i === n % 7 && <em>Currently active</em>}
                </li>
              ))}
            </ol>
          )}
        </Section>

        <Section
          title="Website Maintenance Control Panel"
          text="Overview, tasks and support activity, rotating automatically."
        >
          {() => (
            <Tabs
              names={[
                "Website Overview",
                "Maintenance Tasks",
                "Support & Activity",
              ]}
            >
              {(tab, n) => (
                <Panel title="Control panel">
                  {tab === 0 && (
                    <Metrics
                      n={n}
                      items={[
                        ["Pages checked", 48, "", 12],
                        ["Updates pending", 2, "", 4],
                        ["Backups stored", 14, ""],
                      ]}
                    />
                  )}
                  {tab === 1 && (
                    <div className="board">
                      {["To do", "In progress", "Done"].map((col, c) => (
                        <div key={col}>
                          <b>{col}</b>
                          {[
                            "Update CMS",
                            "Test forms",
                            "Compress media",
                            "Review logs",
                          ]
                            .filter((_, i) => (i + n) % 3 === c)
                            .map((x) => (
                              <span key={x}>{x}</span>
                            ))}
                        </div>
                      ))}
                    </div>
                  )}
                  {tab === 2 && (
                    <>
                      <Rows
                        n={n}
                        items={[
                          "Contact form error",
                          "Change homepage banner",
                          "Add team member",
                        ]}
                        states={["New", "Assigned", "In progress", "Closed"]}
                      />
                      <Log lines={LOG} n={n} size={3} />
                    </>
                  )}
                </Panel>
              )}
            </Tabs>
          )}
        </Section>

        <Section
          ms={2200}
          title="Why Choose WellCreator"
          text="Website support services built around care and clear communication."
        >
          {(n) => (
            <div className="why">
              {WHY.map(([t, d, states], i) => (
                <div key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <div className="mini" key={pick(states, n + i)}>
                    <span className="radar" />
                    {pick(states, n + i)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Section>

<Section ms={1400} title="Maintenance Plans" text="Choose a starting point. We confirm price and scope before work begins.">
  {(n) => (
    <div className="plans">
      {PLANS.map((plan, p) => {
        const inherited = plan.features.find((f) => f.inherit);
        const own = plan.features.filter((f) => !f.inherit);
        return (
          <article key={plan.name} className={`plan${p === 1 ? " hot" : ""}${n % 3 === p ? " glow" : ""}`}>
            {p === 1 && <span className="plan__badge">Most Popular</span>}
            <header className="plan__top">
              <h3>{plan.name}</h3>
              <p className="plan__desc">{plan.description}</p>
              <p className={`price${plan.price ? "" : " price--quote"}`}>{plan.price || "Custom Quote"}</p>
              {plan.price && plan.billing && <p className="plan__billing">{plan.billing}</p>}
              {plan.price && plan.yearly && <p className="plan__billing">{plan.yearly}</p>}
              <div className="plan__meta">
                <span>{plan.frequency}</span>
                <span>{plan.support}</span>
              </div>
            </header>
            <div className="plan__body">
              {inherited && <p className="plan__inherit">{inherited.text}</p>}
              <ul>
                {own.map((f) => (
                  <li key={f.text} className={f.premium ? "plus" : ""}><Tick />{f.text}</li>
                ))}
              </ul>
              <div className="cells" role="img" aria-label={`${plan.frequency} schedule, demo`}>
                {Array.from({ length: 28 }, (_, d) => <i key={d} className={d % [28, 14, 7][p] === 0 || d === n % 28 ? "on" : ""} />)}
              </div>
              <a className="btn" href={plan.cta.href}>{plan.cta.label}</a>
            </div>
          </article>
        );
      })}
    </div>
  )}
</Section>

        <Section
          title="Frequently Asked Questions"
          text="Straight answers about website maintenance."
        >
          {(n) => (
            <div className="split split--top">
              <div>
                {FAQS.map(([q, a]) => (
                  <details key={q} name="faq">
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
              <Panel title="How a support request moves">
                <Rows
                  n={n}
                  items={["Request logged", "Cause investigated", "Fix tested"]}
                  states={["Waiting", "Working", "Done"]}
                />
                <p>
                  See our <a href="/services">services</a>,{" "}
                  <a href="/portfolio">portfolio</a> or{" "}
                  <a href="/contact-us">contact page</a>.
                </p>
              </Panel>
            </div>
          )}
        </Section>

        <Section
          dark
          id="contact"
          title="Keep Your Website Secure, Updated and Performing at Its Best."
          text="Let WellCreator take care of your website's technical health while you focus on growing your business."
        >
          {(n) => (
            <div className="split split--top">
              <Panel title="Your maintenance cycle">
                <Rows
                  n={n}
                  items={["Assess", "Maintain", "Monitor", "Report"]}
                  states={["Next", "Active", "Done"]}
                />
              </Panel>
              <Inquiry onSubmit={onSubmit} />
            </div>
          )}
        </Section>
      </main>
    </div>
  );
}
