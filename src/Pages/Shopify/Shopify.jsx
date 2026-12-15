import { useState, useEffect, useRef, useId } from "react";
import "./Shopify.scss";
import PhoneInputModule from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
const PhoneInput =
  typeof PhoneInputModule === "function"
    ? PhoneInputModule
    : PhoneInputModule?.default;

/* ---------- helpers ---------- */
const GBP = (n) => "£" + n.toFixed(2);
const WA = "https://wa.me/447354473871";
const FREE_AT = 60;
const calm = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ICON = {
  bag: "M5.5 8h13l1 12.2a1 1 0 01-1 1.1H5.5a1 1 0 01-1-1.1L5.5 8zM8.5 8V6.5a3.5 3.5 0 017 0V8",
  cart: "M2.5 3.5h2.7l2.2 11.3a1.8 1.8 0 001.8 1.4h8.3a1.8 1.8 0 001.8-1.4L21 7.5H6M9.4 20.4h.01M17 20.4h.01",
  brush: "M4 20c3 0 4-1 4-3l9-9-3-3-9 9c-2 0-1 6-1 6zM14 5l3 3",
  layout: "M4 4h16v16H4zM4 10h16M10 10v10",
  puzzle: "M10 4h4v3a2 2 0 104 0v3h-3a2 2 0 100 4h3v6H4V4h6z",
  crown: "M3 18l2-10 5 5 2-7 2 7 5-5 2 10zM4 21h16",
  plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 01-12 0zM12 17v4",
  db: "M4 6c0-2 16-2 16 0s-16 2-16 0v12c0 2 16 2 16 0V6M4 12c0 2 16 2 16 0",
  move: "M4 12h14M13 6l6 6-6 6",
  wrench: "M14 6a4 4 0 005 5l-9 9-3-3 9-9a4 4 0 00-2-2z",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6",
  layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  globe:
    "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  check: "M5 12l5 5 9-10",
  chev: "M6 9l6 6 6-6",
  phone:
    "M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2",
  truck: "M2 6h12v10H2zM14 9h4l3 3v4h-7zM6 19.2h.01M17 19.2h.01",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  undo: "M9 7L4 12l5 5M4 12h11a5 5 0 010 10",
  tag: "M3 12V4h8l10 10-8 8zM7.5 8.5h.01",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
};
const Ic = ({ n, s = 20, w = 2.2 }) => (
  <svg
    className="ic"
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={w}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d={ICON[n]} />
  </svg>
);
const shopifyContactFields = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    required: true,
  },
  {
    name: "email",
    label: "Business Email",
    type: "email",
    placeholder: "you@company.com",
    required: true,
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "phone",
    placeholder: "Enter your phone number",
    country: "pk",
    preferredCountries: ["pk", "ae", "sa", "gb", "us"],
    required: true,
  },
  {
    name: "service",
    label: "Service Required",
    type: "select",
    placeholder: "Select a Shopify service",
    options: [
      "Shopify Store Development",
      "Shopify Theme Customization",
      "Shopify App Development",
      "Shopify Migration",
      "Shopify Maintenance",
      "Shopify SEO",
      "Other",
    ],
    required: true,
  },
  {
    name: "message",
    label: "Tell us about your project",
    type: "textarea",
    placeholder: "Describe your Shopify project...",
    required: true,
    fullWidth: true,
    rows: 4,
    minLength: 10,
  },
];

const BagArt = () => {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 100 100"
      className="bag-art"
      role="img"
      aria-label="Shopping bag illustration"
    >
      <defs>
        <linearGradient id={`bg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff6c93" />
          <stop offset=".5" stopColor="#c4244f" />
          <stop offset="1" stopColor="#7c0f2b" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="92" rx="32" ry="4.5" fill="#1e2347" opacity=".18" />
      <path
        d="M34 34V26c0-11 6-17 16-17s16 6 16 17v8"
        fill="none"
        stroke="#f1d9a8"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M18 32h64l5 55q.5 5-5 5H18q-5.5 0-5-5z"
        fill={`url(#bg${id})`}
        stroke="#5d0a20"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M18 32h64l1 11H17z" fill="#000" opacity=".16" />
      <circle
        cx="50"
        cy="64"
        r="14"
        fill="#f5a623"
        stroke="#b9791a"
        strokeWidth="1.8"
      />
      <path
        d="M43 58l3.5 12 4-9 4 9 3.5-12"
        fill="none"
        stroke="#1e2347"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/* ---------- hooks ---------- */
function useInView() {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) {
      setV(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setV(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, v];
}
function useVisible(ref, threshold = 0.2) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) {
      setV(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), {
      threshold,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return v;
}
function useTicker(ms, onTick) {
  const ref = useRef(null);
  const seen = useVisible(ref);
  const [hold, setHold] = useState(false);
  const quietUntil = useRef(0);
  const cb = useRef(onTick);
  cb.current = onTick;
  useEffect(() => {
    if (!seen || hold || calm()) return undefined;
    const id = setInterval(() => {
      if (Date.now() >= quietUntil.current) cb.current();
    }, ms);
    return () => clearInterval(id);
  }, [seen, hold, ms]);
  return {
    quiet: () => {
      quietUntil.current = Date.now() + 8000;
    },
    bind: {
      ref,
      onMouseEnter: () => setHold(true),
      onMouseLeave: () => setHold(false),
      onFocus: () => setHold(true),
      onBlur: () => setHold(false),
    },
  };
}
function useAutoplay(count, ms) {
  const [i, setI] = useState(0);
  const t = useTicker(ms, () => setI((x) => (x + 1) % count));
  const pick = (k) => {
    t.quiet();
    setI(k);
  };
  return [i, pick, t.bind];
}

const Reveal = ({
  children,
  className = "",
  delay = 0,
  as: T = "div",
  style,
}) => {
  const [r, v] = useInView();
  return (
    <T
      ref={r}
      className={`rv ${v ? "in" : ""} ${className}`}
      style={{ ...style, "--d": `${delay}ms` }}
    >
      {children}
    </T>
  );
};
const Counter = ({ to, suffix = "" }) => {
  const [r, v] = useInView();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!v) return undefined;
    if (calm()) {
      setN(to);
      return undefined;
    }
    let raf;
    let t0;
    const step = (t) => {
      if (t0 === undefined) t0 = t;
      const p = Math.min((t - t0) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [v, to]);
  return (
    <span ref={r}>
      {n}
      {suffix}
    </span>
  );
};
const Head = ({ k, t, d }) => (
  <Reveal className="head">
    <span className="kick">{k}</span>
    <h2>{t}</h2>
    {d && <p>{d}</p>}
  </Reveal>
);

/* ---------- product data ---------- */
const PAL = [
  ["Navy", "#2D3461"],
  ["Crimson", "#C4244F"],
  ["Amber", "#F5A623"],
  ["Forest", "#1F6F54"],
  ["Graphite", "#3C3F4A"],
  ["Cloud", "#AAB0D0"],
];
const SIZE_SETS = {
  shoes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
  clothing: ["S", "M", "L", "XL"],
  accessories: ["One size"],
};
const SIZE_ADD = { "UK 11": 5, L: 2, XL: 4 };
const mk = (id, name, cat, kind, price, old, rating, reviews, badge, ci) => ({
  id,
  name,
  cat,
  kind,
  price,
  old,
  rating,
  reviews,
  badge,
  colors: ci.map((i) => PAL[i]),
  color: PAL[ci[0]][1],
  sizes: SIZE_SETS[cat],
});
const CATALOG = [
  mk(
    1,
    "High Sneakers",
    "shoes",
    "jordan",
    129,
    149,
    4.9,
    312,
    "Best seller",
    [1, 0, 4, 5],
  ),
  mk(
    2,
    "Air Runner Performance Shoes",
    "shoes",
    "runner",
    109,
    0,
    4.7,
    188,
    "New",
    [0, 1, 2, 3],
  ),
  mk(
    3,
    "Court Classic Sneakers",
    "shoes",
    "court",
    79,
    95,
    4.6,
    142,
    "-17%",
    [5, 0, 1, 3],
  ),
  mk(
    4,
    "Premium Oversized T-Shirt",
    "clothing",
    "tee",
    32,
    0,
    4.8,
    256,
    "",
    [4, 2, 0, 1],
  ),
  mk(
    5,
    "Style Performance Hoodie",
    "clothing",
    "hoodie",
    64,
    80,
    4.8,
    204,
    "-20%",
    [0, 4, 1, 3],
  ),
  mk(
    6,
    "Basketball Jersey",
    "clothing",
    "jersey",
    54,
    0,
    4.7,
    97,
    "New",
    [1, 0, 2, 4],
  ),
  mk(
    7,
    "Sports Tracksuit",
    "clothing",
    "tracksuit",
    89,
    0,
    4.8,
    121,
    "",
    [4, 0, 3, 1],
  ),
  mk(
    8,
    "Sport Digital Watch",
    "accessories",
    "watch",
    59,
    0,
    4.5,
    88,
    "",
    [4, 1, 0, 2],
  ),
  mk(9, "Premium Cap", "accessories", "cap", 24, 0, 4.7, 173, "", [0, 1, 4, 5]),
  mk(
    10,
    "Training Backpack",
    "accessories",
    "backpack",
    49,
    0,
    4.6,
    109,
    "New",
    [3, 0, 1, 4],
  ),
];
const FEATURED = [1, 5, 6, 8].map((id) => CATALOG.find((p) => p.id === id));
const HERO_PRODUCTS = [1, 5].map((id) => CATALOG.find((p) => p.id === id));
const CATS = [
  ["All Products", null],
  ["Shoes", "shoes"],
  ["Clothing", "clothing"],
  ["Accessories", "accessories"],
];
const SF_CHIPS = ["All", "Shoes", "Clothing", "Accessories"];
const DEVS = ["Desktop", "Tablet", "Mobile"];
const RANGES = {
  7: {
    label: "7 days",
    sales: [1800, 2300, 1950, 2800, 3100, 2600, 3400],
    orders: 214,
    conv: 2.9,
    delta: 8.2,
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  30: {
    label: "30 days",
    sales: [5200, 6100, 5800, 7200, 6900, 8100, 7600, 8800, 9400, 10100],
    orders: 905,
    conv: 3.2,
    delta: 12.4,
    days: ["W1", "", "W2", "", "W3", "", "W4", "", "W5", ""],
  },
  90: {
    label: "90 days",
    sales: [
      14000, 15200, 16800, 15900, 18400, 19100, 18700, 21000, 22300, 21800,
      24600, 26200,
    ],
    orders: 2780,
    conv: 3.4,
    delta: 17.9,
    days: ["Jan", "", "", "Feb", "", "", "Mar", "", "", "Apr", "", ""],
  },
};
const RANGE_KEYS = Object.keys(RANGES);
const ORDERS = [
  ["#1048", "Jordan Retro High", "AK", 129, "Paid"],
  ["#1047", "Performance Hoodie", "SM", 64, "Pending"],
  ["#1046", "Air Runner ×2", "JR", 218, "Paid"],
  ["#1045", "Sport Digital Watch", "LP", 59, "Paid"],
  ["#1044", "Sports Tracksuit", "DN", 89, "Pending"],
];
const TOP = [
  ["Jordan Retro High", 86],
  ["Performance Hoodie", 64],
  ["Air Runner", 48],
  ["Premium Cap", 31],
];
const SERVICES = [
  [
    "bag",
    "Shopify eCommerce Solutions",
    "End-to-end store builds with tailored themes and marketing features.",
    [
      "Shopify store development",
      "Tailored theme",
      "Customized templates",
      "Customized tools",
      "Marketing features",
    ],
  ],
  [
    "brush",
    "eStore Customization",
    "Make your store match your brand and your buyers' journey.",
    [
      "Customized themes & templates",
      "Customized products",
      "Customized checkout",
    ],
  ],
  [
    "layout",
    "Shopify Theme Development",
    "Tailored, responsive storefront themes with strong UX/UI.",
    ["Tailored themes", "Trendy storefront", "Responsive designs", "UX/UI"],
  ],
  [
    "puzzle",
    "Shopify App Development",
    "Custom Shopify apps for the functionality your store needs.",
    ["Custom Shopify app development"],
  ],
  [
    "crown",
    "Shopify Plus Development",
    "Smart-store builds on Shopify Plus, from a Shopify Plus development agency.",
    ["Shopify Plus stores", "Customizable storefronts", "Theme development"],
  ],
  [
    "plug",
    "Third-Party Integrations",
    "Connect the apps and services your business already relies on.",
    [
      "Third-party app integration",
      "API integration",
      "End-to-end integration",
    ],
  ],
  [
    "db",
    "CRM & ERP Integration",
    "Keep store, customer and back-office systems working together.",
    ["CRM integration", "ERP integration", "API integration"],
  ],
  [
    "move",
    "Shopify Migration",
    "Secure moves to Shopify with your data carried across.",
    [
      "Secured migration",
      "Data migration",
      "Magento to Shopify",
      "Shopify to WooCommerce",
    ],
  ],
  [
    "wrench",
    "Store Maintenance & Support",
    "Ongoing management with a separate project manager.",
    [
      "Separate project manager",
      "24/7 experts available",
      "Ongoing website management",
    ],
  ],
];
const STATS = [
  [10, "+", "years of expertise"],
  [20, "+", "projects delivered"],
  [5, "+", "Shopify developers"],
  [85, "%", "senior or middle-level"],
];
const MILES = [
  ["2012", "WellCreator starts creating success stories."],
  ["10+ years", "A decade-plus of delivery expertise."],
  ["20+", "Projects delivered."],
  ["Today", "5+ Shopify developers, 85% senior or middle-level."],
];
const WHY = [
  [
    "user",
    "Single Point of Contact",
    "A Shopify Expert project manager is assigned for your project to take care of all your business needs.",
  ],
  [
    "layers",
    "Scalable Operations",
    "Get scalable operation solutions with our Shopify website development services. From developing an optimized store to reaching more customers, we got you covered.",
  ],
  [
    "bolt",
    "Quick Turnaround Time",
    "Our team of experts are ready to deliver projects with quick deliverables. Our Shopify experts agency offers time-zone flexibility as well.",
  ],
  [
    "globe",
    "Global Client Base",
    "Our expertise is based on our experience. We have successfully delivered 1000 + projects all over the globe, including B2B and B2C.",
  ],
];
const STEPS = [
  [
    "Discovery & Planning",
    "We learn your goals, products and audience, then agree scope, features and a plan with your project manager.",
    ["Goals & audience", "Scope & features", "Project plan"],
  ],
  [
    "UI/UX Design",
    "Layouts and journeys are designed for mobile-first browsing, clear product pages and a simple checkout.",
    ["Mobile-first layouts", "Product pages", "Simple checkout"],
  ],
  [
    "Shopify Development",
    "Our Shopify developers build the theme, templates and any custom features or apps.",
    ["Theme & templates", "Custom features", "Shopify apps"],
  ],
  [
    "Integrations & Testing",
    "CRM, ERP, third-party apps and APIs are connected, then everything is tested across devices.",
    ["CRM & ERP", "Apps & APIs", "Cross-device testing"],
  ],
  [
    "Launch",
    "The store goes live with data in place and your team ready to manage it.",
    ["Data in place", "Go live", "Team ready"],
  ],
  [
    "Ongoing Optimization",
    "Maintenance, support and improvements keep the store fast, current and growing.",
    ["Maintenance", "Support", "Improvements"],
  ],
];
const TECH = [
  ["Shopify", "Platform"],
  ["Liquid", "Themes"],
  ["React", "Interfaces"],
  ["JavaScript", "Behaviour"],
  ["HTML5", "Markup"],
  ["CSS3", "Styling"],
  ["Shopify APIs", "Integrations"],
];
const FAQS = [
  [
    "Which Shopify services do you offer?",
    "Shopify eCommerce solutions, eStore customization, theme and app development, Shopify Plus development, third-party and CRM/ERP integrations, migration, and ongoing maintenance and support.",
  ],
  [
    "Can you migrate my store to Shopify?",
    "Yes. We offer secured data migration, including Magento to Shopify and Shopify to WooCommerce migration.",
  ],
  [
    "Do you build Shopify Plus stores?",
    "Yes. We are experts in developing Shopify Plus stores and customizable storefronts.",
  ],
  [
    "Can Shopify connect to our CRM or ERP?",
    "Yes. We handle CRM and ERP integration, third-party app integration and API integration, end to end.",
  ],
  [
    "Who will I speak to during the project?",
    "A Shopify Expert project manager is assigned as your single point of contact.",
  ],
];
const PERKS = [
  ["bag", "Custom Shopify Development"],
  ["crown", "Shopify Plus Solutions"],
  ["layout", "Conversion-Focused UI/UX"],
  ["phone", "Mobile-First Experiences"],
  ["bolt", "Store Optimization"],
];
const START = [
  "Immediately",
  "1-4 Weeks",
  "1-2 Months",
  "2-4 Months",
  "4-6 Months",
  "Not Sure Yet",
];
const CODES = ["+1", "+44", "+61", "+49", "+91", "+92", "+971"];
const OPTS = [
  ["Compress images", 18],
  ["Lazy-load below the fold", 14],
  ["Minify CSS & JS", 10],
  ["Use a CDN & caching", 16],
];

/* ---------- code-only product illustrations (one unique SVG per kind) ---------- */
const D = "#171c3b";
const AMB = "#F5A623";
const ST = { stroke: D, strokeOpacity: 0.35, strokeWidth: 1.2 };
const SHAPES = {
  jordan: (c, g) => (
    <g>
      <path
        d="M17 94 20 36q0-10 9-10h14l5 13q10 6 22 11l26 9q12 5 12 20v15z"
        fill={g}
        {...ST}
      />
      <path
        d="M76 57l22 8q12 5 12 20v9H70q8-15 6-37z"
        fill="#fff"
        opacity=".92"
      />
      <path d="M30 80q26 6 46-22-10 32-46 30z" fill={AMB} />
      <path d="M20 36q0-10 9-10h14l2 6H25z" fill="#fff" opacity=".35" />
      <path
        d="M51 42l9-3M55 49l10-3M59 56l10-3"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M13 92h100q3 0 3 4v3q0 5-5 5H19q-6 0-6-6z" fill="#fff" {...ST} />
      <path d="M14 98h101" stroke={c} strokeWidth="2.5" />
    </g>
  ),
  runner: (c, g) => (
    <g>
      <path
        d="M15 90q0-24 14-28l15-3q8-8 18-3l27 11q18 5 20 22v1z"
        fill={g}
        {...ST}
      />
      <path
        d="M28 86q32-18 72-3"
        fill="none"
        stroke={AMB}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M46 62l9 6M54 59l9 6M62 58l8 6"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M11 90h101q4 0 3 6-3 9-14 9H25q-12 0-14-9z"
        fill="#fff"
        {...ST}
      />
      <rect x="24" y="95" width="26" height="6" rx="3" fill={c} opacity=".9" />
      <path
        d="M60 98h44"
        stroke={D}
        strokeOpacity=".25"
        strokeDasharray="3 3"
      />
    </g>
  ),
  court: (c, g) => (
    <g>
      <path
        d="M17 92V52q0-8 7-8h13l6 11q14 7 28 11l22 6q13 4 13 20v8z"
        fill="#f4f5fb"
        {...ST}
      />
      <path d="M17 92V52q0-8 7-8h13l3 6-6 42z" fill={g} />
      <path d="M82 72l22 6q13 4 13 20v8H84q4-14-2-34z" fill={g} />
      <path
        d="M40 66l10 24M48 68l10 22M56 70l10 20"
        stroke={c}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M14 92h102q3 0 3 4v2q0 6-6 6H20q-6 0-6-6z"
        fill="#e9d9b8"
        {...ST}
      />
    </g>
  ),
  tee: (c, g) => (
    <g>
      <path
        d="M42 20 26 27 9 51l17 10 8-9v47h52V52l8 9 17-10-17-24-16-7q-18 14-36 0z"
        fill={g}
        {...ST}
      />
      <path
        d="M42 20q18 14 36 0"
        fill="none"
        stroke={D}
        strokeOpacity=".5"
        strokeWidth="4"
      />
      <path
        d="M34 52l-8 9M86 52l8 9M34 98h52"
        stroke="#fff"
        strokeOpacity=".3"
        strokeWidth="1.4"
      />
      <path d="M52 62h16l-8 15z" fill={AMB} />
    </g>
  ),
  hoodie: (c, g) => (
    <g>
      <path
        d="M42 26 30 31 14 54l12 10 9-10-2 44q27 9 54 0l-2-44 9 10 12-10-16-23-12-5-8 6H50z"
        fill={g}
        {...ST}
      />
      <path d="M43 30q0-18 17-18t17 18l-8 14H51z" fill={c} {...ST} />
      <path d="M51 28q2-10 9-10t9 10l-9 10z" fill={D} opacity=".4" />
      <path
        d="M53 44v18M67 44v18"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M40 74q20 8 40 0l-3 20q-17 5-34 0z"
        fill={D}
        opacity=".25"
        stroke="#fff"
        strokeOpacity=".3"
      />
      <path d="M17 58l9 7M103 58l-9 7" stroke={AMB} strokeWidth="3" />
    </g>
  ),
  jersey: (c, g) => (
    <g>
      <path
        d="M38 14q2 22 22 24t22-24l12 5q-4 22-4 36v47H30V55q0-14-4-36z"
        fill={g}
        {...ST}
      />
      <path
        d="M38 14q2 22 22 24t22-24"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
      />
      <path d="M31 50v52M89 50v52M30 100h60" stroke={AMB} strokeWidth="3" />
      <text
        x="60"
        y="78"
        textAnchor="middle"
        fontSize="26"
        fontWeight="800"
        fill="#fff"
        fontFamily="Bricolage Grotesque, system-ui, sans-serif"
      >
        23
      </text>
    </g>
  ),
  tracksuit: (c, g) => (
    <g>
      <path
        d="M40 10 28 14 18 36l9 6 5-8v28h56V34l5 8 9-6L92 14 80 10q-8 8-20 8t-20-8z"
        fill={g}
        {...ST}
      />
      <path d="M60 18v44" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
      <path d="M33 34v28M87 34v28" stroke={AMB} strokeWidth="3" />
      <path d="M34 66h52l5 42H64l-4-26-4 26H29z" fill={g} {...ST} />
      <path d="M36 70l-3 38M84 70l3 38" stroke={AMB} strokeWidth="3" />
    </g>
  ),
  watch: (c, g) => (
    <g>
      <path d="M45 6h30l3 26H42zM42 88h36l-3 26H45z" fill={g} {...ST} />
      <circle cx="60" cy="98" r="1.6" fill={D} />
      <circle cx="60" cy="104" r="1.6" fill={D} />
      <circle cx="60" cy="60" r="31" fill={D} />
      <circle
        cx="60"
        cy="60"
        r="26"
        fill="#0d1030"
        stroke={AMB}
        strokeWidth="1.5"
      />
      <circle
        cx="60"
        cy="60"
        r="22"
        fill="none"
        stroke="#fff"
        strokeOpacity=".35"
        strokeWidth="3"
        strokeDasharray="1 4.6"
      />
      <rect x="44" y="52" width="32" height="16" rx="3" fill="#b9e8c9" />
      <text
        x="60"
        y="64"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill={D}
        fontFamily="monospace"
      >
        10:42
      </text>
      <rect x="90" y="46" width="5" height="9" rx="2" fill={AMB} />
      <rect x="90" y="65" width="5" height="9" rx="2" fill={AMB} />
    </g>
  ),
  cap: (c, g) => (
    <g>
      <path d="M26 76q-2-40 34-42t34 42z" fill={g} {...ST} />
      <path
        d="M60 34v42M44 38q-8 18-6 38M76 38q8 18 6 38"
        stroke="#fff"
        strokeOpacity=".3"
        fill="none"
      />
      <path
        d="M24 76q38-8 70 2 18 4 22 14-36 8-70 0-16-4-22-16z"
        fill={AMB}
        {...ST}
      />
      <circle cx="60" cy="34" r="3.5" fill={AMB} />
      <path
        d="M52 56l8 10 8-10"
        stroke="#fff"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  ),
  backpack: (c, g) => (
    <g>
      <path
        d="M44 22q0-12 16-12t16 12"
        fill="none"
        stroke={D}
        strokeWidth="5"
      />
      <path
        d="M30 40q0-22 30-22t30 22v58q0 8-8 8H38q-8 0-8-8z"
        fill={g}
        {...ST}
      />
      <path
        d="M40 66h40v30q0 4-4 4H44q-4 0-4-4z"
        fill={D}
        opacity=".28"
        stroke="#fff"
        strokeOpacity=".3"
      />
      <path
        d="M40 66h40M44 40q16 8 32 0"
        stroke={AMB}
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M24 52q-6 16 0 34M96 52q6 16 0 34"
        stroke={D}
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="52" y="76" width="16" height="6" rx="3" fill={AMB} />
    </g>
  ),
};
const ART_LABEL = {
  jordan: "High-top sneaker",
  runner: "Running shoe",
  court: "Court sneaker",
  tee: "T-shirt",
  hoodie: "Hoodie",
  jersey: "Basketball jersey",
  tracksuit: "Tracksuit",
  watch: "Digital watch",
  cap: "Cap",
  backpack: "Backpack",
};
const Art = ({ color = "#3A4274", kind = "tee" }) => {
  const u = useId().replace(/:/g, "");
  const draw = SHAPES[kind] || SHAPES.tee;
  return (
    <svg
      viewBox="0 0 120 120"
      className={`art art--${kind}`}
      role="img"
      aria-label={`${ART_LABEL[kind] || "Product"} illustration`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={`g${u}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} />
          <stop offset="1" stopColor={D} stopOpacity=".85" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="40" ry="4.5" fill={D} opacity=".14" />
      {draw(color, `url(#g${u})`)}
    </svg>
  );
};

/* ---------- cart (one shared state for every cart on the page) ---------- */
const merge = (s, p, opt, unit, q) => {
  const key = p.id + opt;
  return s.find((i) => i.key === key)
    ? s.map((i) => (i.key === key ? { ...i, qty: i.qty + q } : i))
    : [
        ...s,
        {
          key,
          pid: p.id,
          name: p.name,
          opt,
          unit,
          qty: q,
          color: p.color,
          kind: p.kind,
        },
      ];
};
function useCart() {
  const [items, set] = useState([]);
  const [applied, setApplied] = useState(false);
  const add = (p, opt = "", unit = p.price, q = 1) =>
    set((s) => merge(s, p, opt, unit, q));
  const chg = (key, d) =>
    set((s) =>
      s
        .map((i) => (i.key === key ? { ...i, qty: i.qty + d } : i))
        .filter((i) => i.qty > 0),
    );
  const del = (key) => set((s) => s.filter((i) => i.key !== key));
  const coupon = (ok) => setApplied(ok);
  const count = items.reduce((a, i) => a + i.qty, 0);
  const sub = items.reduce((a, i) => a + i.qty * i.unit, 0);
  const disc = applied ? sub * 0.1 : 0;
  const after = sub - disc;
  const ship = count === 0 ? 0 : after >= FREE_AT ? 0 : 3.99;
  const total = after + ship;
  return {
    items,
    add,
    chg,
    del,
    coupon,
    applied,
    count,
    sub,
    disc,
    after,
    ship,
    total,
    vat: total * (20 / 120),
  };
}

const Stars = ({ r }) => (
  <span
    className="stars"
    style={{ "--r": r }}
    role="img"
    aria-label={`${r} out of 5 stars`}
  >
    ★★★★★
  </span>
);

const defOpt = (p) => `${p.colors[0][0]} / ${p.sizes[0]}`;
const Dots = ({ p }) => (
  <span className="pcard-dots" aria-hidden="true">
    {p.colors.map(([n, h]) => (
      <i key={n} style={{ background: h }} />
    ))}
  </span>
);

const PCard = ({ p, cart }) => {
  const [liked, setLiked] = useState(false);
  return (
    <article className="pcard">
      <div className="pcard-media">
        {p.badge && (
          <span
            className={`pcard-badge ${p.badge.startsWith("-") ? "is-sale" : ""}`}
          >
            {p.badge}
          </span>
        )}
        <button
          type="button"
          className={`pcard-heart ${liked ? "on" : ""}`}
          aria-pressed={liked}
          aria-label={`Save ${p.name}`}
          onClick={() => setLiked(!liked)}
        >
          {liked ? "♥" : "♡"}
        </button>
        <Art color={p.color} kind={p.kind} />
      </div>
      <h5>{p.name}</h5>
      <div className="pcard-rate">
        <small>({p.reviews})</small>
      </div>
      <p className="pcard-price">
        <b>{GBP(p.price)}</b>
        {p.old ? <s>{GBP(p.old)}</s> : null}
      </p>
      <button
        type="button"
        className="btn btn--sm btn--block"
        onClick={() => cart.add(p, defOpt(p))}
      >
        Add to cart
      </button>
    </article>
  );
};
const Shop = ({ cart, items = CATALOG, cols = 2 }) => (
  <div className="shop" style={{ "--cols": cols }}>
    {items.map((p) => (
      <PCard key={p.id} p={p} cart={cart} />
    ))}
  </div>
);

const CartPanel = ({ cart, compact }) => {
  const listRef = useRef(null);
  const [c, setC] = useState("");
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  const apply = (e) => {
    e.preventDefault();
    const ok = c.trim().toUpperCase() === "WELCOME10";
    cart.coupon(ok);
    setMsg(ok ? "Coupon applied: 10% off." : "Invalid code. Try WELCOME10.");
  };
  const pct = Math.min(100, (cart.after / FREE_AT) * 100);
  const missing = Math.max(0, FREE_AT - cart.after);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTo({
      top: list.scrollHeight,
      behavior: calm() ? "auto" : "smooth",
    });
  }, [cart.items.length, cart.count]);
  return (
    <aside
      className={`cart ${compact ? "cart--compact" : ""}`}
      aria-label="Shopping cart"
    >
      <header className="cart-head">
        <span className="cart-head-ic">
          <BagArt />
        </span>
        <div>
          <h4>Your cart</h4>
          <small>
            {cart.count === 0
              ? "No items yet"
              : `${cart.count} item${cart.count > 1 ? "s" : ""}`}
          </small>
        </div>
        <span key={cart.count} className="cart-count bump">
          {cart.count}
        </span>
      </header>
      {cart.count > 0 && (
        <div className="ship">
          <p>
            {missing > 0 ? (
              <>
                Add <b>{GBP(missing)}</b> more for free delivery
              </>
            ) : (
              <>
                {/* <Ic n="check" s={14} w={3} /> You've unlocked{" "} */}
                <b>free delivery</b>
              </>
            )}
          </p>
          <div
            className="ship-bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pct)}
            aria-label="Progress to free delivery"
          >
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>
      )}
      {cart.items.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty</p>
          <small>Add a product to see the totals update.</small>
        </div>
      ) : (
        <ul className="cart-list" ref={listRef}>
          {cart.items.map((i) => (
            <li key={i.key} className="row-in">
              <span className="cart-thumb">
                <Art color={i.color} kind={i.kind} />
              </span>
              <div className="cart-info">
                <b>{i.name}</b>
                <small>
                  {i.opt || "Standard"} · {GBP(i.unit)}
                </small>
                <div className="qty">
                  <button
                    type="button"
                    aria-label={`Decrease ${i.name}`}
                    onClick={() => cart.chg(i.key, -1)}
                  >
                    −
                  </button>
                  <span>{i.qty}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${i.name}`}
                    onClick={() => cart.chg(i.key, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="cart-line">
                <strong>{GBP(i.unit * i.qty)}</strong>
                <button
                  type="button"
                  className="x"
                  aria-label={`Remove ${i.name}`}
                  onClick={() => cart.del(i.key)}
                >
                  {/* <Ic n="close" s={14} w={2.6} /> */}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {!compact && (
        <form className="coupon" onSubmit={apply}>
          <label className="sr" htmlFor="cp">
            Coupon code
          </label>
          <span className="coupon-field">
            {/* <Ic n="tag" s={15} /> */}
            <input
              id="cp"
              value={c}
              onChange={(e) => setC(e.target.value)}
              placeholder="Coupon code (try WELCOME10)"
            />
          </span>
          <button type="submit" className="btn btn--sm">
            Apply
          </button>
        </form>
      )}
      {msg && !compact && (
        <p className={`note ${cart.applied ? "ok" : "bad"}`} role="status">
          {msg}
        </p>
      )}
      <dl className="tot">
        <div>
          <dt>Subtotal</dt>
          <dd>{GBP(cart.sub)}</dd>
        </div>
        {cart.applied && cart.count > 0 && (
          <div className="tot-disc">
            <dt>Discount (10%)</dt>
            <dd>−{GBP(cart.disc)}</dd>
          </div>
        )}
        <div>
          <dt>Delivery</dt>
          <dd>
            {cart.count === 0 ? "—" : cart.ship === 0 ? "Free" : GBP(cart.ship)}
          </dd>
        </div>
        {!compact && (
          <div className="tot-vat">
            <dt>Includes VAT (20%)</dt>
            <dd>{GBP(cart.vat)}</dd>
          </div>
        )}
        <div className="tot-f">
          <dt>Total</dt>
          <dd>{GBP(cart.total)}</dd>
        </div>
      </dl>
      <button
        type="button"
        className="btn btn--amber btn--block"
        disabled={!cart.count}
        onClick={() => setDone(true)}
      >
        {/* <Ic n="shield" s={16} /> */}
        Secure checkout
      </button>
      {!compact && (
        <>
          <ul className="trust">
            <li>
              <Ic n="truck" s={15} />
              Tracked delivery
            </li>
            <li>
              <Ic n="undo" s={15} />
              Easy returns
            </li>
            <li>
              <Ic n="shield" s={15} />
              Secure payment
            </li>
          </ul>
          <ul className="pay" aria-label="Accepted payments (demo)">
            <li>Card</li>
            <li>PayPal</li>
            <li>Apple Pay</li>
            <li>Google Pay</li>
          </ul>
        </>
      )}
      {done && (
        <p className="note" role="status">
          Demo checkout only. No payment details are collected and no order is
          placed.
        </p>
      )}
    </aside>
  );
};

/* ---------- product customizer ---------- */
const Customizer = ({ cart }) => {
  const [cat, setCat] = useState(0);
  const [pid, setPid] = useState(1);
  const [col, setCol] = useState(0);
  const [size, setSize] = useState(null);
  const [q, setQ] = useState(1);
  const list = CATALOG.filter((x) => !CATS[cat][1] || x.cat === CATS[cat][1]);
  const p = CATALOG.find((x) => x.id === pid);
  const sz = size && p.sizes.includes(size) ? size : p.sizes[0];
  const unit = p.price + (SIZE_ADD[sz] || 0);
  const color = p.colors[col] || p.colors[0];
  const pick = (x) => {
    setPid(x.id);
    setCol(0);
    setSize(null);
    setQ(1);
  };
  const chooseCat = (i) => {
    setCat(i);
    const l = CATALOG.filter((x) => !CATS[i][1] || x.cat === CATS[i][1]);
    if (!l.some((x) => x.id === pid)) pick(l[0]);
  };
  return (
    <div className="cust">
      <div className="tabs" role="group" aria-label="Product category">
        {CATS.map(([l], i) => (
          <button
            type="button"
            key={l}
            aria-pressed={i === cat}
            className={i === cat ? "on" : ""}
            onClick={() => chooseCat(i)}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="cust-body">
        <ul className="cust-grid" aria-label="Products">
          {list.map((x) => (
            <li key={x.id}>
              <button
                type="button"
                className={`cc ${x.id === pid ? "on" : ""}`}
                aria-pressed={x.id === pid}
                onClick={() => pick(x)}
              >
                <span className="cc-media">
                  {x.badge && (
                    <span
                      className={`pcard-badge ${x.badge.startsWith("-") ? "is-sale" : ""}`}
                    >
                      {x.badge}
                    </span>
                  )}
                  <Art color={x.color} kind={x.kind} />
                </span>
                <b className="cc-name">{x.name}</b>
                <span className="cc-row">
                  <span className="cc-price">
                    {GBP(x.price)}
                    {x.old ? <s>{GBP(x.old)}</s> : null}
                  </span>
                  {/* <Dots p={x} /> */}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="cust-panel">
          <div className="cust-art">
            <span className="cust-glow" style={{ background: color[1] }} />
            <Art color={color[1]} kind={p.kind} />
            <span className="cust-tag">Live preview</span>
          </div>
          <div className="cust-opts">
            <div>
              <h4>{p.name}</h4>
            </div>
            <p className="price">
              {GBP(unit)} {p.old ? <s>{GBP(p.old)}</s> : null}{" "}
              <small>each</small>
              <Stars r={p.rating} />
            </p>
            <fieldset>
              <legend>Colour: {color[0]}</legend>
              <div className="swatches">
                {p.colors.map(([n, h], i) => (
                  <button
                    type="button"
                    key={n}
                    aria-label={n}
                    aria-pressed={i === col}
                    className={i === col ? "on" : ""}
                    style={{ background: h }}
                    onClick={() => setCol(i)}
                  />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Size</legend>
              <div className="sizes">
                {p.sizes.map((s) => (
                  <button
                    type="button"
                    key={s}
                    aria-pressed={s === sz}
                    className={s === sz ? "on" : ""}
                    onClick={() => setSize(s)}
                  >
                    {s}
                    {SIZE_ADD[s] ? ` +£${SIZE_ADD[s]}` : ""}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="cust-buy">
              <div className="qty qty--l">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQ(Math.max(1, q - 1))}
                >
                  −
                </button>
                <span>{q}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQ(q + 1)}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="btn btn--amber"
                onClick={() =>
                  cart.add(
                    { ...p, color: color[1] },
                    `${color[0]} / ${sz}`,
                    unit,
                    q,
                  )
                }
              >
                <Ic n="cart" s={17} />
                Add to cart
              </button>
            </div>
            <p className="summary">
              {color[0]} · {sz} · ×{q} = <b>{GBP(unit * q)}</b>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const useClock = () => {
  const [t, setT] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  return t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

/* ---------- storefront shown inside each device ---------- */
const Storefront = ({ kind, cart }) => {
  const [chip, setChip] = useState(0);
  const cols = { Desktop: 3, Tablet: 3, Mobile: 2 }[kind];
  const items =
    chip === 0
      ? CATALOG
      : CATALOG.filter((p) => p.cat === SF_CHIPS[chip].toLowerCase());
  return (
    <div className={`sf sf--${kind}`}>
      {kind !== "Mobile" && (
        <div className="sf-promo">
          <Ic n="truck" s={13} />
          Free delivery over £60 · Sample store
        </div>
      )}
      <header className="sf-head">
        {kind === "Mobile" && (
          <button type="button" className="sf-icon" aria-label="Open menu">
            <Ic n="menu" s={17} />
          </button>
        )}
        <b className="sf-logo">
          SHOPIFY <span>STORE</span>
        </b>
        {kind === "Desktop" && (
          <nav className="sf-nav" aria-label="Demo store">
            <a href="#sf">Shop</a>
            <a href="#sf">Collections</a>
            <a href="#sf">Journal</a>
            <a href="#sf">About</a>
          </nav>
        )}
        {kind !== "Mobile" && (
          <label className="sf-search">
            <Ic n="search" s={14} />
            <input
              type="search"
              placeholder="Search products"
              aria-label="Search products"
            />
          </label>
        )}
        {kind === "Mobile" && (
          <button type="button" className="sf-icon" aria-label="Search">
            <Ic n="search" s={17} />
          </button>
        )}
        <button
          type="button"
          className="sf-bag"
          aria-label={`Cart, ${cart.count} items`}
        >
          <Ic n="cart" s={18} />
          <i key={cart.count} className="bump">
            {cart.count}
          </i>
        </button>
      </header>
      <section className="sf-hero">
        <div>
          <small>New season</small>
          <b>Everyday essentials, made to last.</b>
          {kind !== "Mobile" && (
            <span className="sf-cta">Shop the collection</span>
          )}
        </div>
        <span className="sf-hero-art">
          <Art color="#C4244F" kind="jordan" />
        </span>
      </section>
      <div className="sf-body">
        {kind === "Desktop" && (
          <aside className="sf-side" aria-label="Filters">
            <h6>Categories</h6>
            <ul>
              {SF_CHIPS.slice(1).map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <h6>Price</h6>
            <div className="sf-range">
              <i />
            </div>
            <small>£20 – £130</small>
          </aside>
        )}
        <div className="sf-main">
          <div className="sf-chips" role="group" aria-label="Categories">
            {SF_CHIPS.map((c, i) => (
              <button
                type="button"
                key={c}
                className={i === chip ? "on" : ""}
                aria-pressed={i === chip}
                onClick={() => setChip(i)}
              >
                {c}
              </button>
            ))}
          </div>
          <Shop cart={cart} items={items} cols={cols} />
        </div>
      </div>
      {kind === "Mobile" && (
        <nav className="sf-tabs" aria-label="Demo app tabs">
          <span className="on">
            <Ic n="layout" s={17} />
            Home
          </span>
          <span>
            <Ic n="search" s={17} />
            Search
          </span>
          <span>
            <Ic n="tag" s={17} />
            Offers
          </span>
          <span>
            <Ic n="cart" s={17} />
            Cart
          </span>
        </nav>
      )}
    </div>
  );
};

const Device = ({ kind, children }) => {
  const t = useClock();
  const screen = useRef(null);
  const wrap = useRef(null);
  const seen = useVisible(wrap, 0.2);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    const el = screen.current;
    if (!el || calm()) return undefined;
    let raf;
    let y = el.scrollTop;
    let dir = 1;
    const step = () => {
      if (hold || !seen) y = el.scrollTop;
      else {
        const max = el.scrollHeight - el.clientHeight;
        y += dir * 0.45;
        if (y >= max) {
          y = max;
          dir = -1;
        }
        if (y <= 0) {
          y = 0;
          dir = 1;
        }
        el.scrollTop = y;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [kind, hold, seen]);
  return (
    <div
      className={`dev dev--${kind}`}
      ref={wrap}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onTouchStart={() => setHold(true)}
      onTouchEnd={() => setHold(false)}
    >
      <div className="dev-bz">
        {kind === "Desktop" && (
          <div className="dev-bar">
            <i />
            <i />
            <i />
            <span className="dev-tab">Store</span>
            <em>
              <Ic n="shield" s={11} w={2.6} />
              store.example/shop
            </em>
          </div>
        )}
        {kind === "Tablet" && <span className="dev-cam" />}
        {kind === "Mobile" && (
          <>
            <span className="dev-isl" />
            <div className="dev-status">
              <b>{t}</b>
              <span>5G ▂▄▆ ▮</span>
            </div>
          </>
        )}
        <div className="dev-screen" ref={screen}>
          {children}
        </div>
        {kind !== "Desktop" && <span className="dev-home" />}
      </div>
      {kind === "Desktop" && (
        <>
          <div className="dev-neck" />
          <div className="dev-base" />
        </>
      )}
    </div>
  );
};

const Responsive = ({ cart }) => {
  const [i, pick, bind] = useAutoplay(DEVS.length, 5400);
  const dev = DEVS[i];
  return (
    <div className="resp" {...bind}>
      <div className="tabs tabs--c" role="group" aria-label="Preview device">
        {DEVS.map((d, k) => (
          <button
            type="button"
            key={d}
            aria-pressed={k === i}
            className={k === i ? "on" : ""}
            onClick={() => pick(k)}
          >
            <Ic n={d === "Mobile" ? "phone" : "layout"} s={14} />
            {d}
          </button>
        ))}
      </div>
      <div className="resp-stage">
        <Device kind={dev} key={dev}>
          <Storefront kind={dev} cart={cart} />
        </Device>
      </div>
      <p className="muted">
        {dev} preview · changes automatically · hover to pause
      </p>
    </div>
  );
};

const LivePulse = () => {
  const [pts] = useState(() =>
    Array.from({ length: 24 }, (_, i) => 45 + Math.sin(i / 2.5) * 14),
  );
  const vis = 128;
  const conv = 3.2;
  const rev = 1240;
  const feed = [CATALOG[0], CATALOG[4], CATALOG[8]].map((p, i) => ({
    id: i,
    p,
  }));
  const d = pts
    .map(
      (p, i) =>
        `${i ? "L" : "M"}${((i * 240) / 23).toFixed(1)} ${(90 - p).toFixed(1)}`,
    )
    .join(" ");
  const last = pts[pts.length - 1];
  return (
    <div className="pulse">
      <div className="pulse-top">
        <div>
          <small>Today's sales</small>
          <b>{"£" + Math.round(rev).toLocaleString()}</b>
        </div>
        <span className="live">Sample data</span>
      </div>
      <svg
        className="spark"
        viewBox="0 0 240 90"
        role="img"
        aria-label="Sales trend"
      >
        <defs>
          <linearGradient id="wcg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F5A623" stopOpacity=".5" />
            <stop offset="1" stopColor="#F5A623" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L240 90 L0 90Z`} fill="url(#wcg)" />
        <path
          d={d}
          fill="none"
          stroke="#F5A623"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="240" cy={90 - last} r="3.5" fill="#F5A623" />
        <circle className="ping" cx="240" cy={90 - last} r="6" />
      </svg>
      <div className="pulse-row">
        <svg
          viewBox="0 0 100 100"
          role="img"
          aria-label={`Conversion ${conv}%`}
        >
          <circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="#3A4274"
            strokeWidth="10"
          />
          <circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="#C4244F"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${(conv / 6) * 238.8} 238.8`}
            transform="rotate(-90 50 50)"
            style={{ transition: "stroke-dasharray .8s ease" }}
          />
          <text x="50" y="55" textAnchor="middle">
            {conv}%
          </text>
        </svg>
        <div className="pulse-bars">
          <small>{vis} visitors now</small>
          {[
            ["Mobile", 0.62],
            ["Desktop", 0.31],
            ["Tablet", 0.07],
          ].map(([l, s]) => (
            <div key={l}>
              <span>{l}</span>
              <i>
                <u style={{ width: `${s * 100}%` }} />
              </i>
              <em>{Math.round(vis * s)}</em>
            </div>
          ))}
        </div>
      </div>
      <ul className="pulse-feed">
        {feed.map((f) => (
          <li key={f.id}>
            <i style={{ background: f.p.color }} />
            <span>New order · {f.p.name}</span>
            <b>{GBP(f.p.price)}</b>
          </li>
        ))}
      </ul>
    </div>
  );
};

const SpeedLab = () => {
  const [on, setOn] = useState([false, false, false, false]);
  const gain = OPTS.reduce((a, o, i) => a + (on[i] ? o[1] : 0), 0);
  const score = 38 + gain;
  const sec = (5.4 - gain * 0.07).toFixed(1);
  const col = score < 50 ? "#C4244F" : score < 80 ? "#F5A623" : "#3ecf8e";
  return (
    <div className="lab">
      <div className="lab-top">
        <h3 className="sub">Store speed lab</h3>
        <span className="tag-s">Illustrative simulation</span>
      </div>
      <div className="lab-g">
        <svg
          viewBox="0 0 100 100"
          role="img"
          aria-label={`Performance score ${score}`}
        >
          <circle cx="50" cy="50" r="40" className="lab-t" />
          <circle
            cx="50"
            cy="50"
            r="40"
            className="lab-a"
            stroke={col}
            strokeDasharray={`${score * 2.513} 251.3`}
            transform="rotate(-90 50 50)"
          />
          <text x="50" y="58" textAnchor="middle">
            {score}
          </text>
        </svg>
        <div>
          <small>Simulated load time</small>
          <b key={sec} className="bump lab-s">
            {sec}s
          </b>
          <div className="lab-bar">
            <span style={{ width: `${(sec / 5.4) * 100}%`, background: col }} />
          </div>
        </div>
      </div>
      <ul>
        {OPTS.map(([l, g], i) => (
          <li key={l}>
            <span>
              {l}
              <small>+{g} pts</small>
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={on[i]}
              aria-label={l}
              className={on[i] ? "on" : ""}
              onClick={() => setOn(on.map((x, j) => (j === i ? !x : x)))}
            >
              <i />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Analytics = () => {
  const [ri, pickR, bind] = useAutoplay(RANGE_KEYS.length, 4800);
  const [f, setF] = useState("All");
  const r = RANGE_KEYS[ri];
  const d = RANGES[r];
  const total = d.sales.reduce((a, b) => a + b, 0);
  const max = Math.max(...d.sales);
  const rows = ORDERS.filter((o) => f === "All" || o[4] === f);
  const kpi = [
    ["Total sales", "£" + total.toLocaleString(), `+${d.delta}%`],
    ["Orders", d.orders.toLocaleString(), `+${(d.delta * 0.7).toFixed(1)}%`],
    ["Conversion rate", d.conv + "%", `+${(d.delta / 20).toFixed(1)}%`],
    ["Avg. order value", GBP(total / d.orders), "+2.1%"],
  ];
  return (
    <div className="dash" {...bind}>
      <div className="dash-top">
        <div className="dash-title">
          <span className="dash-logo">
            <Ic n="bag" s={16} />
          </span>
          <b>Store analytics</b>
          <span className="tag-s">Sample data</span>
        </div>
        <div className="tabs" role="group" aria-label="Date range">
          {RANGE_KEYS.map((k, i) => (
            <button
              type="button"
              key={k}
              aria-pressed={i === ri}
              className={i === ri ? "on" : ""}
              onClick={() => pickR(i)}
            >
              {RANGES[k].label}
            </button>
          ))}
        </div>
      </div>
      <div className="kpis">
        {kpi.map(([l, v, dl]) => (
          <div key={l}>
            <small>{l}</small>
            <b key={v} className="bump">
              {v}
            </b>
            <em>{dl}</em>
          </div>
        ))}
      </div>
      <div className="dash-grid">
        <div className="chart-wrap">
          <div className="chart-y">
            <span>£{Math.round(max / 1000)}k</span>
            <span>£{Math.round(max / 2000)}k</span>
            <span>0</span>
          </div>
          <div
            className="chart"
            role="img"
            aria-label={`Sales chart for the last ${d.label}`}
          >
            {d.sales.map((s, i) => (
              <span
                key={r + "-" + i}
                style={{
                  height: `${(s / max) * 100}%`,
                  animationDelay: `${i * 40}ms`,
                }}
                title={"£" + s}
              >
                <i>£{(s / 1000).toFixed(1)}k</i>
              </span>
            ))}
          </div>
          <div className="chart-x">
            {d.days.map((x, i) => (
              <span key={i}>{x}</span>
            ))}
          </div>
        </div>
        <div className="side-col">
          <div className="orders">
            <div
              className="tabs tabs--s"
              role="group"
              aria-label="Order status filter"
            >
              {["All", "Paid", "Pending"].map((s) => (
                <button
                  type="button"
                  key={s}
                  aria-pressed={s === f}
                  className={s === f ? "on" : ""}
                  onClick={() => setF(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            <ul>
              {rows.map((o) => (
                <li key={o[0]} className="row-in">
                  <span className="av">{o[2]}</span>
                  <div>
                    <b>{o[0]}</b>
                    <small>{o[1]}</small>
                  </div>
                  <em className={o[4]}>{o[4]}</em>
                  <strong>{GBP(o[3])}</strong>
                </li>
              ))}
            </ul>
          </div>
          <div className="top">
            <small>Top products</small>
            {TOP.map(([n, v]) => (
              <div key={n}>
                <span>{n}</span>
                <i>
                  <u style={{ width: `${v}%` }} />
                </i>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Mock = ({ after }) => (
  <div className={`mock ${after ? "mock--a" : "mock--b"}`}>
    <div className="mock-nav">
      <i />
      <i />
      <i />
      {!after && <b>SALE!!! BUY NOW!!!</b>}
      {after && (
        <u>
          <Ic n="cart" s={12} />
        </u>
      )}
    </div>
    <div className="mock-hero">
      <h5>
        {after
          ? "Everyday essentials, made simple"
          : "WELCOME TO OUR STORE - ALL PRODUCTS"}
      </h5>
      <span>{after ? "Shop the collection" : "click here"}</span>
    </div>
    <div className="mock-grid">
      {FEATURED.map((p) => (
        <div key={p.id}>
          <Art color={after ? p.color : "#bbb"} kind={p.kind} />
          <small>{after ? GBP(p.price) : "price?"}</small>
        </div>
      ))}
    </div>
    {after && (
      <div className="mock-foot">
        <span>
          <Ic n="truck" s={11} />
          Free delivery
        </span>
        <span>
          <Ic n="undo" s={11} />
          Easy returns
        </span>
        <span>
          <Ic n="shield" s={11} />
          Secure
        </span>
      </div>
    )}
  </div>
);
const Compare = () => {
  const [p, setP] = useState(50);
  const dir = useRef(1);
  const t = useTicker(40, () =>
    setP((x) => {
      let n = x + dir.current * 0.7;
      if (n >= 90) {
        n = 90;
        dir.current = -1;
      }
      if (n <= 10) {
        n = 10;
        dir.current = 1;
      }
      return n;
    }),
  );
  return (
    <div className="cmp" {...t.bind}>
      <div className="cmp-stage">
        <Mock />
        <div
          className="cmp-top"
          style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}
        >
          <Mock after />
        </div>
        <span className="cmp-line" style={{ left: `${p}%` }}>
          <i>⇆</i>
        </span>
        <span className="tag tag--l">After</span>
        <span className="tag tag--r">Before</span>
        <input
          type="range"
          min="0"
          max="100"
          value={Math.round(p)}
          onChange={(e) => {
            t.quiet();
            setP(+e.target.value);
          }}
          aria-label="Drag to compare before and after"
        />
      </div>
      <p className="muted">
        Illustrative generic storefront, not a client project. Sweeps
        automatically; drag to take over.
      </p>
    </div>
  );
};

const Faq = () => {
  const [o, pick] = useState(0);
  return (
    <div className="faq">
      {FAQS.map(([q, a], i) => (
        <div key={q} className={`faq-i ${o === i ? "open" : ""}`}>
          <h3>
            <button
              type="button"
              id={`faq-b${i}`}
              aria-expanded={o === i}
              aria-controls={`faq-p${i}`}
              onClick={() => pick(o === i ? -1 : i)}
            >
              {q}
              <Ic n="chev" s={18} />
            </button>
          </h3>
          <div
            id={`faq-p${i}`}
            role="region"
            aria-labelledby={`faq-b${i}`}
            className="faq-p"
          >
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ---------- quote form ---------- */
const Field = ({ id, label, err, children }) => (
  <div className={`fld ${err ? "bad" : ""}`}>
    <label htmlFor={id}>{label}</label>
    {children}
    {err && (
      <p id={`${id}-e`} className="err" role="alert">
        {err}
      </p>
    )}
  </div>
);
const check = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v.website.trim()))
    e.website = "Enter a valid website, e.g. example.com.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email))
    e.email = "Enter a valid email address.";
  if (!/^\d{6,14}$/.test(v.phone.replace(/[\s()-]/g, "")))
    e.phone = "Enter 6–14 digits, without the country code.";
  if (!v.start) e.start = "Choose a start date.";
  if (v.msg.trim().length < 10)
    e.msg = "Please describe your requirements (10+ characters).";
  return e;
};
const NEEDS = [
  "New Shopify store",
  "Theme customization",
  "Shopify app development",
  "Migration to Shopify",
  "Shopify Plus",
  "Maintenance & support",
  "Other",
];
const BLANK = { name: "", email: "", service: "", phone: "", message: "", agree: false };

const validateQuote = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "Enter a valid email.";
  if (!v.service) e.service = "Choose a requirement.";
  if (v.phone.replace(/\D/g, "").length < 8) e.phone = "Enter your full phone number.";
  if (v.message.trim().length < 10) e.message = "Add at least 10 characters.";
  if (!v.agree) e.agree = "Please accept the privacy policy.";
  return e;
};

const QField = ({ id, label, error, full, children }) => (
  <div className={`sq-field${full ? " sq-full" : ""}${error ? " bad" : ""}`}>
    <label htmlFor={id}>
      {label} <span aria-hidden="true">*</span>
    </label>
    {children}
    {error && <small role="alert">{error}</small>}
  </div>
);

const QuoteForm = ({ onSubmit }) => {
  const [v, setV] = useState(BLANK);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key, value) => {
    setV((s) => ({ ...s, [key]: value }));
    setErrors((s) => ({ ...s, [key]: undefined }));
  };
  const field = (key) => ({
    id: `sq-${key}`,
    value: v[key],
    "aria-invalid": !!errors[key],
    onChange: (e) => set(key, e.target.value),
  });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("");
    const found = validateQuote(v);
    setErrors(found);
    if (Object.keys(found).length) return;
    if (!onSubmit) {
      setStatus("Preview mode: your details are valid, but nothing was sent.");
      return;
    }
    setBusy(true);
    try {
      await onSubmit(v);
      setV(BLANK);
      setStatus("Thank you! Your enquiry has been received.");
    } catch {
      setStatus("Not sent. Please try again.");
    }
    setBusy(false);
  };

  return (
    <form className="sq" id="quote" noValidate onSubmit={submit}>
      <h3>Book a free Consultation</h3>
      <p className="sq-hint">Fields marked * are required.</p>
      <div className="sq-grid">
        <QField id="sq-name" label="Name" error={errors.name}>
          <input {...field("name")} placeholder="Name" autoComplete="name" />
        </QField>
        <QField id="sq-email" label="Email" error={errors.email}>
          <input {...field("email")} type="email" placeholder="Email" autoComplete="email" />
        </QField>
        <QField id="sq-service" label="Select Requirement" error={errors.service}>
          <select {...field("service")}>
            <option value="">Select an option</option>
            {NEEDS.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </QField>
        <QField id="sq-phone" label="Phone number" error={errors.phone}>
          <PhoneInput
            country="pk"
            preferredCountries={["pk", "ae", "sa", "gb", "us"]}
            value={v.phone}
            onChange={(value) => set("phone", value)}
            inputProps={{ id: "sq-phone", name: "phone" }}
          />
        </QField>
        <QField id="sq-message" label="Describe your project need" error={errors.message} full>
          <textarea {...field("message")} rows={3} placeholder="Tell us about your Shopify store" />
        </QField>
      </div>
      <label className="sq-agree">
        <input type="checkbox" checked={v.agree} onChange={(e) => set("agree", e.target.checked)} />
        <span>
          By submitting this form, you agree to our privacy policy.{" "}
          <a href="/privacy-policy">Read the privacy policy</a>.
        </span>
      </label>
      {errors.agree && <small className="sq-err" role="alert">{errors.agree}</small>}
      <button type="submit" className="sq-btn" disabled={busy}>
        {busy ? "Sending…" : "Get in Touch"}
      </button>
      {status && <p className="sq-status" role="status">{status}</p>}
    </form>
  );
};

/* ---------- page ---------- */
export default function Shopify({ onSubmit }) {
  const cart = useCart(); // single source of truth for every cart on the page
  const root = useRef(null);
  const [step, pickStep, stepBind] = useAutoplay(STEPS.length, 4600);
  const [svc, pickSvc, svcBind] = useAutoplay(SERVICES.length, 3600);
  const [mile, , mileBind] = useAutoplay(MILES.length, 2600);
  const [why, pickWhy, whyBind] = useAutoplay(WHY.length, 3800);
  const [tech, , techBind] = useAutoplay(TECH.length, 1700);

  return (
    <div className="shopify-page" ref={root}>
      <header className="shopify-store-hero">
        <div className="wrap shopify-store-hero-grid">
          <div className="shopify-store-hero-copy">
            <nav aria-label="Breadcrumb" className="crumb">
              <a href="/">Home</a> / <span>Services</span> /{" "}
              <b>Shopify Development</b>
            </nav>
            <span className="badge">Shopify Development Experts</span>
            <h1>
              Build a Shopify Store That <em>Turns Visitors Into Customers.</em>
            </h1>
            <p>
              Custom Shopify development for businesses that want a
              user-friendly, optimized store and a dashboard that is easy to
              run, built by a team creating success stories since 2012.
            </p>
            <ul className="perks">
              {PERKS.map(([ic, p]) => (
                <li key={p}>
                  <span className="perk-ic">
                    <Ic n={ic} s={18} />
                  </span>
                  <b>{p}</b>
                </li>
              ))}
            </ul>
            <div className="ctas">
              <a className="btn btn--amber" href="/get-a-quote">
                Get a Free Consultation
              </a>
              <a className="btn btn--ghost" href="#services">
                Explore Our Services
              </a>
            </div>
          </div>
          <div className="shopify-store-hero-vis">
            <div className="laptop">
              <div className="frame" aria-label="Interactive demo storefront">
                <div className="frame-bar">
                  <i />
                  <i />
                  <i />
                  <em>
                    <Ic n="shield" s={11} w={2.6} />
                    store.example
                  </em>
                </div>
                <div className="frame-body">
                  <Shop cart={cart} items={HERO_PRODUCTS} />
                  <CartPanel cart={cart} compact />
                </div>
              </div>
              <div className="laptop-base" />
            </div>
          </div>
        </div>
      </header>

      <section className="sec sec--tint">
        <div className="wrap">
          <Head
            k="Live demo"
            t="Try the store experience yourself"
            d="Everything below is interactive and runs on React state. Touch anything to try it."
          />
          <div className="demo2">
            <Reveal className="demo2-main">
              <h3 className="sub">Store builder &amp; product customizer</h3>
              <Customizer cart={cart} />
            </Reveal>
            <Reveal delay={100} className="demo2-cart">
              <h3 className="sub" id="cart">
                Shopping cart &amp; coupon
              </h3>
              <CartPanel cart={cart} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head
            k="Responsive"
            t="One store, every screen"
            d="Desktop, tablet and phone previews show how the storefront adapts."
          />
          <Reveal>
            <Responsive cart={cart} />
          </Reveal>
        </div>
      </section>

      <section className="sec sec--tint">
        <div className="wrap">
          <Head
            k="Analytics"
            t="Know what's working"
            d="A sample Shopify-style dashboard. Figures are illustrative."
          />
          <Reveal>
            <Analytics />
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head
            k="Real-time"
            t="Live store pulse & speed lab"
            d="Sample store data and an interactive performance model."
          />
          <div className="duo">
            <Reveal>
              <LivePulse />
            </Reveal>
            <Reveal delay={100}>
              <SpeedLab />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec sec--tint" id="services">
        <div className="wrap">
          <Head
            k="Services"
            t="Shopify website development services for your business growth"
          />
          <div className="svcs" {...svcBind}>
            {SERVICES.map(([ic, t, d, f], i) => (
              <Reveal
                as="article"
                key={t}
                className={`svc ${svc === i ? "is-on" : ""} ${i === 0 || i === 8 ? "svc--dark" : ""}`}
                delay={(i % 3) * 80}
              >
                <div
                  className="svc-in"
                  onMouseEnter={() => pickSvc(i)}
                  onClick={() => pickSvc(i)}
                >
                  <span className="svc-ic">
                    <Ic n={ic} s={24} />
                  </span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <ul>
                    {f.map((x) => (
                      <li key={x}>
                        <Ic n="check" s={13} w={3} />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <a className="more" href="/get-a-quote">
                    Discuss this service →
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="center">
            <a className="btn btn--amber" href="/get-a-quote">
              Inquire now to know Shopify price packages
            </a>
          </div>
        </div>
      </section>

      <section className="legacy">
        <div className="legacy-glow" aria-hidden="true" />
        <div className="wrap">
          <Reveal className="head head--l">
            <span className="kick">Our legacy</span>
            <h2>WellCreator has been creating success stories since 2012.</h2>
          </Reveal>
          <div className="stats">
            {STATS.map(([n, s, l], i) => (
              <Reveal key={l} delay={i * 80} className="stat">
                <b>
                  <Counter to={n} suffix={s} />
                </b>
                <span>{l}</span>
              </Reveal>
            ))}
          </div>
          <ol
            className="line"
            style={{ "--p": `${(mile / (MILES.length - 1)) * 100}%` }}
            {...mileBind}
          >
            {MILES.map(([y, t], i) => (
              <li key={y} className={i <= mile ? "lit" : ""}>
                <b>{y}</b>
                <p>{t}</p>
              </li>
            ))}
          </ol>
          <div className="center">
            <a className="btn btn--amber" href="/get-a-quote">
              Get a Quotation
            </a>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head k="Why choose us" t="Why Partner With Us?" />
          <div className="why" {...whyBind}>
            {WHY.map(([ic, t, d], i) => (
              <Reveal
                key={t}
                delay={i * 70}
                className={`why-c ${why === i ? "is-on" : ""}`}
              >
                <div onMouseEnter={() => pickWhy(i)}>
                  <span className="svc-ic">
                    <Ic n={ic} s={24} />
                  </span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--tint">
        <div className="wrap">
          <Head
            k="Process"
            t="How a Shopify project runs"
            d="Each stage plays in turn; select one to jump to it."
          />
          <Reveal className="proc">
            <div className="proc-in" {...stepBind}>
              <div
                className="proc-t"
                role="tablist"
                aria-label="Project stages"
              >
                {STEPS.map(([t], i) => (
                  <button
                    type="button"
                    key={t}
                    role="tab"
                    aria-selected={i === step}
                    className={i === step ? "on" : i < step ? "done" : ""}
                    onClick={() => pickStep(i)}
                  >
                    <b>{i < step ? <Ic n="check" s={12} w={3.4} /> : i + 1}</b>
                    {t}
                  </button>
                ))}
              </div>
              <div className="proc-p" role="tabpanel" key={step}>
                <small>
                  Stage {step + 1} of {STEPS.length}
                </small>
                <h3>{STEPS[step][0]}</h3>
                <p>{STEPS[step][1]}</p>
                <ul>
                  {STEPS[step][2].map((x) => (
                    <li key={x}>
                      <Ic n="check" s={13} w={3} />
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="proc-bar">
                  <span
                    style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div className="split-a">
            <Head
              k="Redesign"
              t="Before & after"
              d="The handle sweeps by itself; drag it to compare a generic storefront."
            />
            <Reveal className="grow">
              <Compare />
            </Reveal>
          </div>
          <div className="split-b">
            <Head k="Technology" t="Tools we build with" />
            <Reveal className="tech">
              <div className="tech-in" {...techBind}>
                {TECH.map(([t, n], i) => (
                  <span key={t} className={i === tech ? "on" : ""}>
                    <b>{t}</b>
                    <small>{n}</small>
                  </span>
                ))}
              </div>
            </Reveal>
            <h3 className="sub sub--f">FAQ</h3>
            <Faq />
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-in">
          <div>
            <h2>Ready to Build Your Next Shopify Success Story?</h2>
            <p>
              Speak to a Shopify expert developer to find out the best ways for
              the optimal growth of your business.
            </p>
            <ul className="cta-points">
              <li>
                <Ic n="check" s={15} w={3} />
                Shopify Expert project manager
              </li>
              <li>
                <Ic n="check" s={15} w={3} />
                Quick turnaround, flexible time zones
              </li>
              <li>
                <Ic n="check" s={15} w={3} />
                Support after launch
              </li>
            </ul>
            <div className="ctas">
              <a className="btn btn--amber" href="/seo-digital-marketing">
                Get a Free Consultation
              </a>
              <a
                className="btn btn--ghost"
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk to a Shopify Expert
              </a>
            </div>
          </div>
          <div className="cta-f" id="quote">
            <h3>Request a quote</h3>
            <p>It's fast, easy &amp; free.</p>
            <QuoteForm onSubmit={onSubmit} />
          </div>
        </div>
      </section>
    </div>
  );
}
