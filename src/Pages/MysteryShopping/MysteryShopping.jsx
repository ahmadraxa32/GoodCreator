import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useMotionValue,
  animate,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  Users,
  Layers,
  Tag,
  FileText,
  Smartphone,
  ShieldCheck,
  BarChart3,
  Target,
  Wallet,
  Sparkles,
  MapPin,
  Camera,
  Clock,
  Globe,
  Store,
  Menu,
  Play,
  Pause,
  Wifi,
  WifiOff,
  X,
  TrendingUp,
  CheckCircle2,
  ClipboardCheck,
  Building2,
  Lock,
} from "lucide-react";
import "./MysteryShopping.scss";

const base = "mystery-shopping";

export const mysteryShoppingSEO = {
  title: "Mystery Shopping Software & CX Audit Platform | wellcreator",
  description:
    "Explore wellcreator Mystery Shopping Cloud: an agency-first platform for field audits, shopper assignments, surveys, evidence, QA and client reporting. Request a demo.",
  canonical: "https://wellcreator.com/products/mystery-shopping",
};

const ICONS = {
  arrow: ArrowRight,
  check: Check,
  people: Users,
  layers: Layers,
  tag: Tag,
  file: FileText,
  phone: Smartphone,
  shield: ShieldCheck,
  chart: BarChart3,
  target: Target,
  wallet: Wallet,
  spark: Sparkles,
  pin: MapPin,
  camera: Camera,
  clock: Clock,
  globe: Globe,
  store: Store,
  menu: Menu,
  play: Play,
  pause: Pause,
  trend: TrendingUp,
  clipboard: ClipboardCheck,
  building: Building2,
  lock: Lock,
};

function Icon({ name, size = 18 }) {
  const Cmp = ICONS[name] || Check;
  return (
    <Cmp
      className="wcm-icon"
      size={size}
      strokeWidth={1.75}
      aria-hidden="true"
    />
  );
}

/* ---------- shared animation & simulation helpers ---------- */
function useLive(ref, ms, fn) {
  const inView = useInView(ref, { margin: "-8% 0px" });
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);
  const fnRef = useRef(fn);

  useEffect(() => {
    fnRef.current = fn;
  });

  useEffect(() => {
    if (!inView || paused || reduce) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) fnRef.current();
    }, ms);
    return () => clearInterval(id);
  }, [inView, paused, reduce, ms]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const poke = () => {
    setPaused(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPaused(false), 9000);
  };

  const toggle = () => {
    clearTimeout(timer.current);
    setPaused((p) => !p);
  };

  return { poke, paused, toggle };
}

function Num({ v, dec = 0, suffix = "" }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(v);
  const [d, setD] = useState(v);

  useEffect(() => {
    if (reduce) return undefined;
    const ctrl = animate(mv, v, { duration: 0.65, onUpdate: setD });
    return () => ctrl.stop();
  }, [v, mv, reduce]);

  const shown = reduce ? Number(v) : d;
  return (
    <span aria-live="off">
      {shown.toFixed(dec)}
      {suffix}
    </span>
  );
}

function AutoPill({ paused, onToggle }) {
  return (
    <button
      type="button"
      className={`wcm-auto-btn ${paused ? "is-paused" : ""}`}
      onClick={onToggle}
      aria-pressed={!paused}
      title={paused ? "Resume live preview" : "Pause live preview"}
    >
      <Icon name={paused ? "play" : "pause"} size={10} />
      <span>{paused ? "Manual" : "Live sample"}</span>
    </button>
  );
}

function Rv({ as = "div", delay = 0, children, ...props }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      {...props}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.42, delay }}
    >
      {children}
    </MotionTag>
  );
}

function SectionHead({ kicker, title, lead, badge, id }) {
  return (
    <div className="wcm-section-head">
      <div>
        <p className="wcm-kicker">
          <span className="wcm-dot" />
          {kicker}
        </p>
        <h2 id={id}>{title}</h2>
        {lead && <p className="wcm-lead">{lead}</p>}
      </div>
      {badge && (
        <span className="wcm-sample-badge">
          <i className="wcm-live-dot" aria-hidden="true" />
          {badge}
        </span>
      )}
    </div>
  );
}

/* ---------- domain datasets (illustrative sample data only) ---------- */
const RANGE_METRICS = {
  7: {
    visits: 68,
    cx: 88.4,
    compliance: 92.1,
    actions: 9,
    approved: 52,
    qa: 11,
    flagged: 5,
    pts: [78, 81, 83, 85, 84, 87, 89, 88],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Now"],
  },
  30: {
    visits: 248,
    cx: 86.2,
    compliance: 91.4,
    actions: 27,
    approved: 192,
    qa: 38,
    flagged: 18,
    pts: [74, 79, 77, 83, 82, 86, 85, 88],
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"],
  },
  90: {
    visits: 712,
    cx: 84.7,
    compliance: 89.8,
    actions: 63,
    approved: 580,
    qa: 94,
    flagged: 38,
    pts: [71, 74, 76, 79, 81, 83, 84, 86],
    labels: ["M1", "M1.5", "M2", "M2.5", "M3", "M3.5", "M4", "Now"],
  },
};

const DASH_NAV = [
  ["chart", "Overview"],
  ["file", "Campaigns"],
  ["shield", "QA queue"],
  ["clipboard", "Reports"],
];

const DASH_ROWS = [
  ["Customer experience", "Retail", 86, 82],
  ["Service standards", "Hospitality", 94, 94],
  ["Compliance walk", "Franchise", 71, 77],
  ["Queue & checkout audit", "Retail", 89, 88],
];

const DASH_TAB_ROWS = {
  Campaigns: [
    ["Store #1024 · CX Wave 4", "Retail", 84, 88],
    ["Branch East · Dining Check", "Hospitality", 92, 94],
    ["Outlet #12 · Compliance", "Franchise", 68, 76],
  ],
  "QA queue": [
    ["Visit #318 · Evidence attached", "Approved", 100, 91],
    ["Visit #319 · Missing receipt", "Needs fix", 45, 72],
    ["Visit #320 · Pending review", "In QA", 65, 84],
  ],
  Reports: [
    ["North region scorecard", "Published", 100, 87],
    ["East region scorecard", "Published", 100, 94],
    ["West region draft", "Draft", 60, 78],
  ],
};

const KPI_OVERVIEW = [
  {
    label: "Total Store Visits",
    val: 248,
    dec: 0,
    suf: "",
    delta: "+14 sample",
    ic: "store",
    note: "290 scheduled · 85.5% pace",
    pct: 85,
  },
  {
    label: "CX Index Score",
    val: 86.2,
    dec: 1,
    suf: "%",
    delta: "+2.4 pts",
    ic: "trend",
    note: "Weighted across 5 criteria",
    pct: 86,
  },
  {
    label: "Service Compliance",
    val: 91.4,
    dec: 1,
    suf: "%",
    delta: "On target",
    ic: "shield",
    note: "Greeting & protocol adherence",
    pct: 91,
  },
  {
    label: "Evaluation Completion",
    val: 88.0,
    dec: 0,
    suf: "%",
    delta: "38 in QA",
    ic: "clipboard",
    note: "QA verified within 24h target",
    pct: 88,
    warn: true,
  },
  {
    label: "Customer Satisfaction",
    val: 4.4,
    dec: 1,
    suf: "/5",
    delta: "Illustrative",
    ic: "spark",
    note: "Shopper impression score",
    pct: 88,
  },
];

const OFFERS = [
  {
    ic: "people",
    title: "Agency SaaS",
    desc: "Run campaigns, coordinate your own shopper network and deliver branded client reports from one workspace.",
    cta: "Explore agency operations",
    href: "#wcm-platform",
    tag: "Core workspace",
  },
  {
    ic: "layers",
    title: "Managed audits",
    desc: "Discuss a scoped field-audit project with wellcreator or a contracted delivery partner.",
    cta: "Discuss a managed project",
    href: null,
    tag: "Scoped delivery",
  },
  {
    ic: "tag",
    title: "White-label solutions",
    desc: "Explore branded portals and licensing for your agency. Custom domains and branded apps are roadmap items.",
    cta: "Explore licensing",
    href: null,
    tag: "Roadmap",
  },
];

const REGIONS = [
  {
    name: "North",
    cx: 84,
    comp: 88,
    note: "Greeting speed improved; checkout signage needs attention.",
  },
  {
    name: "East",
    cx: 95,
    comp: 96,
    note: "Highest regional service consistency and QA pass rate.",
  },
  {
    name: "Central",
    cx: 87,
    comp: 90,
    note: "Strong product knowledge; weekend queue spikes noted.",
  },
  {
    name: "West",
    cx: 78,
    comp: 82,
    note: "Shelf stockouts impacted 3 branch evaluations.",
  },
  {
    name: "South",
    cx: 91,
    comp: 93,
    note: "Consistent farewell & receipt accuracy across branches.",
  },
];

const SERVICE_BREAKDOWN = [
  ["Greeting & welcome", 92, "#1e2347"],
  ["Product knowledge", 88, "#3a4274"],
  ["Store cleanliness", 86, "#1e2347"],
  ["Shelf availability", 79, "#f5a623"],
  ["Checkout wait time", 74, "#c4244f"],
];

const STORE_RANKINGS = [
  ["Flagship East #104", "East", "95%", "+3.1", "good"],
  ["Store #1024", "North", "87%", "+1.4", "good"],
  ["Metro Central #209", "Central", "81%", "-0.8", "watch"],
  ["Outlet West #088", "West", "74%", "-2.6", "alert"],
];

const FLOW_STEPS = [
  {
    ic: "file",
    title: "Define criteria",
    desc: "Briefs, weighted rubrics, sites and budgets",
    artifact: "Brief v2 · 12 weighted questions",
  },
  {
    ic: "people",
    title: "Assign shoppers",
    desc: "Offer visits to eligible, vetted shoppers",
    artifact: "Eligibility match · geo radius check",
  },
  {
    ic: "phone",
    title: "Conduct visits",
    desc: "Capture answers, timestamps & photo evidence",
    artifact: "GPS check-in + offline draft queue",
  },
  {
    ic: "shield",
    title: "Submit & review",
    desc: "QA validates evidence and approves reports",
    artifact: "Revision history · evidence check",
  },
  {
    ic: "chart",
    title: "Analyze performance",
    desc: "Publish scoped client scorecards & trends",
    artifact: "Branch benchmarks · regional deltas",
  },
  {
    ic: "target",
    title: "Improve CX",
    desc: "Track corrective actions across locations",
    artifact: "Action register · closed-loop follow-up",
  },
];

const INDUSTRY_REPORTS = [
  {
    id: "agencies",
    label: "Mystery shopping agencies",
    store: "Multi-Client Wave · #1024",
    date: "Sample audit · 14:20",
    cats: [
      ["Service Quality", 90],
      ["Staff Interaction", 86],
      ["Store Cleanliness", 94],
      ["Product Availability", 82],
    ],
    checks: [
      ["Brief guidelines followed accurately", true],
      ["Timestamped photo receipt attached", true],
      ["QA verification completed under 24h", true],
      ["Client scorecard export ready", false],
    ],
    obs: "Shopper followed arrival protocol discreetly; staff greeted within 22 seconds and verified stock on display.",
    rec: "Approve submission for client wave export and add follow-up prompt for loyalty program mention.",
  },
  {
    id: "retail",
    label: "Retail & franchises",
    store: "Store #1024 · North Region",
    date: "Sample audit · 11:05",
    cats: [
      ["Service Quality", 88],
      ["Staff Interaction", 91],
      ["Store Cleanliness", 92],
      ["Product Availability", 78],
    ],
    checks: [
      ["Storefront & promo signage match brief", true],
      ["Hero SKUs stocked on front display", false],
      ["Aisle assistance offered proactively", true],
      ["Checkout wait time under 3 minutes", true],
    ],
    obs: "Window signage was current and fitting areas clean, but two promotional SKUs were missing from the front bay.",
    rec: "Trigger morning replenishment checklist for Store #1024 before weekend footfall.",
  },
  {
    id: "hospitality",
    label: "Restaurants & hospitality",
    store: "Bistro East #204",
    date: "Sample audit · 19:40",
    cats: [
      ["Service Quality", 94],
      ["Staff Interaction", 92],
      ["Store Cleanliness", 89],
      ["Product Availability", 90],
    ],
    checks: [
      ["Host greeting within 30 seconds", true],
      ["Menu & allergen guidance accurate", true],
      ["Table presentation & hygiene check", true],
      ["Bill accuracy & warm farewell", false],
    ],
    obs: "Host seated shopper promptly and server answered allergen questions clearly; check delivery took 8 minutes.",
    rec: "Share positive allergen-briefing score with shift lead and review peak-hour check drop timing.",
  },
  {
    id: "consultancies",
    label: "Research consultancies",
    store: "Benchmark Cohort · Q4",
    date: "Sample audit · 16:15",
    cats: [
      ["Service Quality", 85],
      ["Staff Interaction", 84],
      ["Store Cleanliness", 91],
      ["Product Availability", 88],
    ],
    checks: [
      ["Weighted rubric calibration verified", true],
      ["Cross-branch variance tagged", true],
      ["Verbatim evidence QA checked", true],
      ["Analyst executive note attached", false],
    ],
    obs: "Scoring calibration held consistent across 4 regions; verbatim notes highlighted strong opening rapport.",
    rec: "Attach analyst variance summary before publishing quarterly client benchmark deck.",
  },
  {
    id: "enterprise",
    label: "Multi-location enterprises",
    store: "Metro Flagship #018",
    date: "Sample audit · 13:50",
    cats: [
      ["Service Quality", 89],
      ["Staff Interaction", 87],
      ["Store Cleanliness", 95],
      ["Product Availability", 84],
    ],
    checks: [
      ["Brand standards baseline met", true],
      ["Corrective action assigned to lead", false],
      ["Scoped regional access verified", true],
      ["Period-over-period delta tracked", true],
    ],
    obs: "Interior presentation met flagship standards; staff upsell consistency varied between floor zones.",
    rec: "Assign 5-minute pre-shift huddle action to branch lead and re-audit in next wave.",
  },
];

const FEATURES = [
  [
    "file",
    "Campaign & survey builder",
    "Create campaigns, reusable questionnaires and weighted scoring rules.",
    "survey",
  ],
  [
    "phone",
    "Shopper mobile app",
    "Assignment details, GPS check-in, evidence capture and offline drafts.",
    "gps",
  ],
  [
    "shield",
    "Quality assurance",
    "Review evidence, request corrections and preserve revision history.",
    "qa",
  ],
  [
    "chart",
    "Client intelligence",
    "Compare branch performance and publish client-ready scorecards.",
    "bars",
  ],
  [
    "wallet",
    "Finance & billing",
    "Track visit fees, expenses, agency payables and subscription invoices separately.",
    "ledger",
  ],
  [
    "spark",
    "AI-assisted insights",
    "Explore aggregate score summaries and suggested improvements, subject to human review.",
    "ai",
  ],
];

const ROLES = [
  [
    "Agency dashboard",
    "Campaigns, locations, shopper assignments, QA queues and finance.",
    "12 sample campaigns · 48 active sites",
    "Operations",
  ],
  [
    "Client portal",
    "Published reports, branch comparisons and corrective actions.",
    "86.2% illustrative CX · 3 open actions",
    "Read-only",
  ],
  [
    "Shopper workspace",
    "Mobile assignments, questionnaires, evidence and earnings.",
    "Store #1024 · Offline draft ready",
    "Field mode",
  ],
  [
    "Quality assurance",
    "Review submissions, identify missing evidence and approve reports.",
    "6 sample submissions in review queue",
    "Audit trail",
  ],
  [
    "Platform administration",
    "Agency tenants, account settings, subscriptions and governance.",
    "Tenant isolation · MFA & role policies",
    "Governance",
  ],
];

const MOBILE_LIST = [
  "Visit instructions and assignment status",
  "Policy-based GPS check-in",
  "Step-by-step surveys and photo evidence",
  "Offline drafts and queued submission design",
  "QA corrections, earnings and expenses",
];

const OUTCOMES = [
  [
    "01",
    "Observe",
    "Trained shoppers visit as ordinary customers following a structured brief.",
  ],
  [
    "02",
    "Evidence",
    "Weighted surveys, timestamps, photos and GPS verify what actually happened.",
  ],
  [
    "03",
    "Improve",
    "QA-approved reports turn branch findings into trackable corrective actions.",
  ],
];

const PERM = [
  "View reports",
  "Edit campaigns",
  "Submit visits",
  "Approve QA",
  "Manage tenants",
];
const ROLE_P = {
  Agency: [1, 1, 0, 1, 0],
  Client: [1, 0, 0, 0, 0],
  Shopper: [0, 0, 1, 0, 0],
  QA: [1, 0, 0, 1, 0],
  Admin: [1, 1, 0, 1, 1],
};

const FAQS = [
  [
    "What is mystery shopping software?",
    "It helps agencies plan visits, assign shoppers, collect structured observations and evidence, review submissions and deliver client reports.",
  ],
  [
    "Who is the platform designed for?",
    "Mystery shopping agencies, customer experience teams, research consultancies and multi-location brands. It is not an open public gig marketplace.",
  ],
  [
    "Can shoppers work offline?",
    "Offline drafts and queued submissions are part of the prototype. Device-level synchronization and recovery testing are required before commercial rollout.",
  ],
  [
    "Can I use my own agency branding?",
    "Brand configuration is part of the product direction. Custom domains, branded mobile packages and commercial licensing are subject to scope and rollout.",
  ],
  [
    "How are shopper payments handled?",
    "Agency SaaS customers remain responsible for shopper compensation. The platform tracks fees, expenses and payable records separately from SaaS billing.",
  ],
  [
    "Is the platform available now?",
    "The platform is in development. Contact us for a product walkthrough, pilot discussion and confirmation of currently supported features.",
  ],
];

/* ---------- Hero Light Analytics Command Dashboard ---------- */
function HeroDashboard() {
  const ref = useRef(null);
  const [view, setView] = useState("Overview");
  const [range, setRange] = useState(30);
  const [hoverIdx, setHoverIdx] = useState(null);
  const [jitter, setJitter] = useState(0);

  const { poke, paused, toggle } = useLive(ref, 2800, () => {
    setJitter((x) => (x + 1) % 4);
  });

  const baseData = RANGE_METRICS[range];
  const pts = baseData.pts.map((val, idx) =>
    Math.min(97, Math.max(60, val + ((idx + jitter) % 3) - 1)),
  );
  const visitsNow = baseData.visits + jitter;
  const cxNow = +(
    baseData.cx + (jitter === 2 ? 0.3 : jitter === 3 ? -0.2 : 0)
  ).toFixed(1);

  const width = 260;
  const height = 104;
  const coords = pts.map((v, i) => ({
    x: (i * width) / (pts.length - 1),
    y: height - ((v - 50) / 50) * (height - 16) - 8,
    val: v,
    label: baseData.labels[i],
  }));
  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${width} ${height} L0 ${height} Z`;

  const totalDonut = baseData.approved + baseData.qa + baseData.flagged;
  const C = 2 * Math.PI * 30;
  const approvedLen = (baseData.approved / totalDonut) * C;
  const qaLen = (baseData.qa / totalDonut) * C;
  const flaggedLen = (baseData.flagged / totalDonut) * C;

  const activePoint =
    hoverIdx !== null ? coords[hoverIdx] : coords[coords.length - 1];

  return (
    <div className="wcm-dash-shell" ref={ref} onClickCapture={poke}>
      <div className="wcm-dash-topbar">
        <div className="wcm-dash-brand">
          <span className="wcm-brand-mark" aria-hidden="true">
            W
          </span>
          <span>wellcreator</span>
          <small>CX Command · Sample data</small>
        </div>

        <div className="wcm-dash-controls">
          <div className="wcm-seg-group" role="group" aria-label="Timeframe">
            {[7, 30, 90].map((r) => (
              <button
                key={r}
                type="button"
                className={range === r ? "is-active" : ""}
                onClick={() => setRange(r)}
              >
                {r}d
              </button>
            ))}
          </div>
          <AutoPill paused={paused} onToggle={toggle} />
        </div>
      </div>

      <div className="wcm-dash-body">
        <div
          className="wcm-dash-sidebar"
          role="tablist"
          aria-label="Dashboard sections"
        >
          <small>Workspace</small>
          {DASH_NAV.map(([ic, label]) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={view === label}
              className={view === label ? "is-active" : ""}
              onClick={() => setView(label)}
            >
              <Icon name={ic} size={13} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="wcm-dash-main">
          <div className="wcm-dash-kpis">
            <div className="wcm-kpi-mini">
              <small>Store visits</small>
              <div className="wcm-kpi-val">
                <strong>
                  <Num v={visitsNow} />
                </strong>
                <span className="is-up">Sample</span>
              </div>
            </div>
            <div className="wcm-kpi-mini">
              <small>CX score</small>
              <div className="wcm-kpi-val">
                <strong>
                  <Num v={cxNow} dec={1} suffix="%" />
                </strong>
                <span className="is-up">+2.1%</span>
              </div>
            </div>
            <div className="wcm-kpi-mini">
              <small>Compliance</small>
              <div className="wcm-kpi-val">
                <strong>
                  <Num v={baseData.compliance} dec={1} suffix="%" />
                </strong>
                <span className="is-up">Target</span>
              </div>
            </div>
            <div className="wcm-kpi-mini">
              <small>Open actions</small>
              <div className="wcm-kpi-val">
                <strong>
                  <Num v={baseData.actions} />
                </strong>
                <span className="is-warn">Review</span>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {view === "Overview" ? (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                style={{ display: "grid", gap: 10 }}
              >
                <div className="wcm-dash-charts">
                  <div className="wcm-chart-card">
                    <div className="wcm-chart-head">
                      <b>Customer experience trend</b>
                      <small>
                        {activePoint.label}: {activePoint.val}%
                      </small>
                    </div>
                    <svg
                      viewBox={`0 0 ${width} ${height}`}
                      className="wcm-svg-chart"
                      role="img"
                      aria-label="Illustrative customer experience score trend"
                    >
                      <defs>
                        <linearGradient
                          id="wcm-light-area"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#1e2347"
                            stopOpacity="0.16"
                          />
                          <stop
                            offset="100%"
                            stopColor="#1e2347"
                            stopOpacity="0.01"
                          />
                        </linearGradient>
                      </defs>
                      {[22, 48, 74, 96].map((y) => (
                        <line
                          key={y}
                          x1="0"
                          y1={y}
                          x2={width}
                          y2={y}
                          stroke="#e4e7ec"
                          strokeWidth="1"
                        />
                      ))}
                      <motion.path
                        d={areaPath}
                        fill="url(#wcm-light-area)"
                        animate={{ d: areaPath }}
                        transition={{ duration: 0.45 }}
                      />
                      <motion.path
                        d={linePath}
                        fill="none"
                        stroke="#1e2347"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        animate={{ d: linePath }}
                        transition={{ duration: 0.45 }}
                      />
                      {coords.map((c, idx) => (
                        <circle
                          key={c.label}
                          cx={c.x}
                          cy={c.y}
                          r={hoverIdx === idx ? 4.5 : 2.8}
                          fill={hoverIdx === idx ? "#c4244f" : "#f5a623"}
                          stroke="#ffffff"
                          strokeWidth="1.5"
                          style={{ cursor: "pointer" }}
                          onMouseEnter={() => setHoverIdx(idx)}
                          onMouseLeave={() => setHoverIdx(null)}
                        />
                      ))}
                    </svg>
                    <div className="wcm-chart-labels">
                      {baseData.labels.map((lbl) => (
                        <span key={lbl}>{lbl}</span>
                      ))}
                    </div>
                  </div>

                  <div className="wcm-chart-card">
                    <div className="wcm-chart-head">
                      <b>Evaluation status</b>
                      <small>Completion</small>
                    </div>
                    <div className="wcm-donut-wrap">
                      <div className="wcm-donut-ring">
                        <svg viewBox="0 0 80 80" aria-hidden="true">
                          <circle
                            cx="40"
                            cy="40"
                            r="30"
                            fill="none"
                            stroke="#e4e7ec"
                            strokeWidth="9"
                          />
                          <circle
                            cx="40"
                            cy="40"
                            r="30"
                            fill="none"
                            stroke="#1e2347"
                            strokeWidth="9"
                            strokeDasharray={`${approvedLen} ${C}`}
                          />
                          <circle
                            cx="40"
                            cy="40"
                            r="30"
                            fill="none"
                            stroke="#f5a623"
                            strokeWidth="9"
                            strokeDasharray={`${qaLen} ${C}`}
                            strokeDashoffset={-approvedLen}
                          />
                          <circle
                            cx="40"
                            cy="40"
                            r="30"
                            fill="none"
                            stroke="#c4244f"
                            strokeWidth="9"
                            strokeDasharray={`${flaggedLen} ${C}`}
                            strokeDashoffset={-(approvedLen + qaLen)}
                          />
                        </svg>
                        <strong>
                          <Num
                            v={Math.round(
                              (baseData.approved / totalDonut) * 100,
                            )}
                            suffix="%"
                          />
                          <small>Approved</small>
                        </strong>
                      </div>
                      <div className="wcm-donut-legend">
                        <div>
                          <span>
                            <i style={{ background: "#1e2347" }} />
                            Approved
                          </span>
                          <b>{baseData.approved}</b>
                        </div>
                        <div>
                          <span>
                            <i style={{ background: "#f5a623" }} />
                            In QA
                          </span>
                          <b>{baseData.qa}</b>
                        </div>
                        <div>
                          <span>
                            <i style={{ background: "#c4244f" }} />
                            Flagged
                          </span>
                          <b>{baseData.flagged}</b>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="wcm-dash-table">
                  <div className="wcm-table-head">
                    <b>Active audit programs</b>
                    <small>Illustrative sample data</small>
                  </div>
                  {DASH_ROWS.slice(0, 3).map(([name, cat, prog, score]) => (
                    <div className="wcm-table-row" key={name}>
                      <span>{name}</span>
                      <span className="wcm-tag">{cat}</span>
                      <span className="wcm-bar-track">
                        <i
                          style={{
                            width: `${prog}%`,
                            background: prog < 75 ? "#f5a623" : "#1e2347",
                          }}
                        />
                      </span>
                      <strong>{score}%</strong>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="wcm-dash-table"
              >
                <div className="wcm-table-head">
                  <b>{view} · sample queue</b>
                  <small>Interactive preview</small>
                </div>
                {DASH_TAB_ROWS[view].map(([name, status, prog, score]) => (
                  <div className="wcm-table-row" key={name}>
                    <span>{name}</span>
                    <span className="wcm-tag">{status}</span>
                    <span className="wcm-bar-track">
                      <i
                        style={{
                          width: `${prog}%`,
                          background: prog < 60 ? "#c4244f" : "#1e2347",
                        }}
                      />
                    </span>
                    <strong>{score}%</strong>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ---------- Sticky Subnav ---------- */
const SECS = [
  ["Overview", "solutions"],
  ["Analytics", "insights"],
  ["Process", "workflow"],
  ["Report preview", "industries"],
  ["Platform", "platform"],
  ["Mobile app", "mobile"],
  ["Security", "security"],
  ["FAQ", "faq"],
];

function SubNav({ demoHref }) {
  const [active, setActive] = useState("solutions");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id.replace("wcm-", ""));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    SECS.forEach(([, id]) => {
      const el = document.getElementById("wcm-" + id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="wcm-subnav" aria-label="Mystery shopping product sections">
      <div className="wcm-wrap">
        <div className="wcm-subnav-links">
          {SECS.map(([label, id]) => (
            <a
              key={id}
              href={`#wcm-${id}`}
              className={active === id ? "is-on" : ""}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById(`wcm-${id}`)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {label}
              {active === id && <motion.i layoutId="wcm-subnav-ul" />}
            </a>
          ))}
        </div>
        <a className="wcm-subnav-cta" href={demoHref}>
          Request a demo →
        </a>
      </div>
    </nav>
  );
}

/* ---------- Performance Overview & Operating Models ---------- */
const SWATCHES = ["#1e2347", "#c4244f", "#3a4274", "#f5a623"];

function OfferPanel({ o, i, salesHref }) {
  const ref = useRef(null);
  const [n, setN] = useState(12);
  const [step, setStep] = useState(2);
  const [sw, setSw] = useState(0);

  const { poke } = useLive(ref, 2200, () => {
    setN((x) => (x >= 18 ? 12 : x + 1));
    setStep((x) => (x % 4) + 1);
    setSw((x) => (x + 1) % SWATCHES.length);
  });

  return (
    <article className="wcm-offer-panel" ref={ref} onClickCapture={poke}>
      <div className="wcm-offer-head">
        <div className="wcm-icon-tile">
          <Icon name={o.ic} size={18} />
        </div>
        <span className="wcm-sample-badge">{o.tag}</span>
      </div>
      <h3>{o.title}</h3>
      <p>{o.desc}</p>

      <div className="wcm-offer-widget">
        {i === 0 && (
          <>
            <div className="wcm-avatars">
              <div>
                {[0, 1, 2, 3].map((a) => (
                  <motion.i
                    key={a}
                    animate={{
                      scale: a < step ? 1 : 0.7,
                      opacity: a < step ? 1 : 0.3,
                    }}
                  />
                ))}
              </div>
              <b>
                <Num v={n} />
              </b>
            </div>
            <small>Sample campaigns · shoppers assigned</small>
          </>
        )}
        {i === 1 && (
          <>
            <div className="wcm-tline">
              {["Scope", "Brief", "Field", "Report"].map((lbl, a) => (
                <span key={lbl}>
                  <motion.i
                    animate={{ background: a < step ? "#1e2347" : "#e4e7ec" }}
                  />
                  {lbl}
                </span>
              ))}
            </div>
            <small>Milestone tracking across delivery partner</small>
          </>
        )}
        {i === 2 && (
          <>
            <div className="wcm-portal-preview" style={{ "--c": SWATCHES[sw] }}>
              <b>Your agency portal</b>
              <span>Brand theme</span>
            </div>
            <div className="wcm-swatches">
              {SWATCHES.map((c, a) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Brand color ${a + 1}`}
                  style={{ background: c }}
                  className={a === sw ? "is-on" : ""}
                  onClick={() => setSw(a)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <a className="wcm-text-link" href={o.href || salesHref}>
        {o.cta} <Icon name="arrow" size={15} />
      </a>
    </article>
  );
}

/* ---------- Store Performance Analytics ---------- */
function StoreAnalytics() {
  const ref = useRef(null);
  const [sel, setSel] = useState(1);
  const [acts, setActs] = useState([
    ["Improve greeting consistency", false],
    ["Review shelf availability on hero SKUs", false],
    ["Update branch promotional signage", true],
  ]);

  const { poke } = useLive(ref, 3200, () => {
    setSel((s) => (s + 1) % REGIONS.length);
  });

  const closed = acts.filter((a) => a[1]).length;
  const activeRegion = REGIONS[sel];

  return (
    <div className="wcm-analytics-grid" ref={ref} onClickCapture={poke}>
      {/* Regional CX & Compliance Comparison */}
      <div className="wcm-panel">
        <div className="wcm-panel-head">
          <div>
            <h3>Regional CX &amp; compliance comparison</h3>
            <p>Click any region column to inspect sample findings</p>
          </div>
          <div className="wcm-legend-row">
            <span>
              <i style={{ background: "#1e2347" }} />
              CX Score
            </span>
            <span>
              <i style={{ background: "#3a4274", opacity: 0.55 }} />
              Compliance
            </span>
            <span>
              <i style={{ background: "#c4244f" }} />
              Selected
            </span>
          </div>
        </div>

        <div className="wcm-region-bars">
          {REGIONS.map((r, idx) => (
            <button
              key={r.name}
              type="button"
              className={`wcm-region-col ${sel === idx ? "is-on" : ""}`}
              onClick={() => setSel(idx)}
              aria-pressed={sel === idx}
            >
              <span className="wcm-col-vals">{r.cx}%</span>
              <div className="wcm-col-pair">
                <motion.i
                  animate={{ height: `${r.cx}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                />
                <motion.i
                  className="is-comp"
                  animate={{ height: `${r.comp}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                />
              </div>
              <small>{r.name}</small>
            </button>
          ))}
        </div>

        <div className="wcm-region-callout" aria-live="polite">
          <span>
            <b>{activeRegion.name} Region</b> · CX {activeRegion.cx}% ·
            Compliance {activeRegion.comp}% — {activeRegion.note}
          </span>
        </div>
      </div>

      {/* Service Quality Breakdown */}
      <div className="wcm-panel">
        <div className="wcm-panel-head">
          <div>
            <h3>Service quality breakdown</h3>
            <p>Illustrative weighted category benchmarks</p>
          </div>
          <span className="wcm-sample-badge">5 categories</span>
        </div>

        <div className="wcm-rank-list">
          {SERVICE_BREAKDOWN.map(([lbl, val, col]) => (
            <div className="wcm-rank-row" key={lbl}>
              <div className="wcm-rank-meta">
                <span>{lbl}</span>
                <b>{val}%</b>
              </div>
              <div className="wcm-rank-bar">
                <motion.i
                  initial={{ width: 0 }}
                  whileInView={{ width: `${val}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  style={{ background: col }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Store Performance Rankings */}
      <div className="wcm-panel">
        <div className="wcm-panel-head">
          <div>
            <h3>Branch performance rankings</h3>
            <p>Sample store comparison across wave</p>
          </div>
          <span className="wcm-sample-badge">Illustrative</span>
        </div>
        <div className="wcm-store-table">
          {STORE_RANKINGS.map(([store, reg, score, delta, tone]) => (
            <div className="wcm-store-row" key={store}>
              <b>{store}</b>
              <span>{reg}</span>
              <span>{delta} pts</span>
              <em className={`is-${tone}`}>{score}</em>
            </div>
          ))}
        </div>
      </div>

      {/* Corrective Actions Register */}
      <div className="wcm-panel">
        <div className="wcm-panel-head">
          <div>
            <h3>Corrective actions register</h3>
            <p>
              Example follow-up · <Num v={closed} /> of {acts.length} closed
            </p>
          </div>
          <button
            type="button"
            className="wcm-mini-ghost"
            onClick={() =>
              setActs((prev) => [
                ...prev.slice(-3),
                [`Review action #${prev.length + 1}`, false],
              ])
            }
          >
            + Add action
          </button>
        </div>

        <div className="wcm-mini-progress">
          <motion.i animate={{ width: `${(closed / acts.length) * 100}%` }} />
        </div>

        <div className="wcm-actions-register">
          <AnimatePresence initial={false}>
            {acts.map(([title, isClosed], idx) => (
              <motion.button
                key={title}
                type="button"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="wcm-action-item"
                onClick={() =>
                  setActs((prev) =>
                    prev.map((a, k) => (k === idx ? [a[0], !a[1]] : a)),
                  )
                }
              >
                <Icon name={isClosed ? "check" : "target"} size={15} />
                <span>{title}</span>
                <small className={isClosed ? "is-closed" : ""}>
                  {isClosed ? "Closed" : "Open"}
                </small>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ---------- Mystery Shopping Process ---------- */
function WorkflowProcess() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const { poke, paused, toggle } = useLive(ref, 2600, () =>
    setStep((s) => (s + 1) % FLOW_STEPS.length),
  );
  const current = FLOW_STEPS[step];

  return (
    <div ref={ref} onClickCapture={poke}>
      <ol className="wcm-flow">
        {FLOW_STEPS.map((st, idx) => (
          <li key={st.title} className={idx === step ? "is-active" : ""}>
            <button
              type="button"
              onClick={() => setStep(idx)}
              aria-current={idx === step}
            >
              <span className="wcm-step-node">
                <Icon name={st.ic} size={18} />
              </span>
              <small>0{idx + 1}</small>
              <h3>{st.title}</h3>
              <p>{st.desc}</p>
            </button>
          </li>
        ))}
      </ol>

      <div className="wcm-flow-inspector">
        <button
          type="button"
          className="wcm-flow-play"
          onClick={toggle}
          aria-label={
            paused ? "Play workflow walkthrough" : "Pause workflow walkthrough"
          }
        >
          <Icon name={paused ? "play" : "pause"} size={15} />
        </button>

        <div className="wcm-flow-meta">
          <div className="wcm-flow-top">
            <div>
              <b>
                Stage 0{step + 1}: {current.title}
              </b>{" "}
              — {current.desc}
            </div>
            <span>{current.artifact}</span>
          </div>
          <div className="wcm-mini-progress">
            <motion.i
              key={step}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: paused ? 0.3 : 2.5 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Evaluation Report Preview & Industry Criteria ---------- */
function EvaluationReportPreview() {
  const ref = useRef(null);
  const [indIdx, setIndIdx] = useState(0);
  const [checksMap, setChecksMap] = useState(() =>
    INDUSTRY_REPORTS.map((r) => r.checks.map((c) => [...c])),
  );

  const { poke } = useLive(ref, 4500, () =>
    setIndIdx((i) => (i + 1) % INDUSTRY_REPORTS.length),
  );
  const report = INDUSTRY_REPORTS[indIdx];
  const currentChecks = checksMap[indIdx];
  const passedCount = currentChecks.filter((c) => c[1]).length;
  const overallScore = Math.round(
    (report.cats.reduce((sum, c) => sum + c[1], 0) / report.cats.length +
      (passedCount / currentChecks.length) * 100) /
      2,
  );

  const toggleCriterion = (cIdx) => {
    setChecksMap((prev) =>
      prev.map((list, rIdx) =>
        rIdx === indIdx
          ? list.map((item, idx) => (idx === cIdx ? [item[0], !item[1]] : item))
          : list,
      ),
    );
  };

  return (
    <div className="wcm-report-layout" ref={ref} onClickCapture={poke}>
      <div>
        <div
          className="wcm-industries-nav"
          role="tablist"
          aria-label="Industry evaluation presets"
        >
          {INDUSTRY_REPORTS.map((ind, idx) => (
            <button
              key={ind.id}
              type="button"
              role="tab"
              aria-selected={idx === indIdx}
              className={idx === indIdx ? "is-on" : ""}
              onClick={() => setIndIdx(idx)}
            >
              <span>
                <Icon name="store" size={16} />
                {ind.label}
              </span>
              <Icon name="arrow" size={14} />
            </button>
          ))}
        </div>

        <div className="wcm-visit-meta">
          <small className="wcm-meta-title">
            Visit metadata · sample record
          </small>
          <div className="wcm-meta-grid">
            <div>
              <small>Location</small>
              <b>{report.store}</b>
            </div>
            <div>
              <small>Visit timestamp</small>
              <b>{report.date}</b>
            </div>
            <div>
              <small>Verification</small>
              <b>GPS + Receipt</b>
            </div>
            <div>
              <small>QA Status</small>
              <b>Reviewed</b>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={report.id}
          role="tabpanel"
          className="wcm-report-panel"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="wcm-report-top">
            <div className="wcm-report-id">
              <small>Evaluation report preview · {report.label}</small>
              <h3>{report.store}</h3>
              <p>
                Click any evaluation criterion below to inspect live weighted
                scoring.
              </p>
            </div>
            <div className="wcm-report-score-badge">
              <div>
                <strong>
                  <Num v={overallScore} suffix="%" />
                </strong>
                <span>Composite score</span>
              </div>
              <span className="wcm-sample-badge">
                {passedCount}/{currentChecks.length} checks passed
              </span>
            </div>
          </div>

          <div className="wcm-report-cats">
            {report.cats.map(([cat, score]) => (
              <div key={cat}>
                <small>{cat}</small>
                <b>{score}%</b>
                <div className="wcm-bar-track">
                  <i
                    style={{
                      width: `${score}%`,
                      background: score < 80 ? "#f5a623" : "#1e2347",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="wcm-criteria-grid">
            {currentChecks.map(([text, pass], cIdx) => (
              <button
                key={text}
                type="button"
                className={pass ? "is-pass" : ""}
                onClick={() => toggleCriterion(cIdx)}
                aria-pressed={pass}
              >
                <span className="wcm-chk" aria-hidden="true">
                  {pass && <Check size={11} strokeWidth={2.5} />}
                </span>
                <span>{text}</span>
                <em>{pass ? "Pass" : "Pending"}</em>
              </button>
            ))}
          </div>

          <div className="wcm-report-notes">
            <div>
              <small>Customer experience observation</small>
              <p>{report.obs}</p>
            </div>
            <div>
              <small>QA recommendation</small>
              <p>{report.rec}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------- Platform Capabilities & Role Workspaces ---------- */
const QS = ["Greeting", "Cleanliness", "Wait time", "Checkout", "Upsell"];
const AI_SUMMARY =
  "Sample summary: greeting consistency varies across evening shifts. Suggested action: brief store leads.";

function Sim({ type }) {
  const ref = useRef(null);
  const [t, setT] = useState(0);
  const [qa, setQa] = useState(["Visit #318", "Visit #319", "Visit #320"]);
  const [rev, setRev] = useState(false);

  const { poke } = useLive(ref, type === "ai" ? 85 : 1900, () => {
    setT((x) => x + 1);
    if (type === "qa") {
      setQa((q) =>
        q.length > 1 ? q.slice(1) : ["Visit #318", "Visit #319", "Visit #320"],
      );
    }
  });

  if (type === "survey") {
    return (
      <div className="wcm-sim" ref={ref} onClickCapture={poke}>
        {[0, 1, 2]
          .map((k) => QS[(t + k) % QS.length])
          .map((q) => (
            <div key={q} className="wcm-chip-row">
              <span>{q}</span>
              <small>Weighted</small>
            </div>
          ))}
        <button
          type="button"
          className="wcm-mini-ghost"
          onClick={() => setT((x) => x + 1)}
        >
          + Cycle question
        </button>
      </div>
    );
  }

  if (type === "gps") {
    return (
      <div className="wcm-sim" ref={ref} onClickCapture={poke}>
        <div className="wcm-radar wcm-radar-sm">
          <i />
          <i />
          <Icon name="pin" size={16} />
        </div>
        <small>
          Sample GPS check-in · <Num v={((t * 7) % 45) + 12} /> m from store
        </small>
        <button
          type="button"
          className="wcm-mini-ghost"
          onClick={() => setT((x) => x + 1)}
        >
          Simulate ping
        </button>
      </div>
    );
  }

  if (type === "qa") {
    return (
      <div className="wcm-sim" ref={ref} onClickCapture={poke}>
        {qa.map((q) => (
          <div key={q} className="wcm-chip-row">
            <span>{q}</span>
            <span>
              <button
                type="button"
                aria-label="Approve"
                onClick={() => setQa(qa.slice(1))}
              >
                <Check size={12} />
              </button>
              <button
                type="button"
                aria-label="Request correction"
                onClick={() => setQa(qa.slice(1))}
              >
                <X size={12} />
              </button>
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (type === "bars") {
    return (
      <div className="wcm-sim" ref={ref} onClickCapture={poke}>
        <div className="wcm-minibars">
          {[0, 1, 2, 3, 4].map((idx) => (
            <motion.i
              key={idx}
              onClick={() => setT(t + idx + 1)}
              animate={{ height: `${30 + ((t * 31 + idx * 19) % 62)}%` }}
            />
          ))}
        </div>
        <small>Click bars to preview branch variance</small>
      </div>
    );
  }

  if (type === "ledger") {
    const rows = Array.from(
      { length: Math.min(3, t + 1) },
      (_, idx) => t - idx,
    );
    return (
      <div className="wcm-sim" ref={ref} onClickCapture={poke}>
        {rows.map((r) => (
          <div key={r} className="wcm-chip-row">
            <span>Visit fee #{100 + r}</span>
            <b>${22 + ((r * 7) % 14)}</b>
          </div>
        ))}
        <small>Sample payable ledger · separate from SaaS billing</small>
      </div>
    );
  }

  const len = Math.min(AI_SUMMARY.length, t + 12);
  return (
    <div className="wcm-sim" ref={ref} onClickCapture={poke}>
      <p className="wcm-typing">
        {AI_SUMMARY.slice(0, len)}
        <i />
      </p>
      <button
        type="button"
        className="wcm-mini-ghost"
        onClick={() => {
          setRev((r) => !r);
          setT(AI_SUMMARY.length);
        }}
      >
        {rev ? "✓ Reviewed by human QA" : "Mark as human reviewed"}
      </button>
    </div>
  );
}

function PlatformEcosystem() {
  const ref = useRef(null);
  const [fIdx, setFIdx] = useState(0);
  const [rIdx, setRIdx] = useState(0);
  const { poke } = useLive(ref, 5200, () =>
    setFIdx((x) => (x + 1) % FEATURES.length),
  );

  return (
    <div className="wcm-platform-grid" ref={ref} onClickCapture={poke}>
      <div className="wcm-fx">
        <div
          role="tablist"
          className="wcm-fx-list"
          aria-label="Platform modules"
        >
          {FEATURES.map(([ic, title], idx) => (
            <button
              key={title}
              type="button"
              role="tab"
              aria-selected={idx === fIdx}
              onClick={() => setFIdx(idx)}
            >
              {idx === fIdx && <motion.i layoutId="wcm-fx-bar" />}
              <Icon name={ic} size={16} />
              <span>{title}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={fIdx}
            role="tabpanel"
            className="wcm-fx-panel"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <h3>{FEATURES[fIdx][1]}</h3>
            <p>{FEATURES[fIdx][2]}</p>
            <Sim type={FEATURES[fIdx][3]} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="wcm-role-card">
        <div>
          <p className="wcm-kicker">Role-based workspaces</p>
          <h3>One system. Scoped views per team.</h3>
        </div>
        <div
          role="tablist"
          className="wcm-role-tabs"
          aria-label="Workspace roles"
        >
          {ROLES.map(([title], idx) => (
            <button
              key={title}
              type="button"
              role="tab"
              aria-selected={rIdx === idx}
              onClick={() => setRIdx(idx)}
            >
              {title}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={rIdx}
            role="tabpanel"
            className="wcm-role-detail"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <div className="wcm-role-top">
              <b>{ROLES[rIdx][0]}</b>
              <span>{ROLES[rIdx][3]}</span>
            </div>
            <p>{ROLES[rIdx][1]}</p>
            <small>{ROLES[rIdx][2]}</small>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Shopper field dashboards (full-width, no device frame) ---------- */
const CHOICES = ["Excellent", "Good", "Average", "Poor"];
const CHOICE_SCORE = [100, 85, 65, 30];
const STEP_MAP = {
  home: 0,
  checkin: 1,
  survey: 2,
  evidence: 2,
  submit: 3,
  done: 4,
};

const FO_STEPS = [
  ["home", "Assignment", "file"],
  ["checkin", "GPS check-in", "pin"],
  ["survey", "Survey", "clipboard"],
  ["evidence", "Evidence", "camera"],
  ["submit", "Review & submit", "check"],
  ["done", "Submitted", "shield"],
];

const FO_TASKS = [
  ["pin", "Check in at the store", 1],
  ["clipboard", "Complete weighted survey", 2],
  ["camera", "Upload photo evidence", 3],
  ["check", "Submit for QA review", 4],
];

const FO_ANSWERED = [
  ["Storefront and signage match the brief", 0],
  ["Entrance clean and accessible", 1],
  ["Greeted within 30 seconds", 1],
  ["Staff name badge visible", 0],
  ["Product knowledge when asked", 2],
  ["Promotional SKUs on display", 1],
  ["Queue under 3 minutes", 2],
];

const FO_DETAILS = [
  ["Campaign", "CX Wave 4 · Retail"],
  ["Visit window", "Today · 10:00 – 18:00"],
  ["Visit fee", "$24.00 (sample)"],
  ["Reimbursement", "Up to $8.00 purchase"],
  ["Brief", "v2 · 12 weighted questions"],
];

function ShopperDashboard({ title, subtitle, off0 = false, onScreen }) {
  const ref = useRef(null);
  const [st, setSt] = useState({
    s: "home",
    a: null,
    p: 0,
    off: off0,
    q: 0,
    sync: 0,
    gps: 0,
  });
  const [clock] = useState(() => new Date().toTimeString().slice(0, 5));

  const idx = FO_STEPS.findIndex(([k]) => k === st.s);

  useEffect(() => {
    if (onScreen) onScreen(STEP_MAP[st.s]);
  }, [st.s, onScreen]);

  useEffect(() => {
    const onOfflineEvent = () =>
      setSt((x) => ({ ...x, off: true, s: "submit" }));
    window.addEventListener("wcm-offline", onOfflineEvent);
    return () => window.removeEventListener("wcm-offline", onOfflineEvent);
  }, []);

  useEffect(() => {
    if (st.s !== "checkin" || st.gps >= 100) return undefined;
    const t = setTimeout(
      () => setSt((x) => ({ ...x, gps: Math.min(100, x.gps + 25) })),
      320,
    );
    return () => clearTimeout(t);
  }, [st.s, st.gps]);

  useEffect(() => {
    if (st.off || !st.q) return undefined;
    const id = setInterval(() => {
      setSt((x) =>
        x.sync >= 100 ? { ...x, q: 0, sync: 0 } : { ...x, sync: x.sync + 25 },
      );
    }, 320);
    return () => clearInterval(id);
  }, [st.off, st.q]);

  const { poke, paused, toggle } = useLive(ref, 2400, () => {
    setSt((x) => {
      switch (x.s) {
        case "home":
          return { ...x, s: "checkin", gps: 0 };
        case "checkin":
          return x.gps < 100 ? x : { ...x, s: "survey", a: null };
        case "survey":
          return x.a === null ? { ...x, a: 0 } : { ...x, s: "evidence", p: 0 };
        case "evidence":
          return x.p < 4 ? { ...x, p: x.p + 1 } : { ...x, s: "submit" };
        case "submit":
          return { ...x, s: "done", q: x.off ? 1 : 0 };
        default:
          return { ...x, s: "home", a: null, p: 0 };
      }
    });
  });

  const go = (s) =>
    setSt((x) => ({ ...x, s, gps: s === "checkin" ? 0 : x.gps }));

  const answeredScore = FO_ANSWERED.reduce(
    (sum, [, c]) => sum + CHOICE_SCORE[c],
    0,
  );
  const runningScore = Math.round(
    (answeredScore + (st.a === null ? 0 : CHOICE_SCORE[st.a])) /
      (FO_ANSWERED.length + (st.a === null ? 0 : 1)),
  );
  const answeredCount = 7;
  const surveyDone = idx < 2 ? 0 : idx > 2 ? 12 : 7 + (st.a === null ? 0 : 1);

  let panel;
  if (st.s === "home") {
    panel = (
      <>
        <div className="wcm-fo-panel-head">
          <div>
            <b>Next assigned visit</b>
            <small>Accepted · ready to start</small>
          </div>
          <span className="wcm-fo-chip is-amber">Sample</span>
        </div>
        <div className="wcm-fo-hero-card">
          <div className="wcm-fo-hero-icon">
            <Icon name="store" size={22} />
          </div>
          <div>
            <h4>Store #1024 · North Region</h4>
            <p>Customer experience audit · weighted rubric, 12 questions</p>
          </div>
          <button
            type="button"
            className="wcm-fo-btn"
            onClick={() => go("checkin")}
          >
            Start visit <Icon name="arrow" size={15} />
          </button>
        </div>
        <div className="wcm-fo-stats">
          <div>
            <small>Distance</small>
            <b>1.4 km</b>
          </div>
          <div>
            <small>Est. duration</small>
            <b>25 min</b>
          </div>
          <div>
            <small>Photos required</small>
            <b>4</b>
          </div>
          <div>
            <small>Offline ready</small>
            <b>{st.off ? "Yes · active" : "Yes"}</b>
          </div>
        </div>
      </>
    );
  } else if (st.s === "checkin") {
    panel = (
      <>
        <div className="wcm-fo-panel-head">
          <div>
            <b>GPS check-in</b>
            <small>Policy radius: within 100 m of the store</small>
          </div>
          <span
            className={`wcm-fo-chip ${st.gps < 100 ? "is-amber" : "is-green"}`}
          >
            {st.gps < 100 ? "Acquiring" : "Locked"}
          </span>
        </div>
        <div className="wcm-fo-checkin">
          <div className="wcm-radar">
            <i />
            <i />
            <Icon name="pin" size={20} />
          </div>
          <div className="wcm-fo-checkin-meta">
            <p>
              {st.gps < 100 ? (
                "Acquiring location…"
              ) : (
                <>
                  Location verified · <Num v={38} /> m from store
                </>
              )}
            </p>
            <div className="wcm-mini-progress">
              <motion.i animate={{ width: `${st.gps}%` }} />
            </div>
            <div className="wcm-fo-stats is-compact">
              <div>
                <small>Accuracy</small>
                <b>{st.gps < 100 ? "—" : "± 6 m"}</b>
              </div>
              <div>
                <small>Timestamp</small>
                <b>{clock}</b>
              </div>
              <div>
                <small>Policy</small>
                <b>{st.gps < 100 ? "Pending" : "Passed"}</b>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="wcm-fo-btn"
            disabled={st.gps < 100}
            onClick={() => go("survey")}
          >
            Continue <Icon name="arrow" size={15} />
          </button>
        </div>
      </>
    );
  } else if (st.s === "survey") {
    panel = (
      <>
        <div className="wcm-fo-panel-head">
          <div>
            <b>Service experience survey</b>
            <small>Question {answeredCount + 1} of 12 · weighted scoring</small>
          </div>
          <span className="wcm-fo-chip">Running score {runningScore}%</span>
        </div>
        <div className="wcm-mini-progress">
          <motion.i
            animate={{
              width: `${((answeredCount + (st.a === null ? 0 : 1)) / 12) * 100}%`,
            }}
          />
        </div>
        <div className="wcm-fo-survey">
          <div className="wcm-fo-question">
            <h4>Was the staff greeting professional?</h4>
            <div className="wcm-fo-choices">
              {CHOICES.map((c, i) => (
                <button
                  key={c}
                  type="button"
                  className={st.a === i ? "is-on" : ""}
                  onClick={() => setSt((x) => ({ ...x, a: i }))}
                >
                  <i />
                  <span>{c}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="wcm-fo-btn"
              disabled={st.a === null}
              onClick={() => go("evidence")}
            >
              Next: evidence <Icon name="arrow" size={15} />
            </button>
          </div>
          <div className="wcm-fo-answered">
            <small>Answered</small>
            {FO_ANSWERED.slice(-4).map(([q, c]) => (
              <div key={q}>
                <span>{q}</span>
                <em className={c > 1 ? "is-watch" : "is-good"}>{CHOICES[c]}</em>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  } else if (st.s === "evidence") {
    panel = (
      <>
        <div className="wcm-fo-panel-head">
          <div>
            <b>Photo evidence</b>
            <small>
              {st.p} of 4 required photos · timestamp and GPS stamped
            </small>
          </div>
          <button
            type="button"
            className="wcm-mini-ghost"
            disabled={st.p >= 4}
            onClick={() => setSt((x) => ({ ...x, p: Math.min(4, x.p + 1) }))}
          >
            + Add photo
          </button>
        </div>
        <div className="wcm-fo-evidence">
          {["Storefront", "Shelf display", "Checkout area", "Receipt"].map(
            (lbl, i) => (
              <div key={lbl} className={i < st.p ? "is-filled" : ""}>
                <Icon name="camera" size={18} />
                <b>{lbl}</b>
                <small>
                  {i < st.p ? `IMG_00${i + 1} · ${clock} · GPS ✓` : "Required"}
                </small>
              </div>
            ),
          )}
        </div>
        <div className="wcm-fo-actions">
          <button
            type="button"
            className="wcm-fo-btn"
            onClick={() => go("submit")}
          >
            Review submission <Icon name="arrow" size={15} />
          </button>
        </div>
      </>
    );
  } else if (st.s === "submit") {
    panel = (
      <>
        <div className="wcm-fo-panel-head">
          <div>
            <b>Ready to submit</b>
            <small>Store #1024 · {st.off ? "offline draft" : "online"}</small>
          </div>
          <span className={`wcm-fo-chip ${st.off ? "is-amber" : "is-green"}`}>
            {st.off ? "Will queue" : "Will send"}
          </span>
        </div>
        <div className="wcm-fo-stats">
          <div>
            <small>Survey</small>
            <b>12 / 12 answered</b>
          </div>
          <div>
            <small>Composite</small>
            <b>{runningScore}%</b>
          </div>
          <div>
            <small>Photos</small>
            <b>{Math.max(st.p, 4)} attached</b>
          </div>
          <div>
            <small>Check-in</small>
            <b>Verified</b>
          </div>
        </div>
        <div className="wcm-fo-actions">
          <button
            type="button"
            className="wcm-fo-btn"
            onClick={() =>
              setSt((x) => ({ ...x, s: "done", q: x.off ? 1 : 0 }))
            }
          >
            {st.off ? "Save to offline queue" : "Submit visit"}
          </button>
        </div>
      </>
    );
  } else {
    panel = (
      <>
        <div className="wcm-fo-panel-head">
          <div>
            <b>{st.q ? `Queued for sync (${st.q})` : "Visit submitted"}</b>
            <small>
              {st.q
                ? "Will sync automatically when the device is online"
                : "Sent to the QA review queue"}
            </small>
          </div>
          <span className="wcm-fo-chip is-green">
            <Check size={11} /> {st.q ? "Draft safe" : "Received"}
          </span>
        </div>
        <div className="wcm-fo-done">
          <div className="wcm-done">
            <Check size={22} />
          </div>
          <p>
            {st.q
              ? "Your answers and photos are stored on the device. Reconnect to send them."
              : "Sample earnings are pending QA approval. Corrections, if any, appear here."}
          </p>
          {st.q && !st.off && (
            <div className="wcm-mini-progress">
              <motion.i animate={{ width: `${st.sync}%` }} />
            </div>
          )}
          <button
            type="button"
            className="wcm-mini-ghost"
            onClick={() => go("home")}
          >
            Replay demo
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="wcm-fo" ref={ref} onClickCapture={poke}>
      {/* Header */}
      <div className="wcm-fo-top">
        <div className="wcm-fo-title">
          <span className="wcm-brand-mark" aria-hidden="true">
            W
          </span>
          <div>
            <b>{title}</b>
            <small>{subtitle}</small>
          </div>
        </div>
        <div className="wcm-fo-controls">
          <AutoPill paused={paused} onToggle={toggle} />
          <span className="wcm-fo-clock">{clock}</span>
          <button
            type="button"
            className={`wcm-fo-conn ${st.off ? "is-off" : ""}`}
            aria-pressed={st.off}
            onClick={() => setSt((x) => ({ ...x, off: !x.off }))}
          >
            {st.off ? <WifiOff size={13} /> : <Wifi size={13} />}
            {st.off ? "Offline" : "Online"}
          </button>
        </div>
      </div>

      {/* Stepper */}
      <ol className="wcm-fo-steps" aria-label="Visit progress">
        {FO_STEPS.map(([key, label, ic], i) => (
          <li
            key={key}
            className={i === idx ? "is-active" : i < idx ? "is-done" : ""}
          >
            <button type="button" onClick={() => go(key)}>
              <span>
                {i < idx ? (
                  <Check size={13} strokeWidth={2.5} />
                ) : (
                  <Icon name={ic} size={13} />
                )}
              </span>
              {label}
            </button>
          </li>
        ))}
      </ol>

      {/* Body grid */}
      <div className="wcm-fo-grid">
        <aside className="wcm-fo-card">
          <div className="wcm-fo-card-head">
            <b>Assignment</b>
            <span className="wcm-fo-chip">Store #1024</span>
          </div>
          <dl className="wcm-fo-details">
            {FO_DETAILS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="wcm-fo-tasks">
            {FO_TASKS.map(([ic, label, at]) => {
              const done = idx > at;
              const current = idx === at;
              return (
                <li
                  key={label}
                  className={done ? "is-done" : current ? "is-now" : ""}
                >
                  <span>
                    {done ? (
                      <Check size={12} strokeWidth={2.5} />
                    ) : (
                      <Icon name={ic} size={12} />
                    )}
                  </span>
                  {label}
                </li>
              );
            })}
          </ul>
        </aside>

        <section className="wcm-fo-card wcm-fo-main" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={st.s}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              {panel}
            </motion.div>
          </AnimatePresence>
        </section>

        <aside className="wcm-fo-card">
          <div className="wcm-fo-card-head">
            <b>Sync &amp; earnings</b>
            <span className={`wcm-fo-chip ${st.off ? "is-amber" : "is-green"}`}>
              {st.off ? "Offline" : "Connected"}
            </span>
          </div>
          <div className="wcm-fo-side-block">
            <small>Offline queue</small>
            <b>
              {st.q
                ? `${st.q} visit queued`
                : idx >= 2 && idx < 5
                  ? "1 draft saved"
                  : "Empty"}
            </b>
            <div className="wcm-mini-progress">
              <motion.i
                animate={{
                  width:
                    st.q && !st.off ? `${st.sync}%` : st.q ? "10%" : "0%",
                }}
              />
            </div>
          </div>
          <div className="wcm-fo-side-block">
            <small>Survey completion</small>
            <b>{surveyDone} / 12</b>
            <div className="wcm-mini-progress">
              <motion.i animate={{ width: `${(surveyDone / 12) * 100}%` }} />
            </div>
          </div>
          <dl className="wcm-fo-details is-compact">
            <div>
              <dt>Visit fee</dt>
              <dd>$24.00</dd>
            </div>
            <div>
              <dt>Expenses</dt>
              <dd>$6.50</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{st.s === "done" ? "Pending QA" : "Not submitted"}</dd>
            </div>
          </dl>
          <small className="wcm-fo-note">Illustrative sample figures</small>
        </aside>
      </div>
    </div>
  );
}

/* ---------- Security Matrix & Governance ---------- */
function SecurityPanel() {
  const ref = useRef(null);
  const [role, setRole] = useState("Agency");
  const [log, setLog] = useState([
    ["09:40", "Sample: QA approved visit #1042"],
    ["09:38", "Sample: Role access policy verified"],
  ]);
  const keys = Object.keys(ROLE_P);

  const { poke } = useLive(ref, 2800, () => {
    setRole((r) => keys[(keys.indexOf(r) + 1) % keys.length]);
    setLog((prev) =>
      [
        [
          new Date().toTimeString().slice(0, 5),
          "Sample event: scoped access checked",
        ],
        ...prev,
      ].slice(0, 3),
    );
  });

  return (
    <article ref={ref} onClickCapture={poke}>
      <div
        className="wcm-offer-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="shield" size={19} />
          <h3>Security &amp; governance goals</h3>
        </div>
        <span className="wcm-sample-badge">
          <Icon name="lock" size={11} /> MFA ready
        </span>
      </div>

      <ul className="wcm-sec-bullets">
        {[
          "Tenant isolation and role-based authorization",
          "Multi-factor authentication and auditable activity",
          "Private evidence access and controlled permissions",
          "Configurable language, currency and time zone",
        ].map((item) => (
          <li key={item}>
            <Icon name="check" size={16} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div
        role="tablist"
        className="wcm-role-tabs"
        aria-label="Role permission matrix"
      >
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={role === k}
            onClick={() => setRole(k)}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="wcm-matrix">
        {PERM.map((p, idx) => {
          const ok = ROLE_P[role][idx];
          return (
            <div key={p}>
              <span>{p}</span>
              <b
                style={{
                  background: ok ? "#ecfdf3" : "#fdf2f4",
                  color: ok ? "#15803d" : "#c4244f",
                }}
              >
                {ok ? "Allowed" : "Denied"}
              </b>
            </div>
          );
        })}
      </div>

      <ul className="wcm-log">
        {log.map(([time, msg], idx) => (
          <li key={`${time}-${idx}`}>
            {time} · {msg}
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ---------- FAQ & Demo Form ---------- */
function FaqList() {
  const [open, setOpen] = useState(0);
  const triggerOfflineDemo = () => {
    document
      .getElementById("wcm-mobile")
      ?.scrollIntoView({ behavior: "smooth" });
    window.dispatchEvent(new Event("wcm-offline"));
  };

  return (
    <div className="wcm-faq-list">
      {FAQS.map(([q, a], idx) => {
        const isOpen = open === idx;
        return (
          <div className="wcm-faq-item" key={q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : idx)}
            >
              <span>{q}</span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                aria-hidden="true"
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="wcm-faq-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  style={{ overflow: "hidden" }}
                >
                  <p>{a}</p>
                  {idx === 2 && (
                    <button
                      type="button"
                      className="wcm-text-link"
                      onClick={triggerOfflineDemo}
                    >
                      Try the offline demo <Icon name="arrow" size={15} />
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function DemoForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    vol: "50–250 visits / month",
  });
  const [err, setErr] = useState({});
  const [ok, setOk] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErr = {};
    if (!form.name.trim()) nextErr.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      nextErr.email = "Please enter a valid work email";
    setErr(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setOk(true);
    window.location.href = `mailto:info@wellcreator.com?subject=${encodeURIComponent(
      "Mystery Shopping Cloud Demo",
    )}&body=${encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nMonthly visit volume: ${form.vol}`,
    )}`;
  };

  if (ok) {
    return (
      <motion.div
        className="wcm-form-ok"
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <CheckCircle2 size={20} />
        <span>
          Your email client should open with your pre-filled demo request.
        </span>
      </motion.div>
    );
  }

  return (
    <form className="wcm-form" onSubmit={handleSubmit} noValidate>
      <label>
        Name
        <input
          type="text"
          value={form.name}
          placeholder="Alex Morgan"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          aria-invalid={!!err.name}
        />
        {err.name && <em>{err.name}</em>}
      </label>

      <label>
        Work email
        <input
          type="email"
          value={form.email}
          placeholder="alex@agency.com"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          aria-invalid={!!err.email}
        />
        {err.email && <em>{err.email}</em>}
      </label>

      <label>
        Monthly visit volume
        <select
          value={form.vol}
          onChange={(e) => setForm({ ...form, vol: e.target.value })}
        >
          <option>Under 50 visits / month</option>
          <option>50–250 visits / month</option>
          <option>250–1,000 visits / month</option>
          <option>1,000+ visits / month</option>
        </select>
      </label>

      <button type="submit" className="wcm-btn wcm-btn-amber">
        Send request <Icon name="arrow" size={16} />
      </button>
    </form>
  );
}

/* ---------- SEO Meta Injector ---------- */
class PageSEO extends React.Component {
  componentDidMount() {
    this.apply();
  }
  componentDidUpdate(prev) {
    if (prev.canonical !== this.props.canonical) {
      this.restore();
      this.apply();
    }
  }
  componentWillUnmount() {
    this.restore();
  }
  apply() {
    if (typeof document === "undefined") return;
    const { canonical } = this.props;
    const { title, description } = mysteryShoppingSEO;
    this.oldTitle = document.title;
    document.title = title;
    this.changes = [];
    const set = (tag, key, name, attr, value) => {
      let el = document.head.querySelector(`${tag}[${key}="${name}"]`);
      const created = !el;
      if (created) {
        el = document.createElement(tag);
        el.setAttribute(key, name);
        document.head.appendChild(el);
      }
      this.changes.push({ el, created, attr, previous: el.getAttribute(attr) });
      el.setAttribute(attr, value);
    };
    set("meta", "name", "description", "content", description);
    set("link", "rel", "canonical", "href", canonical);
    [
      ["og:title", title],
      ["og:description", description],
      ["og:type", "website"],
      ["og:url", canonical],
      ["og:site_name", "wellcreator"],
      ["og:locale", "en_GB"],
    ].forEach(([k, v]) => set("meta", "property", k, "content", v));
    [
      ["twitter:card", "summary"],
      ["twitter:title", title],
      ["twitter:description", description],
    ].forEach(([k, v]) => set("meta", "name", k, "content", v));
  }
  restore() {
    if (typeof document === "undefined" || !this.changes) return;
    document.title = this.oldTitle;
    this.changes.forEach(({ el, created, attr, previous }) => {
      if (created) el.remove();
      else if (previous === null) el.removeAttribute(attr);
      else el.setAttribute(attr, previous);
    });
    this.changes = null;
  }
  render() {
    return null;
  }
}

/* ---------- Root MysteryShopping Page ---------- */
export default function MysteryShopping({
  demoHref = "mailto:info@wellcreator.com?subject=Mystery%20Shopping%20Cloud%20Demo",
  salesHref = demoHref,
  canonical = mysteryShoppingSEO.canonical,
  manageSEO = true,
}) {
  const [mobileStep, setMobileStep] = useState(0);

  return (
    <main className={base} id="wcm-top">
      {manageSEO && <PageSEO canonical={canonical} />}

      {/* A. HERO / OVERVIEW */}
      <section className="wcm-hero" aria-labelledby="wcm-title">
        <div className="wcm-wrap wcm-hero-grid">
          <div>
            <p className="wcm-kicker">
              <span className="wcm-dot" /> MYSTERY SHOPPING CLOUD
            </p>
            <h1 id="wcm-title">
              Every visit. Every insight. <span>One platform.</span>
            </h1>
            <p className="wcm-hero-lead">
              Bring mystery shopping campaigns, field evidence, quality
              assurance and client reporting together in one connected analytics
              workspace.
            </p>
            <div className="wcm-buttons">
              <a className="wcm-btn wcm-btn-amber" href={demoHref}>
                Request a demo <Icon name="arrow" size={16} />
              </a>
              <a className="wcm-btn wcm-btn-outline" href="#wcm-platform">
                <Icon name="play" size={15} /> Explore the platform
              </a>
            </div>
            <p className="wcm-stage">
              <span>Product preview</span> · Request a pilot walkthrough
            </p>
            <div className="wcm-trust">
              {[
                "Agency-first SaaS",
                "Client intelligence",
                "White-label roadmap",
              ].map((t) => (
                <span key={t}>
                  <Icon name="check" size={14} />
                  {t}
                </span>
              ))}
            </div>
          </div>

          <figure className="wcm-hero-visual">
            <HeroDashboard />
            <figcaption>
              Illustrative CX analytics interface · demonstration sample data
              only
            </figcaption>
          </figure>
        </div>
      </section>

      <SubNav demoHref={demoHref} />

      {/* B. PERFORMANCE OVERVIEW & OPERATING MODELS */}
      <Rv
        as="section"
        className="wcm-section wcm-wrap"
        id="wcm-solutions"
        aria-labelledby="wcm-solutions-title"
      >
        <SectionHead
          kicker="Performance overview & operating models"
          title="Live operational clarity across every audit wave"
          lead="Monitor visit pace, compliance and client scorecards, with flexible operating models for agencies, brands and delivery partners."
          badge="Illustrative metrics · sample data"
          id="wcm-solutions-title"
        />

        <div className="wcm-kpi-overview">
          {KPI_OVERVIEW.map((kpi) => (
            <div className="wcm-kpi-panel" key={kpi.label}>
              <div className="wcm-kpi-top">
                <span>{kpi.label}</span>
                <div className="wcm-kpi-icon">
                  <Icon name={kpi.ic} size={14} />
                </div>
              </div>
              <div className="wcm-kpi-num">
                <strong>
                  <Num v={kpi.val} dec={kpi.dec} suffix={kpi.suf} />
                </strong>
                <em className={kpi.warn ? "is-amber" : ""}>{kpi.delta}</em>
              </div>
              <div className="wcm-kpi-foot">
                <div className="wcm-bar-track">
                  <i
                    style={{
                      width: `${kpi.pct}%`,
                      background: kpi.warn ? "#f5a623" : "#1e2347",
                    }}
                  />
                </div>
                <small>{kpi.note}</small>
              </div>
            </div>
          ))}
        </div>

        <div className="wcm-offers-grid">
          {OFFERS.map((o, i) => (
            <OfferPanel key={o.title} o={o} i={i} salesHref={salesHref} />
          ))}
        </div>
      </Rv>

      {/* C. STORE PERFORMANCE ANALYTICS */}
      <Rv
        as="section"
        className="wcm-section wcm-section-alt"
        id="wcm-insights"
        aria-labelledby="wcm-insights-title"
      >
        <div className="wcm-wrap">
          <SectionHead
            kicker="Store performance analytics"
            title="Turn every visit into meaningful branch action"
            lead="Compare regions, isolate service gaps and manage corrective actions. AI-assisted summaries support human QA review rather than replacing it."
            badge="Interactive · sample findings"
            id="wcm-insights-title"
          />
          <StoreAnalytics />
        </div>
      </Rv>

      {/* D. MYSTERY SHOPPING PROCESS */}
      <Rv
        as="section"
        className="wcm-section wcm-wrap"
        id="wcm-workflow"
        aria-labelledby="wcm-workflow-title"
      >
        <SectionHead
          kicker="Mystery shopping process"
          title="One connected workflow from brief to improvement"
          lead="A structured pipeline connecting campaign planning, shopper dispatch, field evidence, QA review and client outcomes."
          badge="6-stage pipeline"
          id="wcm-workflow-title"
        />
        <WorkflowProcess />
      </Rv>

      {/* E. EVALUATION REPORT PREVIEW & INDUSTRY CRITERIA */}
      <Rv
        as="section"
        className="wcm-section wcm-section-alt"
        id="wcm-industries"
        aria-labelledby="wcm-industries-title"
      >
        <div className="wcm-wrap">
          <SectionHead
            kicker="Evaluation report preview"
            title="Structured inspection reports built around your industry"
            lead="Switch industry presets and toggle evaluation criteria to see how field observations roll up into weighted client scorecards."
            badge="Interactive scorecard · sample"
            id="wcm-industries-title"
          />
          <EvaluationReportPreview />
        </div>
      </Rv>

      {/* F. PLATFORM ECOSYSTEM & ROLE WORKSPACES */}
      <Rv
        as="section"
        className="wcm-section wcm-wrap"
        id="wcm-platform"
        aria-labelledby="wcm-platform-title"
      >
        <SectionHead
          kicker="The product ecosystem"
          title="Everything your audit operations need"
          lead="Explore prototype capabilities and role-scoped views across agency operations, QA reviewers, clients and field shoppers."
          badge="Prototype explorer"
          id="wcm-platform-title"
        />
        <PlatformEcosystem />
      </Rv>

      {/* MOBILE APP + BUSINESS OUTCOMES */}
      <Rv
        as="section"
        className="wcm-section wcm-section-alt"
        id="wcm-mobile"
        aria-labelledby="wcm-mobile-title"
      >
        <div className="wcm-wrap">
          <SectionHead
            kicker="Fieldwork & business outcomes"
            title="A shopper experience built for real-world stores."
            lead="Give field shoppers a focused workspace from accepting a visit to offline queuing and QA submission."
            badge="Interactive · sample visit"
            id="wcm-mobile-title"
          />

          <div className="wcm-fo-stack">
            <ShopperDashboard
              title="Shopper workspace"
              subtitle="Live visit · sample data"
              onScreen={setMobileStep}
            />
            <ShopperDashboard
              title="Offline-first queue"
              subtitle="Poor-signal visit · sample data"
              off0
            />
          </div>

          <div className="wcm-fo-foot">
            <div>
              <div className="wcm-checklist">
                {MOBILE_LIST.map((item, idx) => (
                  <motion.div
                    key={item}
                    animate={{
                      borderColor: idx === mobileStep ? "#f5a623" : "#e4e7ec",
                      background: idx === mobileStep ? "#fff8eb" : "#f5f7fc",
                    }}
                  >
                    <Icon name="check" size={16} />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
              <a className="wcm-text-link" href={demoHref}>
                Request a mobile walkthrough <Icon name="arrow" size={16} />
              </a>
            </div>

            <div className="wcm-outcomes-strip">
              {OUTCOMES.map(([num, title, desc]) => (
                <div key={title}>
                  <span>{num}</span>
                  <b>{title}</b>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="wcm-disclosure">
            Shopper workspace shown as a web dashboard concept · Android &amp;
            iOS source in development
          </p>
        </div>
      </Rv>

      {/* SECURITY & ROADMAP */}
      <Rv
        as="section"
        className="wcm-section wcm-wrap"
        id="wcm-security"
        aria-labelledby="wcm-security-title"
      >
        <SectionHead
          kicker="Enterprise foundations"
          title="Designed for trust. Built to evolve."
          lead="Development priorities cover secure tenant operations and international readiness, with commercial release subject to verification."
          badge="Governance & roadmap"
          id="wcm-security-title"
        />

        <div className="wcm-security-grid">
          <SecurityPanel />
          <article>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 8,
              }}
            >
              <Icon name="globe" size={19} />
              <h3>Commercial roadmap</h3>
            </div>
            <ul className="wcm-sec-bullets">
              {[
                "Advanced white-label domains and branded mobile packages",
                "Advanced AI anomaly detection with human review",
                "Enterprise SSO, integrations and deeper analytics",
                "Recurring billing, device testing and release validation",
              ].map((item) => (
                <li key={item}>
                  <Icon name="clock" size={16} />
                  <span>{item}</span>
                  <em>Planned</em>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <p className="wcm-disclosure">
          No compliance certification, production availability, or guaranteed
          service level is implied. Feature availability is confirmed during the
          pilot discussion. Permission matrix and log are illustrative sample
          data.
        </p>
      </Rv>

      {/* FAQ */}
      <Rv
        as="section"
        className="wcm-section wcm-section-alt"
        id="wcm-faq"
        aria-labelledby="wcm-faq-title"
      >
        <div className="wcm-wrap wcm-faq-grid">
          <div>
            <p className="wcm-kicker">
              <span className="wcm-dot" /> Frequently asked questions
            </p>
            <h2 id="wcm-faq-title">Get to know Mystery Shopping Cloud</h2>
            <p className="wcm-lead">
              Clear answers on platform scope, shopper compensation, offline
              capability and pilot availability.
            </p>
          </div>
          <FaqList />
        </div>
      </Rv>

      {/* G. FINAL LIGHT-THEME CTA */}
      <Rv as="section" className="wcm-section wcm-wrap">
        <div className="wcm-cta">
          <div>
            <p className="wcm-kicker">
              <span className="wcm-dot" /> Let&apos;s talk about your next audit
            </p>
            <h2>Ready to simplify your field operations?</h2>
            <p>
              Tell us about your agency, visit volumes and reporting needs.
              Explore a tailored product walkthrough or pilot.
            </p>
            <div className="wcm-buttons">
              <a className="wcm-btn wcm-btn-primary" href={demoHref}>
                Request a demo <Icon name="arrow" size={16} />
              </a>
              <a className="wcm-btn wcm-btn-outline" href={salesHref}>
                Talk to sales
              </a>
            </div>
          </div>
          <DemoForm />
        </div>
      </Rv>
    </main>
  );
}