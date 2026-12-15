import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionConfig,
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
const DemoContext = React.createContext(null);
const LIVE_INTERVAL = 3500;
const INTERACTION_GRACE = 5000;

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
// Visibility-aware automatic previews. User interactions get a short grace period,
// not a permanent playback stop. Reduced motion affects animation, not data.
function isInteracting(el) {
  if (!el || typeof document === "undefined") return false;
  const focused = document.activeElement;
  const keyboardFocus =
    focused &&
    el.contains(focused) &&
    (focused.matches(":focus-visible") ||
      focused.matches("input,textarea,select,[contenteditable=true]"));
  const hover =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover)").matches &&
    el.matches(":hover");
  return Boolean(keyboardFocus || hover);
}
function useLive(ref, ms, fn, { protectInteraction = true } = {}) {
  const inView = useInView(ref, { margin: "0px" });
  const fnRef = useRef(fn);
  const holdUntil = useRef(0);
  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);
  useEffect(() => {
    if (!inView) return undefined;
    const id = setInterval(() => {
      const el = ref.current;
      if (!el || document.hidden) return;
      const interacting =
        protectInteraction &&
        (isInteracting(el) || Date.now() < holdUntil.current);
      if (!interacting) fnRef.current();
    }, ms);
    return () => clearInterval(id);
  }, [inView, ms, ref, protectInteraction]);
  const hold = React.useCallback(() => {
    holdUntil.current = Date.now() + INTERACTION_GRACE;
  }, []);
  const poke = React.useCallback(
    (event) => {
      if (
        event.target.closest?.('button,input,select,textarea,[role="button"]')
      )
        hold();
    },
    [hold],
  );
  return { poke, hold };
}

// A bounded, deterministic read-only slice of the shared in-memory visit ledger.
function useDemoRows() {
  const demo = React.useContext(DemoContext);
  const seed = React.useMemo(buildVisits, []);
  return demo?.visits || seed;
}
function DemoProgress({ label, value, detail }) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className="wcm-live-progress">
      <div className="wcm-live-line">
        <span>{label}</span>
        <b>
          <Num v={safe} suffix="%" />
        </b>
      </div>
      <Progress value={safe} />
      {detail && <small>{detail}</small>}
    </div>
  );
}

function Num({ v, dec = 0, suffix = "", currency = false }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const [d, setD] = useState(0);
  const target = Number.isFinite(Number(v)) ? Number(v) : 0;

  useEffect(() => {
    if (reduce) {
      mv.set(target);
      setD(target);
      return undefined;
    }
    const ctrl = animate(mv, target, { duration: 0.65, onUpdate: setD });
    return () => ctrl.stop();
  }, [target, mv, reduce]);

  const shown = reduce ? target : d;
  return (
    <span aria-live="off">
      {currency ? money(Math.round(shown)) : shown.toFixed(dec)}
      {suffix}
    </span>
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

function SectionHead({ kicker, title, lead, id }) {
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
    </div>
  );
}

/* ---------- domain datasets (illustrative sample data only) ---------- */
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

// Stable demonstration dataset. No customer data or payment operations.
const DEMO_END = "2026-12-06";
const REGIONS = ["London", "Manchester", "Birmingham", "Leeds"];
const REGION_BIAS = { London: 5, Manchester: 0, Birmingham: -7, Leeds: 2 };
const clamp = (n) => Math.max(55, Math.min(100, n));
const STORES = [
  "Aster Retail",
  "Harbour Coffee",
  "Northline Market",
  "Elm & Oak",
];
const SHOPPERS = [
  "Alex Morgan",
  "Sara Ahmed",
  "Jamie Wilson",
  "Amira Khan",
  "Taylor Reed",
  "Jordan Lee",
];
const CATEGORIES = [
  "Service",
  "Cleanliness",
  "Product knowledge",
  "Compliance",
];
const STATES = ["Scheduled", "In progress", "Pending review", "Completed"];
const STATE_COLORS = {
  Scheduled: "#a7b0c8",
  "In progress": "#3a4274",
  "Pending review": "#f5a623",
  Completed: "#1e2347",
};
const money = (n) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(
    n / 100,
  );
const percent = (n) => (n == null ? "—" : `${Math.round(n * 10) / 10}%`);
const mean = (a) => (a.length ? a.reduce((s, n) => s + n, 0) / a.length : null);
const score = (v) => (v.ratings ? Math.round(mean(v.ratings)) : null);
const dateLabel = (d) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
const weekLabel = (w) =>
  new Date(Date.UTC(2026, 8, 14 + w * 7)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
function buildVisits() {
  return Array.from({ length: 248 }, (_, i) => {
    const week = Math.floor((i * 12) / 248);
    const region = REGIONS[(i + week) % REGIONS.length];
    const bucket = (i * 37) % 248;
    const status =
      bucket < 186
        ? "Completed"
        : bucket < 218
          ? "Pending review"
          : bucket < 233
            ? "In progress"
            : "Scheduled";
    const baseScore =
      status === "Completed"
        ? clamp(
            84 +
              REGION_BIAS[region] +
              ((i * 11) % 13) -
              6 +
              Math.floor(week / 4),
          )
        : 82 + (i % 13);
    const ratings = ["Completed", "Pending review"].includes(status)
      ? [
          clamp(baseScore + 3),
          clamp(baseScore - 4 + (i % 3)),
          clamp(baseScore + (i % 5) - 2),
          clamp(baseScore - 2 - (i % 4)),
        ]
      : null;
    return {
      id: `MS-${2401 + i}`,
      week,
      store: `${STORES[(Math.floor(i / 4) + week) % 4]} · ${region}`,
      region,
      shopper: SHOPPERS[(i + Math.floor(i / 5) + week * 2) % 6],
      date: new Date(Date.UTC(2026, 8, 14 + week * 7 + (i % 7)))
        .toISOString()
        .slice(0, 10),
      status,
      ratings,
      fee: 2500 + ((i * 7) % 6) * 500,
      paid: status === "Completed" && week < 9 && i % 5 !== 0,
    };
  });
}
function summarize(rows) {
  const completed = rows.filter((v) => v.status === "Completed");
  return {
    total: rows.length,
    completed: completed.length,
    pending: rows.filter((v) => v.status === "Pending review").length,
    score: mean(completed.map(score)),
    compliance: mean(completed.map((v) => v.ratings[3])),
    active: new Set(
      rows.filter((v) => v.status === "In progress").map((v) => v.shopper),
    ).size,
    completion: rows.length ? (100 * completed.length) / rows.length : null,
  };
}
function nextEvent(visits, tick, protectedId) {
  const pending = visits.filter((v) => v.status !== "Completed");
  const scheduled = visits.filter((v) => v.status === "Scheduled");
  const payable = visits.find((v) => v.status === "Completed" && !v.paid);
  const settled = visits.find(
    (v) => v.status === "Completed" && v.paid && v.id !== protectedId,
  );
  const event = (visit, message, status, next) => ({
    visits: next,
    event: {
      id: `event-${tick + 1}`,
      type: message,
      store: visit.store,
      status,
      visitId: visit.id,
      tick: tick + 1,
    },
  });
  // Payouts can only follow approval. This is an in-memory demo ledger.
  if (
    payable &&
    (tick % 6 === 5 || (visits.length >= 272 && !settled && !pending.length))
  ) {
    return event(
      payable,
      "Demo payout recorded after approval",
      "Paid",
      visits.map((v) => (v.id === payable.id ? { ...v, paid: true } : v)),
    );
  }
  // Replenish the pipeline without resetting filters or accumulating unbounded records.
  if (
    (!pending.length || (tick % 6 === 0 && scheduled.length < 5)) &&
    (visits.length < 272 || settled)
  ) {
    const id = Math.max(...visits.map((v) => Number(v.id.slice(3)))) + 1;
    const region = REGIONS[id % REGIONS.length];
    const visit = {
      id: `MS-${id}`,
      week: 11,
      store: `${STORES[Math.floor(id / 4) % STORES.length]} · ${region}`,
      region,
      shopper: SHOPPERS[id % SHOPPERS.length],
      date: DEMO_END,
      status: "Scheduled",
      ratings: null,
      fee: 2500 + (id % 6) * 500,
      paid: false,
    };
    const next =
      visits.length >= 272 ? visits.filter((v) => v.id !== settled.id) : visits;
    return event(visit, "New sample assignment scheduled", visit.status, [
      ...next,
      visit,
    ]);
  }
  const preferred = [
    "In progress",
    "Pending review",
    "Scheduled",
    "Pending review",
  ][tick % 4];
  const candidate = [preferred, "In progress", "Pending review", "Scheduled"]
    .map((status) => visits.find((v) => v.status === status))
    .find(Boolean);
  if (!candidate) return null;
  const status = STATES[STATES.indexOf(candidate.status) + 1];
  const ratings =
    status === "Pending review"
      ? CATEGORIES.map(
          (_, j) => 77 + ((Number(candidate.id.slice(3)) + j * 7) % 19),
        )
      : candidate.ratings;
  const visit = { ...candidate, status, ratings };
  const message = {
    "In progress": "Shopper started inspection",
    "Pending review": "Evaluation submitted",
    Completed: "Demo QA approved · score updated",
  }[status];
  return event(
    visit,
    message,
    status,
    visits.map((v) => (v.id === visit.id ? visit : v)),
  );
}
function Status({ value }) {
  return (
    <span
      className={
        "ms-status ms-status-" + value.toLowerCase().replace(/ /g, "-")
      }
    >
      <i />
      {value}
    </span>
  );
}
function Panel({ title, subtitle, children, extra, id, className = "" }) {
  return (
    <section id={id} className={"ms-panel " + className}>
      <div className="ms-panel-head">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {extra}
      </div>
      {children}
    </section>
  );
}
function Metric({ label, value, detail, icon, tone = "" }) {
  const numeric =
    typeof value === "number" ||
    (typeof value === "string" && /^\d+(\.\d+)?%$/.test(value));
  const currency = typeof value === "string" && /^£[\d,]+\.\d{2}$/.test(value);
  return (
    <div className={"ms-metric " + tone}>
      <div className="ms-metric-head">
        <span>{label}</span>
        <Icon name={icon} size={18} />
      </div>
      <strong className="ms-value">
        {currency ? (
          <Num
            currency
            v={Math.round(Number(value.replace(/[£,]/g, "")) * 100)}
          />
        ) : numeric ? (
          <Num
            v={parseFloat(value)}
            dec={String(value).includes(".") ? 1 : 0}
            suffix={String(value).endsWith("%") ? "%" : ""}
          />
        ) : (
          value
        )}
      </strong>
      <small>{detail}</small>
    </div>
  );
}
function Progress({ value, color }) {
  return (
    <div
      className="ms-progress"
      role="progressbar"
      aria-valuenow={Math.round(value || 0)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: `${value || 0}%`, background: color }} />
    </div>
  );
}
const EVENT_MESSAGES = {
  Scheduled: "Shopper assigned to visit",
  "In progress": "Store inspection in progress",
  "Pending review": "Evaluation awaiting review",
  Completed: "Report approved · score updated",
};
function initialEvents(visits) {
  return ["Completed", "Pending review", "In progress", "Scheduled"].map(
    (status, i) => {
      const visit = visits
        .slice()
        .reverse()
        .find((v) => v.status === status);
      return {
        id: `seed-${i}`,
        type: EVENT_MESSAGES[status],
        store: visit.store,
        status,
        visitId: visit.id,
        tick: -i,
      };
    },
  );
}
const PAGE_SIZE = 8;
class Dashboard extends React.Component {
  constructor(props) {
    super(props);
    this.state = this.initial();
    this.timer = null;
    this.exportUrls = new Set();
    this.exportTimers = new Set();
    this.reportHoldUntil = 0;
    this.surveyHoldUntil = 0;
  }
  initial() {
    const visits = buildVisits();
    return {
      visits,
      events: initialEvents(visits),
      tick: 0,
      period: 12,
      region: "All regions",
      status: "All",
      query: "",
      sort: "date",
      direction: "desc",
      page: 1,
      week: null,
      selectedId: visits
        .slice()
        .reverse()
        .find((v) => v.status === "Completed").id,
      nav: "Overview",
      surveyAnswer: "Good",
      payoutQuery: "",
      payoutStatus: "All",
      payoutPage: 1,
    };
  }
  componentDidMount() {
    this.publishScope();
    this.start();
  }
  componentDidUpdate(prevProps, prev) {
    if (
      prev.visits !== this.state.visits ||
      prev.region !== this.state.region ||
      prev.period !== this.state.period
    )
      this.publishScope();
  }
  componentWillUnmount() {
    this.stop();
    this.exportTimers.forEach(clearTimeout);
    this.exportUrls.forEach((url) => URL.revokeObjectURL(url));
    this.exportTimers.clear();
    this.exportUrls.clear();
  }
  publishScope() {
    this.props.onScopeChange?.(this.scoped());
    this.props.onSnapshot?.({
      visits: this.state.visits,
      latest: this.state.events[0],
      events: this.state.events,
      tick: this.state.tick,
      reviewVisit: this.reviewVisit,
      recordPayout: this.recordPayout,
    });
  }
  stop = () => {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  };
  start = () => {
    if (this.timer !== null) return;
    this.timer = setInterval(() => {
      if (!document.hidden) this.advance();
    }, LIVE_INTERVAL);
  };
  advance = () =>
    this.setState((prev) => {
      const result = nextEvent(prev.visits, prev.tick, prev.selectedId);
      if (!result) return null;
      const report =
        ["Pending review", "Completed"].includes(result.event.status) &&
        Date.now() >= this.reportHoldUntil &&
        !isInteracting(document.getElementById("wcm-report-preview"));
      return {
        visits: result.visits,
        events: [result.event, ...prev.events].slice(0, 7),
        tick: prev.tick + 1,
        selectedId: report ? result.event.visitId : prev.selectedId,
        surveyAnswer:
          Date.now() >= this.surveyHoldUntil
            ? ["Excellent", "Good", "Average", "Poor"][
                Math.floor(prev.tick / 2) % 4
              ]
            : prev.surveyAnswer,
      };
    });
  reviewVisit = (id, approve) => {
    this.setState((prev) => {
      const visit = prev.visits.find((v) => v.id === id);
      if (!visit || visit.status !== "Pending review") return null;
      const status = approve ? "Completed" : "In progress";
      const updated = {
        ...visit,
        status,
        ratings: approve ? visit.ratings : null,
      };
      const visits = prev.visits.map((v) => (v.id === id ? updated : v));
      const tick = prev.tick + 1;
      return {
        visits,
        tick,
        events: [
          {
            id: `manual-${tick}`,
            type: approve
              ? "QA approved evaluation"
              : "QA requested correction",
            store: visit.store,
            status,
            visitId: id,
            tick,
          },
          ...prev.events,
        ].slice(0, 7),
      };
    });
  };
  recordPayout = (id) =>
    this.setState((prev) => {
      const visit = prev.visits.find((v) => v.id === id);
      if (!visit || visit.status !== "Completed" || visit.paid) return null;
      const tick = prev.tick + 1;
      return {
        visits: prev.visits.map((v) =>
          v.id === id ? { ...v, paid: true } : v,
        ),
        tick,
        events: [
          {
            id: `payment-${tick}`,
            type: "Demo payout recorded",
            store: visit.store,
            status: "Paid",
            visitId: id,
            tick,
          },
          ...prev.events,
        ].slice(0, 7),
      };
    });
  scoped() {
    const { visits, period, region } = this.state;
    return visits.filter(
      (v) =>
        v.week >= 12 - period &&
        (region === "All regions" || v.region === region),
    );
  }
  selectFilter = (key, value) =>
    this.setState({
      [key]: value,
      page: 1,
      ...(["period", "region"].includes(key)
        ? { week: null, payoutPage: 1 }
        : {}),
    });
  sortBy = (key) =>
    this.setState((s) => ({
      sort: key,
      direction: s.sort === key && s.direction === "asc" ? "desc" : "asc",
      page: 1,
    }));
  filtered(rows) {
    const { query, status, week, sort, direction } = this.state;
    const q = query.trim().toLowerCase();
    return rows
      .filter(
        (v) =>
          (status === "All" || v.status === status) &&
          (week === null || v.week === week) &&
          (!q ||
            [v.id, v.store, v.shopper, v.region].some((x) =>
              x.toLowerCase().includes(q),
            )),
      )
      .sort((a, b) => {
        const x = sort === "score" ? score(a) : a[sort],
          y = sort === "score" ? score(b) : b[sort];
        if (x == null) return y == null ? 0 : 1;
        if (y == null) return -1;
        return (
          (typeof x === "number" ? x - y : String(x).localeCompare(String(y))) *
          (direction === "asc" ? 1 : -1)
        );
      });
  }
  viewReport = (id) => {
    this.reportHoldUntil = Date.now() + INTERACTION_GRACE;
    this.setState({ selectedId: id, nav: "Reports" }, () => {
      const el = document.getElementById("wcm-report-preview");
      if (el) {
        el.scrollIntoView({ block: "nearest" });
        el.focus({ preventScroll: true });
      }
    });
  };
  exportRows = (rows, name, finance = false) => {
    const escape = (v) =>
      '"' +
      String(v ?? "")
        .replace(/^[=+\-@]/, "'$&")
        .replace(/"/g, '""') +
      '"';
    const data = finance
      ? [
          ["Visit ID", "Shopper", "Store", "GBP", "Status"],
          ...rows.map((v) => [
            v.id,
            v.shopper,
            v.store,
            (v.fee / 100).toFixed(2),
            v.paid ? "Paid" : "Payable",
          ]),
        ]
      : [
          [
            "Visit ID",
            "Store",
            "Location",
            "Shopper",
            "Date",
            "Score",
            "Status",
          ],
          ...rows.map((v) => [
            v.id,
            v.store,
            v.region,
            v.shopper,
            v.date,
            score(v),
            v.status,
          ]),
        ];
    const url = URL.createObjectURL(
      new Blob([data.map((r) => r.map(escape).join(",")).join("\r\n")], {
        type: "text/csv;charset=utf-8;",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    this.exportUrls.add(url);
    const timer = setTimeout(() => {
      URL.revokeObjectURL(url);
      this.exportUrls.delete(url);
      this.exportTimers.delete(timer);
    }, 1000);
    this.exportTimers.add(timer);
  };
  renderTrend(rows) {
    const { period, week } = this.state;
    const groups = Array.from({ length: period }, (_, i) => {
      const w = 12 - period + i;
      const r = rows.filter((v) => v.week === w);
      return {
        w,
        total: r.length,
        done: r.filter((v) => v.status === "Completed").length,
        score: mean(r.filter((v) => v.status === "Completed").map(score)),
      };
    });
    const max = Math.max(
      6,
      Math.ceil(Math.max(...groups.map((g) => g.total)) / 3) * 3,
    );
    return (
      <Panel
        title="Visit completion trend"
        subtitle="Weekly scheduled volume and completed inspections"
        extra={<span className="ms-unit">Visits / week</span>}
      >
        <div className="ms-legend">
          <span>
            <i style={{ background: "#1e2347" }} />
            Completed
          </span>
          <span>
            <i style={{ background: "#f5a623" }} />
            Not completed
          </span>
        </div>
        <div className="ms-chart-grid">
          <div className="ms-axis">
            {[max, Math.round((max * 2) / 3), Math.round(max / 3), 0].map(
              (v, i) => (
                <span key={i}>{v}</span>
              ),
            )}
          </div>
          <div className="ms-chart-scroll">
            <div
              className="ms-bars"
              style={{
                gridTemplateColumns: `repeat(${groups.length},minmax(34px,1fr))`,
              }}
            >
              {groups.map((g) => (
                <button
                  type="button"
                  key={g.w}
                  className={
                    "ms-bar-group " + (week === g.w ? "ms-bar-selected" : "")
                  }
                  aria-pressed={week === g.w}
                  title={`${weekLabel(g.w)}: ${g.done}/${g.total} completed; CX ${percent(g.score)}`}
                  aria-label={`${weekLabel(g.w)}, ${g.done} completed of ${g.total}. Filter visits`}
                  onClick={() =>
                    this.selectFilter("week", week === g.w ? null : g.w)
                  }
                >
                  <span
                    className="ms-bar-count"
                    style={{
                      bottom: `calc(${(100 * g.total) / max}% + 2px)`,
                      top: "auto",
                    }}
                  >
                    {g.total}
                  </span>
                  <span
                    className="ms-bar-stack"
                    style={{ height: `${(100 * g.total) / max}%` }}
                  >
                    <i
                      style={{ flex: g.total - g.done, background: "#f5a623" }}
                    />
                    <i style={{ flex: g.done, background: "#1e2347" }} />
                  </span>
                  <small>{weekLabel(g.w)}</small>
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="ms-hint">
          Select a week to filter the visit register. Hover or focus a bar for
          details.
        </p>
        <div className="ms-score-trend">
          <b>Weekly CX score</b>
          <div className="ms-score-scroll">
            <svg
              className="ms-score-line"
              viewBox="0 0 640 105"
              role="img"
              aria-label="Weekly approved experience scores; values listed below"
            >
              <g stroke="#e4e7ec" strokeWidth="1">
                {[20, 47, 74].map((y) => (
                  <path key={y} d={`M28 ${y}H628`} />
                ))}
              </g>
              <g fill="#667085" fontSize="10">
                <text x="1" y="24">
                  100
                </text>
                <text x="8" y="51">
                  80
                </text>
                <text x="8" y="78">
                  60
                </text>
              </g>
              {groups.map((g, i) => {
                const x = 36 + (i * 580) / Math.max(1, groups.length - 1),
                  y = 20 + (100 - (g.score ?? 60)) * 1.35,
                  prior = groups[i - 1];
                return (
                  <g key={g.w}>
                    {g.score != null && prior?.score != null && (
                      <path
                        d={`M${36 + ((i - 1) * 580) / Math.max(1, groups.length - 1)} ${20 + (100 - prior.score) * 1.35}L${x} ${y}`}
                        fill="none"
                        stroke="#c4244f"
                        strokeWidth="2.4"
                      />
                    )}
                    {g.score != null && (
                      <circle cx={x} cy={y} r="3.5" fill="#c4244f">
                        <title>
                          {weekLabel(g.w)}: {percent(g.score)}
                        </title>
                      </circle>
                    )}
                    <text
                      x={x}
                      y="100"
                      fill="#667085"
                      fontSize="9"
                      textAnchor="middle"
                    >
                      {weekLabel(g.w)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="ms-score-points">
            {groups.map((g) => (
              <div key={g.w} title={`${weekLabel(g.w)}: ${percent(g.score)}`}>
                <span>{percent(g.score)}</span>
              </div>
            ))}
          </div>
        </div>
      </Panel>
    );
  }
  renderStatus(rows) {
    let cursor = 0;
    const circumference = 2 * Math.PI * 42;
    const segments = STATES.map((status) => {
      const n = rows.filter((v) => v.status === status).length;
      const length = rows.length ? (circumference * n) / rows.length : 0;
      const offset = -cursor;
      cursor += length;
      return { status, n, length, offset };
    });
    return (
      <Panel
        title="Inspection status"
        subtitle="Distribution across the selected scope"
      >
        <div className="ms-donut wcm-live-donut">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#e4e7ec"
              strokeWidth="12"
            />
            {segments.map(({ status, length, offset }) => (
              <circle
                key={status}
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke={STATE_COLORS[status]}
                strokeWidth="12"
                transform="rotate(-90 50 50)"
                strokeDasharray={`${length} ${circumference}`}
                strokeDashoffset={offset}
              />
            ))}
          </svg>
          <div>
            <strong>
              <Num v={rows.length} />
            </strong>
            <small>Total visits</small>
          </div>
        </div>
        <div className="ms-breakdown">
          {segments
            .slice()
            .reverse()
            .map(({ status, n }) => (
              <button
                type="button"
                key={status}
                onClick={() => this.selectFilter("status", status)}
              >
                <span>
                  <i style={{ background: STATE_COLORS[status] }} />
                  {status}
                </span>
                <b>
                  <Num v={n} />
                </b>
              </button>
            ))}
        </div>
      </Panel>
    );
  }
  renderTable(rows) {
    const { status, query, sort, direction, page, week } = this.state;
    const filtered = this.filtered(rows),
      pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)),
      current = Math.min(page, pages);
    const visible = filtered.slice(
      (current - 1) * PAGE_SIZE,
      current * PAGE_SIZE,
    );
    const columns = [
      ["id", "Visit ID"],
      ["store", "Store"],
      ["region", "Location"],
      ["shopper", "Shopper"],
      ["date", "Visit date"],
      ["score", "Score"],
      ["status", "Status"],
    ];
    return (
      <Panel
        id="wcm-visit-register"
        title="Visit register"
        subtitle="Search inspections, monitor progress and open individual reports."
        extra={
          <button
            type="button"
            className="ms-button ms-secondary"
            onClick={() => this.exportRows(filtered, "mystery-visits-demo.csv")}
          >
            Export CSV
          </button>
        }
      >
        <div className="ms-table-tools">
          <label className="ms-search">
            <span>Search visits</span>
            <input
              aria-label="Search visits"
              type="search"
              placeholder="Store, shopper or visit ID"
              value={query}
              onChange={(e) => this.selectFilter("query", e.target.value)}
            />
          </label>
          <label>
            <span>Visit status</span>
            <select
              aria-label="Visit status"
              value={status}
              onChange={(e) => this.selectFilter("status", e.target.value)}
            >
              {["All", ...STATES].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          {week !== null && (
            <button
              type="button"
              className="ms-button ms-secondary"
              onClick={() => this.selectFilter("week", null)}
            >
              Week of {weekLabel(week)} ×
            </button>
          )}
        </div>
        <div className="ms-tabs" aria-label="Visit status tabs">
          {["All", ...STATES].map((s) => (
            <button
              type="button"
              key={s}
              aria-pressed={status === s}
              className={status === s ? "ms-active" : ""}
              onClick={() => this.selectFilter("status", s)}
            >
              {s}{" "}
              <span>
                {s === "All"
                  ? rows.length
                  : rows.filter((v) => v.status === s).length}
              </span>
            </button>
          ))}
        </div>
        <div
          className="ms-table-scroll"
          tabIndex="0"
          aria-label="Scrollable visit register"
        >
          <table>
            <thead>
              <tr>
                {columns.map(([k, l]) => (
                  <th
                    key={k}
                    scope="col"
                    aria-sort={
                      sort === k
                        ? direction === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                  >
                    <button type="button" onClick={() => this.sortBy(k)}>
                      {l}{" "}
                      <span>
                        {sort === k ? (direction === "asc" ? "↑" : "↓") : "↕"}
                      </span>
                    </button>
                  </th>
                ))}
                <th scope="col">Report</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((v) => (
                <tr key={v.id}>
                  <td className="ms-id">{v.id}</td>
                  <td>{v.store}</td>
                  <td>{v.region}</td>
                  <td>{v.shopper}</td>
                  <td>{dateLabel(v.date)}</td>
                  <td className="ms-num">{percent(score(v))}</td>
                  <td>
                    <Status value={v.status} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="ms-text-button"
                      onClick={() => this.viewReport(v.id)}
                    >
                      {v.ratings ? "View report" : "View visit"} →
                    </button>
                  </td>
                </tr>
              ))}
              {!visible.length && (
                <tr>
                  <td colSpan="8" className="ms-empty">
                    No matching visits. Try another search or clear the filters.{" "}
                    <button
                      type="button"
                      className="ms-text-button"
                      onClick={() =>
                        this.setState({
                          query: "",
                          status: "All",
                          week: null,
                          page: 1,
                        })
                      }
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="ms-table-footer">
          <span>
            {filtered.length
              ? `${(current - 1) * PAGE_SIZE + 1}–${Math.min(current * PAGE_SIZE, filtered.length)} of ${filtered.length}`
              : "0"}{" "}
            records
          </span>
          <div>
            <button
              type="button"
              className="ms-button ms-secondary"
              disabled={current === 1}
              onClick={() => this.setState({ page: current - 1 })}
            >
              Previous
            </button>
            <span>
              {" "}
              {current} / {pages}{" "}
            </span>
            <button
              type="button"
              className="ms-button ms-secondary"
              disabled={current === pages}
              onClick={() => this.setState({ page: current + 1 })}
            >
              Next
            </button>
          </div>
        </div>
      </Panel>
    );
  }
  renderActivity() {
    const { events, tick } = this.state;
    return (
      <Panel
        id="wcm-live-activity"
        title="Live activity"
        subtitle="Simulated events · latest first (demo update age)"
      >
        <div className="ms-activity" aria-live="off" aria-relevant="additions">
          {events.map((e) => (
            <motion.div
              className="ms-event"
              key={e.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="ms-event-icon">
                <Icon
                  name={
                    e.status === "Completed" || e.status === "Paid"
                      ? "check"
                      : e.status === "Pending review"
                        ? "file"
                        : "clock"
                  }
                  size={17}
                />
              </span>
              <div>
                <b>{e.type}</b>
                <p>{e.store}</p>
                <Status value={e.status} />
              </div>
              <small>
                {tick - e.tick === 0
                  ? "Just now"
                  : `${tick - e.tick} updates ago`}
              </small>
            </motion.div>
          ))}
        </div>
      </Panel>
    );
  }
  renderReport(rows) {
    const chosen =
      rows.find((v) => v.id === this.state.selectedId) ||
      rows.find((v) => v.status === "Completed") ||
      rows[0];
    return (
      <div id="wcm-report-preview" tabIndex="-1" className="ms-report-focus">
        <Panel
          title="Evaluation report"
          subtitle="Individual visit scorecard · illustrative assessment"
          extra={chosen && <Status value={chosen.status} />}
        >
          {chosen ? (
            <div className="ms-report-content">
              <label className="ms-report-select">
                <span>Choose visit</span>
                <select
                  value={chosen.id}
                  onChange={(e) => {
                    this.reportHoldUntil = Date.now() + INTERACTION_GRACE;
                    this.setState({ selectedId: e.target.value });
                  }}
                >
                  {rows
                    .slice()
                    .reverse()
                    .map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.id} · {v.store}
                      </option>
                    ))}
                </select>
              </label>
              <div className="ms-report-top">
                <div>
                  <span className="ms-unit">
                    {chosen.id} · {dateLabel(chosen.date)}
                  </span>
                  <h4>{chosen.store}</h4>
                  <p>
                    {chosen.shopper} · {chosen.region}
                  </p>
                </div>
                <div className="ms-report-score">
                  <strong>
                    {score(chosen) == null ? (
                      "—"
                    ) : (
                      <Num v={score(chosen)} suffix="%" />
                    )}
                  </strong>
                  <small>
                    {chosen.status === "Completed"
                      ? "Approved CX score"
                      : chosen.ratings
                        ? "Provisional score"
                        : "Not evaluated"}
                  </small>
                </div>
              </div>
              {chosen.ratings ? (
                <div className="ms-report-content">
                  <div className="ms-category-grid">
                    {CATEGORIES.map((c, i) => (
                      <div key={c}>
                        <div className="ms-line">
                          <span>{c}</span>
                          <b>{percent(chosen.ratings[i])}</b>
                        </div>
                        <Progress
                          value={chosen.ratings[i]}
                          color={chosen.ratings[i] < 80 ? "#f5a623" : "#3a4274"}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="ms-callout">
                    <Icon name="spark" size={20} />
                    <div>
                      <b>
                        {chosen.status === "Completed"
                          ? "Suggested improvement"
                          : "QA review note"}
                      </b>
                      <p>
                        {chosen.ratings.some((n) => n < 80)
                          ? `Review ${CATEGORIES[chosen.ratings.indexOf(Math.min(...chosen.ratings))].toLowerCase()} observations and confirm corrective actions.`
                          : "Maintain current service standards and repeat the audit in the next cycle."}{" "}
                        Rule-based demo suggestion; human review required.
                      </p>
                    </div>
                  </div>
                  {chosen.status === "Pending review" && (
                    <div className="ms-review-actions">
                      <button
                        type="button"
                        className="ms-button ms-primary"
                        onClick={() => this.reviewVisit(chosen.id, true)}
                      >
                        Approve evaluation
                      </button>
                      <button
                        type="button"
                        className="ms-button ms-secondary"
                        onClick={() => this.reviewVisit(chosen.id, false)}
                      >
                        Request correction
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <p className="ms-empty">
                  Evaluation scores will appear after the visit is submitted.
                </p>
              )}
            </div>
          ) : (
            <p className="ms-empty">No visits in this scope.</p>
          )}
        </Panel>
      </div>
    );
  }
  renderFinance(rows) {
    const payable = rows.filter((v) => v.status === "Completed"),
      paid = payable.filter((v) => v.paid),
      unpaid = payable.filter((v) => !v.paid),
      total = (a) => a.reduce((s, v) => s + v.fee, 0);
    const months = Array.from(new Set(rows.map((v) => v.date.slice(0, 7))))
      .sort()
      .map((m) => {
        const group = payable.filter((v) => v.date.startsWith(m));
        return {
          m,
          paid: total(group.filter((v) => v.paid)),
          unpaid: total(group.filter((v) => !v.paid)),
        };
      });
    const maxFee = Math.max(1, ...months.map((m) => m.paid + m.unpaid));
    const { payoutQuery, payoutStatus, payoutPage } = this.state;
    const q = payoutQuery.trim().toLowerCase();
    const filtered = payable
      .slice()
      .reverse()
      .filter(
        (v) =>
          (payoutStatus === "All" || (payoutStatus === "Paid") === v.paid) &&
          (!q ||
            [v.id, `PAY-${v.id.slice(3)}`, v.shopper, v.store].some((x) =>
              x.toLowerCase().includes(q),
            )),
      );
    const pageCount = Math.max(1, Math.ceil(filtered.length / 6));
    const page = Math.min(payoutPage, pageCount);
    const visible = filtered.slice((page - 1) * 6, page * 6);
    return (
      <Panel
        id="wcm-finance-preview"
        title="Shopper payouts"
        subtitle="Approved visit fees · separate from platform subscription billing"
        extra={
          <button
            type="button"
            className="ms-button ms-secondary"
            onClick={() =>
              this.exportRows(filtered, "shopper-payouts-demo.csv", true)
            }
          >
            Export payouts
          </button>
        }
      >
        <div className="ms-finance-grid">
          <Metric
            label="Total approved fees"
            value={money(total(payable))}
            detail={`${payable.length} approved visits`}
            icon="wallet"
          />
          <Metric
            label="Recorded paid"
            value={money(total(paid))}
            detail={`${paid.length} payment records`}
            icon="check"
          />
          <Metric
            label="Outstanding payable"
            value={money(total(unpaid))}
            detail={`${unpaid.length} unpaid visits`}
            icon="clock"
            tone="ms-amber"
          />
        </div>
        <div className="ms-finance-chart">
          <div className="ms-panel-head">
            <div>
              <h4>Approved fees by visit month</h4>
              <p>Recorded paid and outstanding portions of approved visits</p>
            </div>
            <div className="ms-legend">
              <span>
                <i style={{ background: "#1e2347" }} />
                Paid
              </span>
              <span>
                <i style={{ background: "#f5a623" }} />
                Payable
              </span>
            </div>
          </div>
          {months.map((m) => (
            <div className="ms-fee-row" key={m.m}>
              <span>
                {new Date(`${m.m}-01T12:00:00Z`).toLocaleDateString("en-GB", {
                  month: "short",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </span>
              <div
                className="ms-fee-bar"
                title={`Paid ${money(m.paid)} · payable ${money(m.unpaid)}`}
              >
                <i
                  style={{
                    width: `${(100 * m.paid) / maxFee}%`,
                    background: "#1e2347",
                  }}
                />
                <i
                  style={{
                    width: `${(100 * m.unpaid) / maxFee}%`,
                    background: "#f5a623",
                  }}
                />
              </div>
              <b>{money(m.paid + m.unpaid)}</b>
            </div>
          ))}
        </div>
        <div className="ms-table-tools">
          <label className="ms-search">
            <span>Search payouts</span>
            <input
              type="search"
              aria-label="Search payouts"
              placeholder="Shopper, store or reference"
              value={payoutQuery}
              onChange={(e) =>
                this.setState({ payoutQuery: e.target.value, payoutPage: 1 })
              }
            />
          </label>
          <label>
            <span>Payout status</span>
            <select
              aria-label="Payout status"
              value={payoutStatus}
              onChange={(e) =>
                this.setState({ payoutStatus: e.target.value, payoutPage: 1 })
              }
            >
              {["All", "Paid", "Payable"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
        <div
          className="ms-table-scroll"
          tabIndex="0"
          aria-label="Scrollable payout records"
        >
          <table>
            <thead>
              <tr>
                {[
                  "Reference",
                  "Shopper",
                  "Store",
                  "Visit fee",
                  "Payout status",
                  "Action",
                ].map((x) => (
                  <th key={x} scope="col">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((v) => (
                <tr key={v.id}>
                  <td className="ms-id">PAY-{v.id.slice(3)}</td>
                  <td>{v.shopper}</td>
                  <td>{v.store}</td>
                  <td className="ms-num">{money(v.fee)}</td>
                  <td>
                    <Status value={v.paid ? "Paid" : "Payable"} />
                  </td>
                  <td>
                    {v.paid ? (
                      <span className="ms-unit">Recorded</span>
                    ) : (
                      <button
                        type="button"
                        className="ms-text-button"
                        onClick={() => this.recordPayout(v.id)}
                      >
                        Record demo payment
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {!visible.length && (
                <tr>
                  <td colSpan="6" className="ms-empty">
                    No matching payout records.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="ms-table-footer">
          <span>
            {filtered.length
              ? `${(page - 1) * 6 + 1}–${Math.min(page * 6, filtered.length)} of ${filtered.length}`
              : "0"}{" "}
            records
          </span>
          <div className="ms-pagination">
            <button
              type="button"
              className="ms-button ms-secondary"
              disabled={page <= 1}
              onClick={() => this.setState({ payoutPage: page - 1 })}
            >
              Previous
            </button>
            <span>
              {page} / {pageCount}
            </span>
            <button
              type="button"
              className="ms-button ms-secondary"
              disabled={page >= pageCount}
              onClick={() => this.setState({ payoutPage: page + 1 })}
            >
              Next
            </button>
          </div>
        </div>
        <p className="ms-hint">
          Export includes matching approved visits. Demo payment actions update
          only this browser session; no funds are transferred.
        </p>
      </Panel>
    );
  }
  renderField(rows) {
    const active = rows.filter(
      (v) => v.status === "In progress" || v.status === "Scheduled",
    );
    const visit = active[0] || rows[0];
    return (
      <div id="wcm-field-preview" className="ms-field-grid">
        <Panel
          title="Shopper assignment workspace"
          subtitle="Full-width field operations preview"
          extra={visit && <Status value={visit.status} />}
        >
          {visit ? (
            <div className="ms-field-content">
              <div>
                <span className="ms-unit">{visit.id}</span>
                <h4>{visit.store}</h4>
                <p>
                  {visit.shopper} · {dateLabel(visit.date)}
                </p>
              </div>
              <div className="ms-field-detail">
                <span>Visit fee</span>
                <b>{money(visit.fee)}</b>
              </div>
              <div className="ms-field-detail">
                <span>Visit steps</span>
                <b>Check-in · Survey · Evidence · Submit</b>
              </div>
            </div>
          ) : (
            <p>No assignments in this scope.</p>
          )}
        </Panel>
        <Panel
          title="Field questionnaire"
          subtitle="Interactive sample response · not submitted to the audit dataset"
        >
          <div className="ms-survey">
            <div>
              <span className="ms-unit">
                Customer service · sample question
              </span>
              <h4>How would you rate the staff greeting?</h4>
              <p>Choose a response to preview the shopper experience.</p>
            </div>
            <div className="ms-choices">
              {["Excellent", "Good", "Average", "Poor"].map((x) => (
                <button
                  type="button"
                  key={x}
                  aria-pressed={this.state.surveyAnswer === x}
                  className={
                    this.state.surveyAnswer === x ? "ms-choice-active" : ""
                  }
                  onClick={() => {
                    this.surveyHoldUntil = Date.now() + INTERACTION_GRACE;
                    this.setState({ surveyAnswer: x });
                  }}
                >
                  {x}
                </button>
              ))}
            </div>
            <div className="ms-survey-feedback">
              Selected: <b>{this.state.surveyAnswer}</b> · Preview only
            </div>
          </div>
        </Panel>
      </div>
    );
  }
  render() {
    const rows = this.scoped(),
      s = summarize(rows),
      { period, region, nav } = this.state;
    const completed = rows.filter((v) => v.status === "Completed");
    const rank = REGIONS.map((r) => ({
      region: r,
      value: mean(completed.filter((v) => v.region === r).map(score)),
      count: completed.filter((v) => v.region === r).length,
    }))
      .filter((r) => r.count)
      .sort((a, b) => b.value - a.value);
    const shoppers = SHOPPERS.map((name) => ({
      name,
      total: rows.filter((v) => v.shopper === name).length,
      done: completed.filter((v) => v.shopper === name).length,
    }))
      .filter((v) => v.total)
      .sort((a, b) => b.done - a.done);
    return (
      <section
        className="ms-dashboard"
        id="wcm-dashboard"
        aria-label="Interactive Mystery Shopping dashboard"
      >
        <div className="ms-dashboard-header">
          <div>
            <h2>Operations intelligence</h2>
            <p>
              Agency workspace · Illustrative data, not actual wellcreator
              client data
            </p>
          </div>
        </div>
        <nav className="ms-nav" aria-label="Dashboard navigation">
          {[
            ["Overview", "wcm-dashboard"],
            ["Campaigns", "wcm-campaign-preview"],
            ["Visits", "wcm-visit-register"],
            ["QA reviews", "wcm-qa-preview"],
            ["Reports", "wcm-report-preview"],
            ["Finance", "wcm-finance-preview"],
            ["Fieldwork", "wcm-field-preview"],
          ].map(([label, id]) => (
            <a
              key={label}
              className={nav === label ? "ms-nav-active" : ""}
              href={"#" + id}
              onClick={() => {
                this.setState({
                  nav: label,
                  ...(label === "QA reviews"
                    ? { status: "Pending review", page: 1 }
                    : {}),
                });
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="ms-dashboard-body">
          <div className="ms-toolbar">
            <div className="ms-controls">
              <label>
                <span>Reporting period</span>
                <select
                  aria-label="Reporting period"
                  value={period}
                  onChange={(e) =>
                    this.selectFilter("period", Number(e.target.value))
                  }
                >
                  {[12, 8, 4].map((n) => (
                    <option key={n} value={n}>
                      Last {n} demo weeks
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Location</span>
                <select
                  aria-label="Location"
                  value={region}
                  onChange={(e) => this.selectFilter("region", e.target.value)}
                >
                  {["All regions", ...REGIONS].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
          <p className="ms-scope">
            Demo period ending {dateLabel(DEMO_END)} · {rows.length} visits in
            scope · rolling demo window (up to 272 records) · simulated events
            affect the full dataset.
          </p>
          <div className="ms-kpi-grid">
            <Metric
              label="Total store visits"
              value={s.total}
              detail="Scheduled visit records"
              icon="store"
            />
            <Metric
              label="Completed inspections"
              value={s.completed}
              detail={`${percent(s.completion)} completion rate`}
              icon="check"
            />
            <Metric
              label="Pending evaluations"
              value={s.pending}
              detail="Awaiting QA approval"
              icon="file"
              tone="ms-amber"
            />
            <Metric
              label="Average experience"
              value={percent(s.score)}
              detail="Approved evaluations only"
              icon="chart"
            />
            <Metric
              label="Store compliance"
              value={percent(s.compliance)}
              detail="Approved compliance scores"
              icon="shield"
            />
            <Metric
              label="Active shoppers"
              value={s.active}
              detail="Distinct shoppers in progress"
              icon="people"
            />
          </div>
          <div className="ms-chart-layout">
            {this.renderTrend(rows)}
            {this.renderStatus(rows)}
          </div>
          <div className="ms-three">
            <Panel
              title="Regional performance"
              subtitle="Average approved experience score"
            >
              {rank.length ? (
                rank.map((r, i) => (
                  <div className="ms-ranking" key={r.region}>
                    <div className="ms-line">
                      <span>
                        {i + 1}. {r.region} <small>({r.count})</small>
                      </span>
                      <b>{percent(r.value)}</b>
                    </div>
                    <Progress value={r.value} color="#3a4274" />
                  </div>
                ))
              ) : (
                <p>No approved evaluations.</p>
              )}
            </Panel>
            <Panel
              title="Evaluation categories"
              subtitle="Approved average by category"
            >
              {CATEGORIES.map((c, i) => {
                const v = mean(completed.map((x) => x.ratings[i]));
                return (
                  <div className="ms-ranking" key={c}>
                    <div className="ms-line">
                      <span>{c}</span>
                      <b>{percent(v)}</b>
                    </div>
                    <Progress
                      value={v}
                      color={i === 3 ? "#c4244f" : "#3a4274"}
                    />
                  </div>
                );
              })}
            </Panel>
            <Panel
              title="Shopper performance"
              subtitle="Completed / assigned visits"
            >
              {shoppers.map((v) => (
                <div className="ms-ranking" key={v.name}>
                  <div className="ms-line">
                    <span>{v.name}</span>
                    <b>
                      {v.done}/{v.total}
                    </b>
                  </div>
                  <Progress value={(100 * v.done) / v.total} color="#3a4274" />
                </div>
              ))}
            </Panel>
          </div>
          <Panel
            id="wcm-campaign-preview"
            title="Campaign portfolio"
            subtitle="Sample brand groups · select a campaign to filter the visit register"
          >
            <div className="ms-campaign-grid">
              {STORES.map((brand) => {
                const list = rows.filter((v) =>
                  v.store.startsWith(brand + " ·"),
                );
                const metric = summarize(list);
                return (
                  <button
                    type="button"
                    key={brand}
                    className="ms-campaign"
                    aria-pressed={this.state.query === brand}
                    onClick={() => {
                      this.setState(
                        {
                          query: this.state.query === brand ? "" : brand,
                          status: "All",
                          week: null,
                          page: 1,
                          nav: "Visits",
                        },
                        () =>
                          document
                            .getElementById("wcm-visit-register")
                            ?.scrollIntoView({ block: "nearest" }),
                      );
                    }}
                  >
                    <span className="ms-line">
                      <b>{brand}</b>
                      <small>
                        {metric.completed}/{metric.total}
                      </small>
                    </span>
                    <Progress value={metric.completion} color="#3a4274" />
                    <span className="ms-line">
                      <small>Completion</small>
                      <b>{percent(metric.completion)}</b>
                    </span>
                  </button>
                );
              })}
            </div>
          </Panel>
          {this.renderTable(rows)}
          <div className="ms-detail-layout">
            {this.renderActivity()}
            <Panel
              id="wcm-qa-preview"
              title="QA review queue"
              subtitle={`${s.pending} evaluations awaiting human review`}
            >
              <div className="ms-queue">
                {rows
                  .filter((v) => v.status === "Pending review")
                  .slice(0, 5)
                  .map((v) => (
                    <div className="ms-queue-item" key={v.id}>
                      <div>
                        <b>{v.store}</b>
                        <p>
                          {v.id} · {v.shopper}
                        </p>
                      </div>
                      <span className="ms-num">{percent(score(v))}</span>
                      <button
                        type="button"
                        className="ms-text-button"
                        onClick={() => this.viewReport(v.id)}
                      >
                        Inspect →
                      </button>
                    </div>
                  ))}
                {!s.pending && (
                  <p className="ms-empty">
                    All evaluations reviewed in this scope.
                  </p>
                )}
              </div>
              <p className="ms-hint">
                Open an evaluation to approve it or request a correction. Scores
                are provisional until approved.
              </p>
            </Panel>
          </div>
          {this.renderReport(rows)}
          {this.renderFinance(rows)}
          {this.renderField(rows)}
        </div>
        <div className="ms-dashboard-footer">
          Product demonstration · No live customer data, payments, or backend
          connection.
        </div>
      </section>
    );
  }
}

/* ---------- Sticky Subnav ---------- */
const SECS = [
  ["Live dashboard", "dashboard"],
  ["Solutions", "solutions"],
  ["Analytics", "insights"],
  ["Process", "workflow"],
  ["Report preview", "industries"],
  ["Platform", "platform"],
  ["Mobile app", "mobile"],
  ["Security", "security"],
  ["FAQ", "faq"],
];

function SubNav({ demoHref }) {
  const [active, setActive] = useState("dashboard");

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
  const demo = React.useContext(DemoContext);
  const rows = useDemoRows();
  const stats = summarize(rows);
  const n = stats.total - stats.completed;
  const stageTotals = [
    stats.total,
    rows.filter((v) => v.status !== "Scheduled").length,
    stats.completed + stats.pending,
    stats.completed,
  ];
  const assignedShoppers = stats.active;
  const [step, setStep] = useState(2);
  const [sw, setSw] = useState(0);

  const { poke } = useLive(ref, 2200, () => {
    setStep((x) => (x % 4) + 1);
    setSw((x) => (x + 1) % SWATCHES.length);
  });

  return (
    <article className="wcm-offer-panel" ref={ref} onClickCapture={poke}>
      <div className="wcm-offer-head">
        <div className="wcm-icon-tile">
          <Icon name={o.ic} size={18} />
        </div>
      </div>
      <h3>{o.title}</h3>
      <p>{o.desc}</p>

      <div className="wcm-offer-widget">
        {i === 0 && (
          <>
            <div className="wcm-avatars">
              <div>
                {SHOPPERS.map((_, a) => (
                  <motion.i
                    key={a}
                    animate={{
                      scale: a < assignedShoppers ? 1 : 0.7,
                      opacity: a < assignedShoppers ? 1 : 0.3,
                    }}
                  />
                ))}
              </div>
              <b>
                <Num v={n} />
              </b>
            </div>
            <small>Open sample visit assignments · shared dataset</small>
            <DemoProgress
              label="Approved visits"
              value={stats.completion}
              detail={`${stats.active} active field shoppers`}
            />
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
                  <b className="wcm-live-milestone">
                    <Num v={stageTotals[a]} />
                  </b>
                </span>
              ))}
            </div>
            <small>Milestone tracking across delivery partner · demo</small>
            <DemoProgress
              label="Delivery completion"
              value={stats.completion}
            />
          </>
        )}
        {i === 2 && (
          <>
            <div className="wcm-portal-preview" style={{ "--c": SWATCHES[sw] }}>
              <b>Your agency portal</b>
              <span>Brand theme</span>
              <span className="wcm-live-portal-data">
                <Num v={stats.completed} /> published sample reports ·{" "}
                {percent(stats.score)} CX
              </span>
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
function StoreAnalytics({ rows }) {
  const ref = useRef(null);
  const [sel, setSel] = useState(0);
  const actionId = useRef(4);
  const complete = rows.filter((v) => v.status === "Completed");
  const regional = REGIONS.map((name) => {
    const items = complete.filter((v) => v.region === name);
    return {
      name,
      cx: Math.round(mean(items.map(score)) || 0),
      comp: Math.round(mean(items.map((v) => v.ratings[3])) || 0),
      count: items.length,
    };
  });
  const [acts, setActs] = useState(() => [
    ["Improve greeting consistency", false, "seed-1", complete[0]?.id],
    [
      "Review shelf availability on hero SKUs",
      false,
      "seed-2",
      complete[1]?.id,
    ],
    ["Update branch promotional signage", true, "seed-3", complete[2]?.id],
  ]);
  const issued = useRef(new Set());
  const makeAction = (visit, key) => {
    const lowest = visit.ratings.indexOf(Math.min(...visit.ratings));
    return [
      `${visit.region}: Review ${CATEGORIES[lowest].toLowerCase()} · ${visit.id}`,
      false,
      key,
      visit.id,
    ];
  };
  const { poke } = useLive(ref, 4200, () => {
    setSel((s) => {
      const available = regional
        .map((r, i) => (r.count ? i : -1))
        .filter((i) => i >= 0);
      return available.length
        ? available[(available.indexOf(s) + 1) % available.length]
        : s;
    });
  });
  const { poke: protectActions } = useLive(ref, 8500, () => {
    const flagged = complete.find(
      (v) =>
        score(v) < 85 &&
        !issued.current.has(v.id) &&
        !acts.some((a) => a[3] === v.id),
    );
    if (flagged) {
      issued.current.add(flagged.id);
      // Keep the issued-ID set bounded along with the rolling visit ledger.
      const visibleIds = new Set(rows.map((v) => v.id));
      for (const id of issued.current)
        if (!visibleIds.has(id)) issued.current.delete(id);
      const action = makeAction(flagged, `action-${actionId.current++}`);
      setActs((prev) => [...prev.slice(-5), action]);
    } else if (acts.some((a) => !a[1])) {
      setActs((prev) => {
        const index = prev.findIndex((a) => !a[1]);
        return prev.map((a, i) => (i === index ? [a[0], true, a[2], a[3]] : a));
      });
    }
  });
  const closed = acts.filter((a) => a[1]).length;
  const addAction = () => {
    const candidates = complete
      .filter((v) => v.region === regional[sel].name)
      .sort((a, b) => score(a) - score(b));
    const visit = candidates.find(
      (v) => !acts.some((a) => a[3] === v.id && !a[1]),
    );
    if (!visit) return;
    const action = makeAction(visit, `action-${actionId.current++}`);
    setActs((prev) => [...prev.slice(-5), action]);
  };
  const activeRegion = regional[sel];
  const categories = CATEGORIES.map((label, i) => [
    label,
    mean(
      complete
        .filter((v) => v.region === activeRegion.name)
        .map((v) => v.ratings[i]),
    ),
    i === 3 ? "#c4244f" : "#3a4274",
  ]);
  const rankings = [...new Set(complete.map((v) => v.store))]
    .map((store) => {
      const visits = complete.filter((v) => v.store === store);
      const value = mean(visits.map(score));
      return { store, region: visits[0].region, value, count: visits.length };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  return (
    <div
      className="wcm-analytics-grid"
      ref={ref}
      onClickCapture={(e) => {
        poke(e);
        protectActions(e);
      }}
    >
      {/* Regional CX & Compliance Comparison */}
      <div className="wcm-panel">
        <div className="wcm-panel-head">
          <div>
            <h3>Regional CX &amp; compliance comparison</h3>
            <p>
              Linked to the dashboard period and location filters. Select a
              region.
            </p>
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
          {regional.map((r, idx) => (
            <button
              key={r.name}
              type="button"
              className={`wcm-region-col ${sel === idx ? "is-on" : ""}`}
              onClick={() => setSel(idx)}
              aria-pressed={sel === idx}
            >
              <span className="wcm-col-vals">{r.count ? `${r.cx}%` : "—"}</span>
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
            <b>{activeRegion.name} Region</b> · CX{" "}
            {activeRegion.count ? `${activeRegion.cx}%` : "—"} · Compliance{" "}
            {activeRegion.count ? `${activeRegion.comp}%` : "—"} ·{" "}
            {activeRegion.count} approved evaluations
          </span>
        </div>
      </div>

      {/* Service Quality Breakdown */}
      <div className="wcm-panel">
        <div className="wcm-panel-head">
          <div>
            <h3>Service quality breakdown</h3>
            <p>Approved scores · {activeRegion.name}</p>
          </div>
          <span className="wcm-sample-badge">
            {CATEGORIES.length} categories
          </span>
        </div>

        <div className="wcm-rank-list">
          {categories.map(([lbl, val, col]) => (
            <div className="wcm-rank-row" key={lbl}>
              <div className="wcm-rank-meta">
                <span>{lbl}</span>
                <b>{percent(val)}</b>
              </div>
              <div className="wcm-rank-bar">
                <motion.i
                  initial={{ width: 0 }}
                  animate={{ width: `${val || 0}%` }}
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
          {rankings.map(({ store, region, value, count }) => (
            <div className="wcm-store-row" key={store}>
              <b>{store}</b>
              <span>{region}</span>
              <span>{count} visits</span>
              <em
                className={`is-${value >= 85 ? "good" : value >= 75 ? "watch" : "alert"}`}
              >
                {percent(value)}
              </em>
            </div>
          ))}
          {!rankings.length && (
            <p>No approved evaluations in the selected scope.</p>
          )}
        </div>
      </div>

      {/* Corrective Actions Register */}
      <div className="wcm-panel">
        <div className="wcm-panel-head">
          <div>
            <h3>Corrective actions register</h3>
            <p>
              Demo corrective actions · <Num v={closed} /> of {acts.length}{" "}
              closed
            </p>
          </div>
          <button
            type="button"
            className="wcm-mini-ghost"
            onClick={addAction}
            disabled={
              !complete.some(
                (v) =>
                  v.region === activeRegion.name &&
                  !acts.some((a) => a[3] === v.id && !a[1]),
              )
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
            {acts.map(([title, isClosed, key, visitId], idx) => (
              <motion.button
                key={key}
                type="button"
                title={visitId ? `Sample visit ${visitId}` : "Sample action"}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="wcm-action-item"
                onClick={() =>
                  setActs((prev) =>
                    prev.map((a, k) =>
                      k === idx ? [a[0], !a[1], a[2], a[3]] : a,
                    ),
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
  const rows = useDemoRows();
  const stats = summarize(rows);
  const demo = React.useContext(DemoContext);
  const stageCounts = [
    stats.total,
    rows.filter((v) => v.status === "Scheduled").length,
    rows.filter((v) => v.status === "In progress").length,
    stats.pending,
    stats.completed,
    rows.filter((v) => v.status === "Completed" && score(v) < 85).length,
  ];
  const stageLabels = [
    "Campaign visit records",
    "Scheduled assignments",
    "Inspections in progress",
    "Pending QA",
    "Approved evaluations",
    "Approved visits below 85% CX",
  ];
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const { poke } = useLive(ref, 2600, () =>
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
          <div className="wcm-live-workload">
            <div className="wcm-live-line">
              <span>{stageLabels[step]}</span>
              <strong>
                <Num v={stageCounts[step]} />
              </strong>
            </div>
            <small>
              {demo?.latest
                ? `${demo.latest.visitId} · ${demo.latest.type}`
                : "Demo workflow · waiting for first event"}
            </small>
          </div>
          <div className="wcm-mini-progress">
            <motion.i
              key={step}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: reduce ? 0 : 2.5 }}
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

  const [phase, setPhase] = useState(0);
  const { poke } = useLive(ref, 2600, () => {
    if (phase < 2) {
      setPhase((p) => p + 1);
      return;
    }
    if (phase === 2) {
      // Preserve failed criteria as observations; processing does not turn failures into passes.
      setPhase(3);
      return;
    }
    setIndIdx((i) => (i + 1) % INDUSTRY_REPORTS.length);
    setPhase(0);
  });
  const reportPhases = [
    "Collecting evidence",
    "Checking rubric",
    "Calculating composite",
    "Ready for human QA",
  ];
  const report = INDUSTRY_REPORTS[indIdx];
  const currentChecks = checksMap[indIdx];
  const passedCount = currentChecks.filter((c) => c[1]).length;
  const overallScore = Math.round(
    (report.cats.reduce((sum, c) => sum + c[1], 0) / report.cats.length +
      (passedCount / currentChecks.length) * 100) /
      2,
  );

  const toggleCriterion = (cIdx) => {
    setPhase(1);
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
              onClick={() => {
                setIndIdx(idx);
                setPhase(0);
              }}
            >
              <span>
                <Icon name="store" size={16} />
                {ind.label}
              </span>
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
              <b>Sample GPS + receipt</b>
            </div>
            <div>
              <small>QA Status</small>
              <b>{reportPhases[phase]}</b>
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

          <DemoProgress
            label={reportPhases[phase]}
            value={(phase + 1) * 25}
            detail="Independent industry rubric demonstration · no actual evidence or QA service"
          />
          <div className="wcm-report-cats">
            {report.cats.map(([cat, score]) => (
              <div key={cat}>
                <small>{cat}</small>
                <b>
                  <Num v={score} suffix="%" />
                </b>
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
  const demo = React.useContext(DemoContext);
  const qa = (demo?.visits || [])
    .filter((v) => v.status === "Pending review")
    .slice(0, 3)
    .map((v) => v.id);
  const [rev, setRev] = useState(false);
  const [reviewedSummary, setReviewedSummary] = useState(null);
  const [qaMessage, setQaMessage] = useState("");

  const stats = demo ? summarize(demo.visits) : null;
  const summary = stats
    ? `Rule-based demo insight (no AI service): ${stats.completed} of ${stats.total} visits approved; experience ${percent(stats.score)} and compliance ${percent(stats.compliance)}. ${stats.pending} evaluations await QA. Human review required.`
    : AI_SUMMARY;

  const { poke } = useLive(ref, 2200, () => {
    if (["survey", "gps", "ai"].includes(type)) setT((x) => (x + 1) % 180);
    if (type === "bars") setT((x) => (x + 1) % REGIONS.length);
  });

  if (type === "survey") {
    return (
      <div className="wcm-sim" ref={ref} onClickCapture={poke}>
        {[0, 1, 2]
          .map((k) => QS[(t + k) % QS.length])
          .map((q) => (
            <div key={q} className="wcm-chip-row">
              <span>{q}</span>
              <small>
                {QS.indexOf(q) + 1 <= t % (QS.length + 1)
                  ? "Validated"
                  : "Weighted · pending"}
              </small>
            </div>
          ))}
        <span className="wcm-mini-ghost">
          Question preview updates automatically
        </span>
        <DemoProgress
          label="Rubric validation"
          value={(100 * (t % (QS.length + 1))) / QS.length}
          detail={`${t % (QS.length + 1)} of ${QS.length} weighted questions checked`}
        />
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
          Sample GPS check-in ·{" "}
          <Num v={[120, 86, 54, 31, 18, 6, 6, 6, 6][t % 9]} /> m from store
        </small>
        <span className="wcm-mini-ghost">
          Demo signal refreshes automatically
        </span>
        <DemoProgress
          label={
            t % 9 >= 5
              ? "Sample check-in verified"
              : "Approaching sample location"
          }
          value={Math.min(100, (((t % 9) + 1) * 100) / 6)}
          detail="Simulated route · no device location access"
        />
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
                aria-label={`Approve ${q}`}
                onClick={() => {
                  demo?.reviewVisit(q, true);
                  setQaMessage(`${q} approved in demo queue`);
                }}
              >
                <Check size={12} />
              </button>
              <button
                type="button"
                aria-label={`Request correction for ${q}`}
                onClick={() => {
                  demo?.reviewVisit(q, false);
                  setQaMessage(`${q} returned for correction in demo queue`);
                }}
              >
                <X size={12} />
              </button>
            </span>
          </div>
        ))}
        <small role="status">
          {qaMessage || "Select a sample review action"}
        </small>
        {!qa.length && (
          <span className="wcm-mini-ghost">
            Queue clear · watching for new demo evaluations
          </span>
        )}
      </div>
    );
  }

  if (type === "bars") {
    const regionScores = REGIONS.map((region) =>
      Math.round(
        mean(
          (demo?.visits || [])
            .filter((v) => v.region === region && v.status === "Completed")
            .map(score),
        ) || 0,
      ),
    );
    return (
      <div className="wcm-sim" ref={ref} onClickCapture={poke}>
        <div className="wcm-minibars">
          {regionScores.map((value, idx) => (
            <motion.button
              type="button"
              key={idx}
              aria-label={`${REGIONS[idx]}: ${value}%`}
              title={`${REGIONS[idx]}: ${value}%`}
              aria-pressed={t === idx}
              onClick={() => setT(idx)}
              animate={{ height: `${value}%` }}
            />
          ))}
        </div>
        <small>
          {REGIONS[t % REGIONS.length]} · {regionScores[t % REGIONS.length]}%
          approved CX · select a region
        </small>
      </div>
    );
  }

  if (type === "ledger") {
    const recent = (demo?.events || []).map((e) => e.visitId);
    const rows = (demo?.visits || [])
      .filter((v) => v.status === "Completed")
      .slice()
      .sort((a, b) => {
        const ia = recent.indexOf(a.id),
          ib = recent.indexOf(b.id);
        return (
          (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || b.id.localeCompare(a.id)
        );
      })
      .slice(0, 3);
    return (
      <div className="wcm-sim" ref={ref} onClickCapture={poke}>
        {rows.map((r) => (
          <div key={r.id} className="wcm-chip-row">
            <span>
              {r.id} · {r.paid ? "Paid" : "Payable"}
            </span>
            <b>{money(r.fee)}</b>
          </div>
        ))}
        <small>Sample payable ledger · separate from SaaS billing</small>
      </div>
    );
  }

  return (
    <div className="wcm-sim" ref={ref} onClickCapture={poke}>
      <p className="wcm-typing">
        {summary}
        <i />
      </p>
      <DemoProgress
        label={
          [
            "Aggregate records",
            "Calculate score",
            "Generate rule-based summary",
            "Ready for review",
          ][t % 4]
        }
        value={((t % 4) + 1) * 25}
        detail="Local rule engine · no AI API"
      />
      <button
        type="button"
        className="wcm-mini-ghost"
        onClick={() => {
          setRev(true);
          setReviewedSummary(summary);
        }}
      >
        {rev && reviewedSummary === summary
          ? "✓ Reviewed in demo"
          : "Mark as human reviewed"}
      </button>
    </div>
  );
}

function PlatformEcosystem() {
  const ref = useRef(null);
  const [fIdx, setFIdx] = useState(0);
  const [rIdx, setRIdx] = useState(0);
  const demo = React.useContext(DemoContext);
  const { poke } = useLive(ref, 12000, () => {
    setFIdx((x) => (x + 1) % FEATURES.length);
    setRIdx((x) => (x + 1) % ROLES.length);
  });
  const roleStats = summarize(useDemoRows());
  const roleMetrics = [
    `${roleStats.total} demo visits · ${percent(roleStats.completion)} completed`,
    `${percent(roleStats.score)} approved CX score · ${roleStats.completed} reports`,
    `${roleStats.active} active demo shoppers`,
    `${roleStats.pending} evaluations awaiting QA`,
    `${demo?.tick || 0} demo updates · policy preview`,
  ];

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
            <div className="wcm-demo-tools">
              <h3>{FEATURES[fIdx][1]}</h3>
            </div>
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
            <small className="wcm-live-role-metric">{roleMetrics[rIdx]}</small>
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
  ["Visit fee", "£24.00 (sample)"],
  ["Reimbursement", "Up to £8.00 purchase"],
  ["Brief", `v2 · ${FO_ANSWERED.length + 1} weighted questions`],
];

function ShopperDashboard({ title, subtitle, off0 = false, onScreen }) {
  const ref = useRef(null);
  const rows = useDemoRows();
  const [assignment, setAssignment] = useState(
    () => rows.find((v) => v.status === "In progress") || rows[0],
  );
  const assignmentLabel = assignment?.store || "Sample store";
  const rehearsalId = assignment
    ? `DEMO-${off0 ? "OFF" : "ON"}-${assignment.id.slice(3)}`
    : "DEMO-FIELD";
  const [st, setSt] = useState({
    s: "home",
    a: null,
    p: 0,
    off: off0,
    q: 0,
    sync: 0,
    gps: 0,
  });
  const [clock, setClock] = useState(() =>
    new Date().toTimeString().slice(0, 5),
  );
  const rowsRef = useRef(rows);
  useEffect(() => {
    rowsRef.current = rows;
  }, [rows]);

  const idx = FO_STEPS.findIndex(([k]) => k === st.s);

  useEffect(() => {
    if (onScreen) onScreen(STEP_MAP[st.s]);
  }, [st.s, onScreen]);

  // Progress timers stay stable throughout a stage, and do not block on pointer hover.
  useLive(
    ref,
    420,
    () => {
      setSt((x) =>
        x.s === "checkin" && x.gps < 100
          ? { ...x, gps: Math.min(100, x.gps + 20) }
          : x,
      );
    },
    { protectInteraction: false },
  );
  useLive(
    ref,
    420,
    () => {
      setSt((x) =>
        x.off || !x.q
          ? x
          : x.sync >= 100
            ? { ...x, q: 0, sync: 0 }
            : { ...x, sync: Math.min(100, x.sync + 20) },
      );
    },
    { protectInteraction: false },
  );
  useEffect(() => {
    if (st.s !== "home") return;
    const open = rowsRef.current.filter(
      (v) => v.status === "Scheduled" || v.status === "In progress",
    );
    if (open.length)
      setAssignment(open[((st.cycle || 0) + (off0 ? 1 : 0)) % open.length]);
    // Freeze assignment identity for the duration of the isolated fieldwork scenario.
  }, [st.cycle, off0, st.s]);

  const { poke, hold } = useLive(ref, 3000, () => {
    setClock(new Date().toTimeString().slice(0, 5));
    setSt((x) => {
      switch (x.s) {
        case "home":
          return { ...x, s: "checkin", gps: 0 };
        case "checkin":
          return x.gps < 100 ? x : { ...x, s: "survey", a: null };
        case "survey":
          return x.a === null
            ? { ...x, a: (x.cycle || 0) % 3 }
            : { ...x, s: "evidence", p: 0 };
        case "evidence":
          return x.p < 4 ? { ...x, p: x.p + 1 } : { ...x, s: "submit" };
        case "submit":
          return { ...x, s: "done", q: x.off ? 1 : 0, sync: 0 };
        default:
          if (x.q) return x.off ? { ...x, off: false } : x;
          return {
            ...x,
            s: "home",
            a: null,
            p: 0,
            gps: 0,
            sync: 0,
            off: off0,
            cycle: (x.cycle || 0) + 1,
          };
      }
    });
  });

  useEffect(() => {
    if (!off0) return undefined;
    const onOfflineEvent = () => {
      hold();
      setSt((x) =>
        x.q
          ? x
          : {
              ...x,
              off: true,
              s: "submit",
              gps: 100,
              a: 1,
              p: 4,
              q: 0,
              sync: 0,
            },
      );
    };
    window.addEventListener("wcm-offline", onOfflineEvent);
    return () => window.removeEventListener("wcm-offline", onOfflineEvent);
  }, [off0, hold]);

  const go = (s) =>
    setSt((x) =>
      x.q
        ? x
        : s === "home"
          ? { ...x, s, a: null, p: 0, gps: 0, q: 0, sync: 0 }
          : { ...x, s, gps: s === "checkin" ? 0 : x.gps },
    );

  const answeredScore = FO_ANSWERED.reduce(
    (sum, [, c]) => sum + CHOICE_SCORE[c],
    0,
  );
  const runningScore = Math.round(
    (answeredScore + (st.a === null ? 0 : CHOICE_SCORE[st.a])) /
      (FO_ANSWERED.length + (st.a === null ? 0 : 1)),
  );
  const answeredCount = FO_ANSWERED.length;
  const surveyTotal = FO_ANSWERED.length + 1;
  const surveyDone = idx < 2 ? 0 : answeredCount + (st.a === null ? 0 : 1);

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
            <h4>{assignmentLabel}</h4>
            <p>Customer experience audit · sample weighted rubric</p>
          </div>
          <button
            type="button"
            className="wcm-fo-btn"
            onClick={() => go("checkin")}
          >
            Check in <Icon name="arrow" size={15} />
          </button>
        </div>
        <div className="wcm-fo-stats">
          <div>
            <small>Distance</small>
            <b>
              <Num
                v={1.1 + (Number(assignment?.id.slice(3) || 0) % 6) * 0.1}
                dec={1}
                suffix=" km"
              />
            </b>
          </div>
          <div>
            <small>Est. duration</small>
            <b>{20 + (Number(assignment?.id.slice(3) || 0) % 4) * 5} min</b>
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
                <>
                  Acquiring sample location ·{" "}
                  <Num v={Math.max(8, 120 - st.gps)} /> m
                </>
              ) : (
                <>
                  Location verified ·{" "}
                  <Num v={8 + (Number(assignment?.id.slice(3) || 0) % 12)} /> m
                  from store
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
            <small>
              Question {answeredCount + 1} of {surveyTotal} · weighted scoring
            </small>
          </div>
          <span className="wcm-fo-chip">Running score {runningScore}%</span>
        </div>
        <div className="wcm-mini-progress">
          <motion.i
            animate={{
              width: `${((answeredCount + (st.a === null ? 0 : 1)) / surveyTotal) * 100}%`,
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
              {st.p} of 4 required photos · simulated timestamp and GPS markers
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
            disabled={st.p < 4}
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
            <small>
              {assignmentLabel} · {st.off ? "offline draft" : "online"}
            </small>
          </div>
          <span className={`wcm-fo-chip ${st.off ? "is-amber" : "is-green"}`}>
            {st.off ? "Will queue" : "Will send"}
          </span>
        </div>
        <div className="wcm-fo-stats">
          <div>
            <small>Survey</small>
            <b>
              {surveyDone} / {surveyTotal} answered
            </b>
          </div>
          <div>
            <small>Composite</small>
            <b>{runningScore}%</b>
          </div>
          <div>
            <small>Photos</small>
            <b>{st.p} attached</b>
          </div>
          <div>
            <small>Check-in</small>
            <b>{st.gps >= 100 ? "Verified" : "Pending"}</b>
          </div>
        </div>
        <div className="wcm-fo-actions">
          <button
            type="button"
            className="wcm-fo-btn"
            disabled={st.gps < 100 || st.a === null || st.p < 4}
            onClick={() =>
              setSt((x) => ({ ...x, s: "done", q: x.off ? 1 : 0, sync: 0 }))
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
                ? "Simulates synchronization when online"
                : "Simulated submission to the QA review queue"}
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
              ? "Sample answers and photo markers remain in this browser session. The demo reconnects and simulates sending them automatically."
              : "Sample earnings are pending QA approval. Corrections, if any, appear here."}
          </p>
          {st.q && !st.off && (
            <div className="wcm-mini-progress">
              <motion.i animate={{ width: `${st.sync}%` }} />
            </div>
          )}
          <span className="wcm-mini-ghost">
            {st.q
              ? "Automatic demo reconnection and sync"
              : "Next sample assignment loads automatically"}
          </span>
        </div>
      </>
    );
  }

  return (
    <div className="wcm-fo" ref={ref} onClickCapture={poke}>
      {/* Header */}
      <div className="wcm-fo-top">
        <div className="wcm-fo-title">
          <div>
            <b>{title}</b>
            <small>{subtitle}</small>
          </div>
        </div>
        <div className="wcm-fo-controls">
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
            <button
              type="button"
              disabled={
                Boolean(st.q) ||
                i > idx + 1 ||
                (key === "survey" && st.gps < 100) ||
                (key === "evidence" && st.a === null) ||
                (key === "submit" && st.p < 4) ||
                (key === "done" && st.s !== "done")
              }
              onClick={() => go(key)}
            >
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
            <span className="wcm-fo-chip">{rehearsalId}</span>
          </div>
          <dl className="wcm-fo-details">
            {FO_DETAILS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>
                  {k === "Visit fee" && assignment
                    ? `${money(assignment.fee)} (sample)`
                    : k === "Campaign" && assignment
                      ? `${assignment.store.split(" · ")[0]} · CX wave`
                      : k === "Visit window" && assignment
                        ? `${dateLabel(assignment.date)} · 10:00–18:00`
                        : v}
                </dd>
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
                  width: st.q && !st.off ? `${st.sync}%` : st.q ? "10%" : "0%",
                }}
              />
            </div>
          </div>
          <div className="wcm-fo-side-block">
            <small>Survey completion</small>
            <b>
              {surveyDone} / {surveyTotal}
            </b>
            <div className="wcm-mini-progress">
              <motion.i
                animate={{ width: `${(surveyDone / surveyTotal) * 100}%` }}
              />
            </div>
          </div>
          <dl className="wcm-fo-details is-compact">
            <div>
              <dt>Visit fee</dt>
              <dd>{assignment ? money(assignment.fee) : "£24.00"}</dd>
            </div>
            <div>
              <dt>Expenses</dt>
              <dd>
                {st.p >= 4
                  ? money(450 + (Number(assignment?.id.slice(3) || 0) % 7) * 50)
                  : "Not recorded"}
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                {st.q
                  ? "Queued locally"
                  : st.s === "done"
                    ? "Pending QA (demo)"
                    : "Not submitted"}
              </dd>
            </div>
          </dl>
          <small className="wcm-fo-note">
            Illustrative sample figures · fieldwork rehearsal, not a ledger
            transaction
          </small>
        </aside>
      </div>
    </div>
  );
}

/* ---------- Security Matrix & Governance ---------- */
function SecurityPanel() {
  const ref = useRef(null);
  const [role, setRole] = useState("Agency");
  const [log, setLog] = useState([]);
  const keys = Object.keys(ROLE_P);
  const demo = React.useContext(DemoContext);

  const { poke } = useLive(ref, 2800, () => {
    setRole((r) => keys[(keys.indexOf(r) + 1) % keys.length]);
    setLog((prev) =>
      [
        [
          new Date().toTimeString().slice(0, 5),
          `Demo policy preview: ${keys[(keys.indexOf(role) + 1) % keys.length]} · ${demo?.latest?.visitId || "sample visit"} · ${ROLE_P[keys[(keys.indexOf(role) + 1) % keys.length]].filter(Boolean).length}/${PERM.length} permissions allowed`,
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
          <Icon name="lock" size={11} /> Sample policy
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

      <DemoProgress
        label="Role permissions allowed"
        value={(100 * ROLE_P[role].filter(Boolean).length) / PERM.length}
        detail="Illustrative policy matrix · no actual authentication"
      />
      <ul className="wcm-log">
        {(log.length
          ? log
          : [["Demo", "Policy preview waiting for first update"]]
        ).map(([time, msg], idx) => (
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

  const validate = (field, value) =>
    field === "name"
      ? !value.trim()
        ? "Please enter your name"
        : ""
      : field === "email"
        ? !/^\S+@\S+\.\S+$/.test(value.trim())
          ? "Please enter a valid work email"
          : ""
        : "";
  const change = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErr((prev) => ({ ...prev, [field]: validate(field, value) }));
  };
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
          Your email client should open with your pre-filled demo request. No
          request has been submitted automatically.
        </span>
        <button
          type="button"
          className="wcm-mini-ghost"
          onClick={() => setOk(false)}
        >
          Edit request
        </button>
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
          onChange={(e) => change("name", e.target.value)}
          autoComplete="name"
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
          onChange={(e) => change("email", e.target.value)}
          autoComplete="email"
          aria-invalid={!!err.email}
        />
        {err.email && <em>{err.email}</em>}
      </label>

      <label>
        Monthly visit volume
        <select
          value={form.vol}
          onChange={(e) => change("vol", e.target.value)}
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
function HeroLiveDashboard({ snapshot, initialRows }) {
  const [days, setDays] = useState(90);
  const all = snapshot?.visits || initialRows;
  const cutoff = new Date(`${DEMO_END}T00:00:00Z`);
  cutoff.setUTCDate(cutoff.getUTCDate() - days + 1);
  const rows = all.filter((v) => v.date >= cutoff.toISOString().slice(0, 10));
  const stats = summarize(rows);
  const active = stats.total - stats.completed - stats.pending;
  const metrics = [
    ["Visits", stats.total, 0, ""],
    ["Approved reports", stats.completed, 0, ""],
    ["Pending QA", stats.pending, 0, ""],
    ["Quality score", stats.score || 0, 1, "%"],
  ];
  const events = (snapshot?.events || initialEvents(initialRows))
    .filter((e) => rows.some((v) => v.id === e.visitId))
    .slice(0, 3);
  const groups = REGIONS.map((region) => ({
    region,
    ...summarize(rows.filter((v) => v.region === region)),
  }));
  return (
    <div
      className="wcm-hl"
      aria-label="Automatic Mystery Shopping product preview"
    >
      <div className="wcm-hl-head">
        <div>
          <h2>Operations at a glance</h2>
          <p>DEMO DATA · automatic updates</p>
        </div>
        <label className="wcm-hl-range">
          <span>Period</span>
          <select
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
          >
            {[7, 30, 90].map((n) => (
              <option key={n} value={n}>
                {n} days
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="wcm-hl-kpis">
        {metrics.map(([label, value, dec, suffix]) => (
          <div key={label} className="wcm-hl-kpi">
            <small>{label}</small>
            <b>
              <Num v={value} dec={dec} suffix={suffix} />
            </b>
          </div>
        ))}
      </div>
      <div className="wcm-hl-main">
        <div className="wcm-hl-panel">
          <h3>Visit pipeline</h3>
          <div
            className="wcm-hl-pipeline"
            aria-label={`Approved ${stats.completed}, pending ${stats.pending}, in field or scheduled ${active}`}
          >
            {[
              [stats.completed, "#2d3461"],
              [stats.pending, "#f5a623"],
              [active, "#c7cde2"],
            ].map(([count, color], i) => (
              <motion.span
                key={i}
                animate={{ flexGrow: count }}
                style={{ background: color, flexGrow: count }}
              />
            ))}
          </div>
          {[
            ["Approved", stats.completed],
            ["Awaiting QA", stats.pending],
            ["Field / scheduled", active],
          ].map(([label, value]) => (
            <div className="wcm-hl-line" key={label}>
              <span>{label}</span>
              <b>
                <Num v={value} />
              </b>
            </div>
          ))}
        </div>
        <div className="wcm-hl-panel">
          <h3>Regional quality</h3>
          {groups.map((g) => (
            <div className="wcm-hl-region" key={g.region}>
              <div className="wcm-hl-line">
                <span>{g.region}</span>
                <b>
                  {g.score == null ? (
                    "—"
                  ) : (
                    <Num v={g.score} dec={1} suffix="%" />
                  )}
                </b>
              </div>
              <div className="wcm-hl-track">
                <motion.i animate={{ width: `${g.score || 0}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="wcm-hl-panel wcm-hl-events">
        <h3>Latest activity</h3>
        <AnimatePresence initial={false}>
          {events.map((e) => (
            <motion.div
              layout
              key={e.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="wcm-hl-event"
            >
              <span>
                <b>{e.type}</b>
                <small>{e.store}</small>
              </span>
              <span>{e.visitId}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        {!events.length && <p>No recent events in this period.</p>}
      </div>
    </div>
  );
}

export default function MysteryShopping({
  demoHref = "mailto:info@wellcreator.com?subject=Mystery%20Shopping%20Cloud%20Demo",
  salesHref = demoHref,
  canonical = mysteryShoppingSEO.canonical,
  manageSEO = true,
}) {
  const [mobileStep, setMobileStep] = useState(0);
  const [analyticsRows, setAnalyticsRows] = useState(buildVisits);
  const [snapshot, setSnapshot] = useState(null);

  return (
    <DemoContext.Provider value={snapshot}>
      <MotionConfig reducedMotion="user">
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
                  assurance and client reporting together in one connected
                  analytics workspace.
                </p>
                <div className="wcm-buttons">
                  <a className="wcm-btn wcm-btn-amber" href={demoHref}>
                    Request a demo <Icon name="arrow" size={16} />
                  </a>
                  <a className="wcm-btn wcm-btn-outline" href="#wcm-dashboard">
                    Explore the platform <Icon name="arrow" size={15} />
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
                <HeroLiveDashboard
                  snapshot={snapshot}
                  initialRows={analyticsRows}
                />
                <figcaption>
                  Illustrative CX analytics interface · demonstration sample
                  data only
                </figcaption>
              </figure>
            </div>
          </section>

          <SubNav demoHref={demoHref} />
          <div className="wcm-wrap wcm-section wcm-operations">
            <Dashboard
              onScopeChange={setAnalyticsRows}
              onSnapshot={setSnapshot}
            />
          </div>

          {/* B. PERFORMANCE OVERVIEW & OPERATING MODELS */}
          <Rv
            as="section"
            className="wcm-section wcm-wrap"
            id="wcm-solutions"
            aria-labelledby="wcm-solutions-title"
          >
            <SectionHead
              kicker="Flexible operating models"
              title="Three ways to work with wellcreator"
              lead="Monitor visit pace, compliance and client scorecards, with flexible operating models for agencies, brands and delivery partners."
              id="wcm-solutions-title"
            />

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
                id="wcm-insights-title"
              />
              <StoreAnalytics rows={analyticsRows} />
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
              lead="Explore connected demo records and role-scoped views across agency operations, QA reviewers, clients and field shoppers. Survey and GPS previews are isolated simulations."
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
                          borderColor:
                            idx === mobileStep ? "#f5a623" : "#e4e7ec",
                          background:
                            idx === mobileStep ? "#fff8eb" : "#f5f7fc",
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
                      <small className="wcm-live-outcome">
                        <Num
                          v={
                            num === "01"
                              ? analyticsRows.filter(
                                  (v) => v.status === "In progress",
                                ).length
                              : num === "02"
                                ? analyticsRows.filter(
                                    (v) =>
                                      v.status === "Pending review" ||
                                      v.status === "Completed",
                                  ).length
                                : analyticsRows.filter(
                                    (v) =>
                                      v.status === "Completed" && score(v) < 85,
                                  ).length
                          }
                        />{" "}
                        {num === "01"
                          ? "field visits"
                          : num === "02"
                            ? "submitted evaluations"
                            : "visits flagged for follow-up"}{" "}
                        · demo
                      </small>
                    </div>
                  ))}
                </div>
              </div>

              <p className="wcm-disclosure">
                Fieldwork is a separate simulated scenario; no GPS, photos or
                offline database are accessed. Android &amp; iOS source in
                development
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
              No compliance certification, production availability, or
              guaranteed service level is implied. Feature availability is
              confirmed during the pilot discussion. Permission matrix and log
              are illustrative sample data.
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
                  <span className="wcm-dot" /> Let&apos;s talk about your next
                  audit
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
      </MotionConfig>
    </DemoContext.Provider>
  );
}
