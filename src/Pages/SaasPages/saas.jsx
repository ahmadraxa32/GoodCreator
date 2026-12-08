import { useEffect, useState } from "react";
import "./saas.scss";

/* =========================================================
   SEO (unchanged)
   ========================================================= */

const SEO = () => {
  useEffect(() => {
    const title = "SaaS Application Development Services | Wellcreator";
    const description =
      "Wellcreator builds custom SaaS applications, MVPs and cloud-based platforms with scalable architecture, intuitive UI/UX and ongoing support.";

    // Change this to the exact URL of this page on your live website.
    const canonicalUrl =
      "https://wellcreator.com/saas-application-development/";

    // Use an image URL that actually exists on your website.
    const socialImage = "https://wellcreator.com/assets/images/logo/logo.png";

    document.title = title;

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    const setCanonical = (url) => {
      let element = document.head.querySelector('link[rel="canonical"]');

      if (!element) {
        element = document.createElement("link");
        element.setAttribute("rel", "canonical");
        document.head.appendChild(element);
      }

      element.setAttribute("href", url);
    };

    setMeta("name", "description", description);
    setMeta(
      "name",
      "keywords",
      "SaaS application development, custom SaaS development, SaaS MVP development, cloud application development, SaaS software development, Wellcreator",
    );
    setMeta("name", "robots", "index, follow");

    setMeta("property", "og:locale", "en_US");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "Wellcreator");
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", socialImage);
    setMeta(
      "property",
      "og:image:alt",
      "Wellcreator SaaS application development",
    );

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", socialImage);

    setCanonical(canonicalUrl);
  }, []);

  return null;
};

/* =========================================================
   LIVE SIMULATION ENGINE
   One shared "clock" drives every live widget on the page.
   It pauses when the tab is hidden and stops completely when
   the visitor prefers reduced motion.
   ========================================================= */

const fmt = new Intl.NumberFormat("en-US");
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const rand = (min, max) => min + Math.random() * (max - min);
const at = (list, i) => list[((i % list.length) + list.length) % list.length];

const SPARK_X = [0, 12, 24, 38, 50, 64, 78, 100];
const toPolygon = (ys) =>
  `polygon(${ys.map((y, i) => `${SPARK_X[i]}% ${y}%`).join(", ")}, 100% 100%, 0 100%)`;

const barsOf = (list) => {
  const max = Math.max(...list);
  const min = Math.min(...list);
  return list.map((v) => 30 + ((v - min) / (max - min || 1)) * 70);
};

const INITIAL = {
  tick: 0,
  mrr: 48200,
  users: 8420,
  trials: 312,
  churn: 1.9,
  signups: 248,
  conv: 68,
  spark: [78, 64, 70, 44, 52, 28, 36, 8],
  sign: [40, 65, 50, 85, 100],
  rps: 1248,
  hist: [1180, 1215, 1240, 1190, 1260, 1300, 1275, 1230, 1210, 1250, 1290, 1320, 1270, 1248],
  latency: 42,
  latHist: [41, 43, 40, 44, 42, 45, 43, 41, 40, 42, 44, 43, 41, 42],
  deploys: 24,
  tenants: 1860,
  tenHist: [1846, 1847, 1848, 1850, 1851, 1852, 1853, 1855, 1856, 1857, 1858, 1859, 1860, 1860],
  revenue: 126480,
  visitors: 1284,
  ret: 86,
  funnel: [92, 64, 38],
  beats: new Array(30).fill(0),
  tickets: 482,
};

const FUNNEL_MIN = [80, 50, 25];
const FUNNEL_MAX = [98, 76, 50];

function step(p) {
  const rps = clamp(p.rps + Math.round(rand(-90, 90)), 900, 1700);
  const latency = clamp(p.latency + Math.round(rand(-4, 4)), 28, 68);
  const tenants = p.tenants + (Math.random() > 0.7 ? 1 : 0);
  const lastY = p.spark[p.spark.length - 1];
  const nextY = clamp(lastY + rand(-12, 8) + (30 - lastY) * 0.1, 6, 82);

  return {
    ...p,
    tick: p.tick + 1,
    mrr: p.mrr + Math.round(rand(20, 140)),
    users: p.users + Math.round(rand(0, 6)),
    trials: clamp(p.trials + Math.round(rand(-3, 4)), 280, 360),
    churn: clamp(+(p.churn + rand(-0.06, 0.05)).toFixed(2), 1.5, 2.4),
    signups: p.signups + (Math.random() > 0.45 ? 1 : 0),
    conv: clamp(+(p.conv + rand(-0.8, 0.8)).toFixed(1), 62, 74),
    spark: [...p.spark.slice(1), +nextY.toFixed(1)],
    sign: [...p.sign.slice(1), clamp(p.sign[4] + rand(-25, 25), 20, 100)],
    rps,
    hist: [...p.hist.slice(1), rps],
    latency,
    latHist: [...p.latHist.slice(1), latency],
    deploys: p.deploys + (Math.random() > 0.85 ? 1 : 0),
    tenants,
    tenHist: [...p.tenHist.slice(1), tenants],
    revenue: p.revenue + Math.round(rand(10, 90)),
    visitors: clamp(p.visitors + Math.round(rand(-40, 40)), 1100, 1500),
    ret: clamp(+(p.ret + rand(-0.8, 0.8)).toFixed(1), 80, 92),
    funnel: p.funnel.map((v, i) =>
      clamp(Math.round(v + rand(-4, 4)), FUNNEL_MIN[i], FUNNEL_MAX[i]),
    ),
    beats: [...p.beats.slice(1), Math.random() < 0.07 ? 1 : 0],
    tickets: p.tickets + (Math.random() > 0.8 ? 1 : 0),
  };
}


function useLiveMetrics(interval = 2400) {
  const [metrics, setMetrics] = useState(INITIAL);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      if (document.hidden) return;
      setMetrics(step);
    }, interval);

    return () => window.clearInterval(id);
  }, [interval]);

  return metrics;
}

/* a value that re-animates every time it changes */
const Flash = ({ value }) => (
  <span key={value} className="flash">
    {value}
  </span>
);

/* =========================================================
   STATIC CONTENT
   ========================================================= */

const DEPLOY_STAGES = [
  "Building…",
  "Running tests…",
  "Deploying…",
  "Live in production",
];

const PALETTE = [
  { n: "Indigo", c: "#4361EE" },
  { n: "Crimson", c: "#C4244F" },
  { n: "Emerald", c: "#12B76A" },
  { n: "Amber", c: "#F5A623" },
  { n: "Navy", c: "#2D3461" },
];

const MVP_FEATURES = [
  ["Auth & roles", 1],
  ["Dashboard", 2],
  ["Billing", 3],
  ["API & docs", 4],
];

const REQS = [
  { m: "GET", p: "/v1/accounts", s: 200, svc: "Core" },
  { m: "POST", p: "/v1/billing/charge", s: 201, svc: "Stripe" },
  { m: "GET", p: "/v1/crm/leads", s: 200, svc: "CRM" },
  { m: "POST", p: "/v1/webhooks", s: 202, svc: "Webhooks" },
  { m: "GET", p: "/v1/reports/mrr", s: 200, svc: "Analytics" },
  { m: "PUT", p: "/v1/users/42", s: 200, svc: "Core" },
  { m: "GET", p: "/v1/search", s: 429, svc: "Core" },
  { m: "POST", p: "/v1/invoices", s: 201, svc: "Stripe" },
];

const API_TAGS = ["Stripe", "CRM", "Analytics", "Webhooks"];

const OPS_EVENTS = [
  { t: "Security patch applied", a: "just now" },
  { t: "Nightly backup completed", a: "2 min ago" },
  { t: "SSL certificate renewed", a: "5 min ago" },
  { t: "Ticket #482 resolved in 12 min", a: "9 min ago" },
  { t: "Latency spike auto-resolved", a: "14 min ago", warn: true },
  { t: "Autoscaling rule updated", a: "21 min ago" },
];

const INVOICES = [
  { c: "Northwind", a: 149, s: "paid" },
  { c: "Lumina", a: 49, s: "paid" },
  { c: "Coreflow", a: 299, s: "pending" },
  { c: "Helix", a: 99, s: "failed" },
  { c: "Orbitly", a: 149, s: "paid" },
  { c: "Stackwise", a: 79, s: "paid" },
];

const INSIGHT_EVENTS = [
  "Plan upgraded · Acme Co",
  "New signup · Lumina",
  "Report exported · Helix",
  "Trial converted · Orbitly",
  "Churn risk flagged · Northwind",
];

const FUNNEL_LABELS = ["Signups", "Activated", "Upgraded"];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ago = (ticks) => {
  const s = Math.round(ticks * 2.4);
  if (s < 5) return "just now";
  if (s < 60) return `${s}s ago`;
  return `${Math.floor(s / 60)} min ago`;
};

/* code editor: k keyword, f function, s string, p plain */
const CODE_FILES = [
  {
    file: "tenants.ts",
    lang: "TypeScript",
    tests: 24,
    lines: [
      [["k", "export async function "], ["f", "createTenant"], ["p", "(req) {"]],
      [["p", "  const plan = "], ["k", "await "], ["p", "billing."], ["f", "plan"], ["p", "(req.plan);"]],
      [["p", "  const tenant = "], ["k", "await "], ["p", "db.tenants."], ["f", "create"], ["p", "({"]],
      [["p", "    name: req.name, plan,"]],
      [["p", "  });"]],
      [["k", "  return "], ["p", "tenant;"]],
      [["p", "}"]],
    ],
  },
  {
    file: "billing.ts",
    lang: "TypeScript",
    tests: 31,
    lines: [
      [["k", "export async function "], ["f", "chargeCustomer"], ["p", "(id, amt) {"]],
      [["p", "  const intent = "], ["k", "await "], ["p", "stripe."], ["f", "charge"], ["p", "({"]],
      [["p", "    customer: id, amount: amt,"]],
      [["p", "  });"]],
      [["k", "  await "], ["p", "events."], ["f", "emit"], ["p", "("], ["s", '"invoice.paid"'], ["p", ", intent);"]],
      [["k", "  return "], ["p", "intent.status;"]],
      [["p", "}"]],
    ],
  },
];

/* kanban */
const KAN_COLS = ["To do", "In progress", "Done"];
const KAN_STAGE = 6; // ticks per stage
const KAN_CYCLE = KAN_STAGE * 3;
const KAN_CARDS = [
  { title: "Auth & roles", tag: "Backend", who: "MK", name: "Maya", o: 0 },
  { title: "Billing webhooks", tag: "API", who: "LP", name: "Lina", o: 3 },
  { title: "Onboarding flow", tag: "Design", who: "SA", name: "Sara", o: 6 },
  { title: "Usage dashboard", tag: "Frontend", who: "OS", name: "Omar", o: 9 },
  { title: "Audit log", tag: "Security", who: "BC", name: "Ben", o: 12 },
  { title: "Team invites", tag: "Frontend", who: "MK", name: "Maya", o: 15 },
];

const WHY = [
  {
    title: "Scalable Architecture",
    text: "Built to grow from 100 to 100,000 users without a rewrite.",
    icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  },
  {
    title: "Enterprise-Level Security",
    text: "Encryption, access control and regular audits by default.",
    icon: (
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4" />
    ),
  },
  {
    title: "High Performance",
    text: "Fast load times and responsive apps, even under heavy traffic.",
    icon: <path d="M13 3L5 14h6l-1 7 8-11h-6z" />,
  },
  {
    title: "Custom Solutions",
    text: "Tailored to your business instead of forced into a template.",
    icon: <path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M8 14v6" />,
  },
  {
    title: "Experienced Developers",
    text: "Senior engineers who have shipped dozens of SaaS products.",
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M16 5a3 3 0 010 6M18 14c2 .7 3 2.5 3 5" />
      </>
    ),
  },
  {
    title: "Continuous Support",
    text: "Ongoing maintenance, monitoring and improvements after launch.",
    icon: (
      <path d="M4 13a8 8 0 0116 0M4 13v4a2 2 0 002 2h1v-6H4zM20 13v4a2 2 0 01-2 2h-1v-6h3M15 21h-3" />
    ),
  },
];

const SAAS_TYPES = [
  {
    title: "CRM SaaS",
    text: "Customer relationship management and sales tracking, built around your pipeline.",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </>
    ),
  },
  {
    title: "ERP SaaS",
    text: "Business operations, inventory and financial management in one connected platform.",
    icon: (
      <>
        <path d="M6 22V4a2 2 0 012-2h8a2 2 0 012 2v18z" />
        <path d="M6 12H4a2 2 0 00-2 2v6a2 2 0 002 2h2" />
        <path d="M18 9h2a2 2 0 012 2v9a2 2 0 01-2 2h-2" />
        <path d="M10 6h4M10 10h4M10 14h4M10 18h4" />
      </>
    ),
  },
  {
    title: "HRM SaaS",
    text: "Employee management, payroll and recruitment for growing teams.",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M16 11l2 2 4-4" />
      </>
    ),
  },
  {
    title: "Project Management SaaS",
    text: "Task tracking and team collaboration that keeps every project on schedule.",
    icon: <path d="M3 17l2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8" />,
  },
  {
    title: "E-commerce SaaS",
    text: "Online stores, orders and payment management that scale with your sales.",
    icon: (
      <>
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 002 1.58h9.78a2 2 0 001.95-1.57l1.65-7.43H5.12" />
      </>
    ),
  },
  {
    title: "FinTech SaaS",
    text: "Financial dashboards, billing and payment solutions built for security and trust.",
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
      </>
    ),
  },
];

const PROCESS = [
  {
    title: "Discovery & Planning",
    when: "1 to 2 weeks",
    text: "We define goals, users, scope and a realistic roadmap.",
  },
  {
    title: "UI/UX Design",
    when: "2 to 3 weeks",
    text: "Wireframes and clickable prototypes you can test with real users early.",
  },
  {
    title: "Development",
    when: "6 to 10 weeks",
    text: "Agile sprints with clean, tested code and a working demo every week.",
  },
  {
    title: "Testing & Deployment",
    when: "1 to 2 weeks",
    text: "Automated QA, security checks and a smooth cloud release.",
  },
  {
    title: "Maintenance & Scaling",
    when: "Ongoing",
    text: "Monitoring, support and new features as your customer base grows.",
  },
];

const TECH = [
  {
    id: "frontend",
    label: "Front-end",
    items: [
      {
        name: "React",
        text: "React, Redux, Redux-Saga, RxJS, React Native, Three.js, NextJS.",
      },
      { name: "Angular", text: "Angular, NgRx, NGXS, MobX, Formly, Ionic." },
      {
        name: "Vue.js",
        text: "Vue.js, Vuex, Vue Router, NuxtJS, Vue CLI, Vue Meta.",
      },
      {
        name: "JavaScript",
        text: "Angular, React, Vue, Svelte, Material, Ant Design, Bootstrap, Apollo GraphQL, Protractor, Cypress, Karma, Jasmine, Jest, Mocha, PWA, Lodash, CSS, SASS/SCSS, LESS, Stylus, Lerna, Webpack, Gulp, WebSocket, etc.",
        more: true,
      },
      {
        name: "TypeScript",
        text: "Angular, React, Vue, Svelte, Material, Ant Design, Bootstrap, Apollo GraphQL, Protractor, Cypress, Karma, Jasmine, Jest, Mocha, PWA, Lodash, CSS, SASS/SCSS, LESS, Stylus, Lerna, Webpack, Gulp, WebSocket, etc.",
        more: true,
      },
    ],
  },
  {
    id: "backend",
    label: "Back-end",
    items: [
      {
        name: "Java",
        text: "Java, Spring Framework, Spring Boot, Spring Cloud, Hibernate, JPA2, Kafka, Flyway, Microservices, Docker, Kubernetes, PostgreSQL, MongoDB, Redis.",
        more: true,
      },
      {
        name: ".NET",
        text: ".NET Core, ASP.NET Core MVC, ASP.NET Web API, ASP.NET MVC, Xamarin.Forms, WPF, UWP, Microservices, Azure Cloud.",
        more: true,
      },
      {
        name: "Python",
        text: "Django, Django Rest Framework, Flask, FastAPI, AsyncIO, AioHttp, Tornado, Celery, Docker, Kubernetes, PostgreSQL, MySQL, MongoDB, Redis, DynamoDB.",
        more: true,
      },
      {
        name: "PHP",
        text: "DUKPT, Laravel, Symfony, Yii2, WordPress, Drupal, MySQL, MongoDB, PostgreSQL, REST/SOAP/GraphQL API, OAuth, HTML, Twig, Swagger, Redis, Elasticsearch, Docker, Stripe, PayPal.",
        more: true,
      },
      {
        name: "COBOL",
        text: "COBOL, GnuCOBOL, VSAM, JCL, TSO/ISPF, XPEDITER, FileAid, Changeman, CICS, Hostbridge, SQL/DB2, Endevor, Visual Studio, TACL, FTP, SFTP.",
        more: true,
      },
      {
        name: "Unity",
        text: "Unity, Godot, Blender, Krita, Amplify Shader Editor, MapBox SDK, Unity IAP, Firebase SDK, ARCore, AR Foundation, ARKit, Vuforia, Google VR SDK, Steam VR SDK, Unity XR Platform SDK.",
        more: true,
      },
      {
        name: "Ruby",
        text: "Ruby on Rails, Sinatra, Hanami, Padrino, Volt, EventMachine, Rack, Sidekiq, GraphQL, WebSocket, Swagger, JWT, OAuth.",
        more: true,
      },
      {
        name: "C/C++",
        text: "STL, C++11/14/17/20, GCC, Clang, MSVC++, WinDBG, GDB, Visual Studio, Qt Creator, VSCode, CMake, Makefile, Boost, OpenCV, gRPC, TensorFlow, OpenCL, Qt, PyTorch C++.",
        more: true,
      },
      {
        name: "Rust",
        text: "Rust, Rustup, Cargo, Actix Web, Gotham, Rocket, Axum, Tide, Warp, Yew, WebAssembly, Bevy, Fyrox, Piston, Ggez, Godot, Raylib, SFML.",
        more: true,
      },
      {
        name: "Go",
        text: "Go, gORM, Gin, Protobuf, gRPC, AWS, GCP, Docker, Redis, MongoDB, PostgreSQL.",
      },
      {
        name: "Unreal Engine",
        text: "Unreal Engine, C++, C, C#, Blueprints, UAT, UE4 Shader Graph, Unity URP HLSL, OpenGL ES.",
      },
      {
        name: "Node.js",
        text: "NestJS, NextJS, ExpressJS, MeteorJS, Koa, Electron, AWS, PostgreSQL, MongoDB, SailsJS, etc.",
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    items: [
      {
        name: "iOS",
        text: "Objective-C, Swift, MVP, MVVM, Clean Swift, SnapKit, GCD, Alamofire, URLSession, MapKit, CoreLocation, XCTest, CoreData.",
        more: true,
      },
      {
        name: "Android",
        text: "Java, Kotlin, MVP, MVVM, Clean Architecture, AAC, Dagger2, Hilt, RxJava 2, Coroutines, Retrofit, ViewBinding, JUnit, Mockito, SQLite.",
        more: true,
      },
      {
        name: "Flutter",
        text: "Bloc, Clean Architecture, Flutter, Dart Async, RxDart, Dart Streams, Navigator 2.0, GetIt, Mocktail, SQFlite.",
      },
      {
        name: "React Native",
        text: "React Native, React Navigation, Redux, Redux-Saga, TypeScript, StyleSheet, Firebase, Styled Components.",
      },
      {
        name: "Xamarin",
        text: "Xamarin.iOS, Xamarin.Android, Xamarin.Mac, Xamarin.Forms, Xamarin.UWP, Visual Studio, Electron, .NET Core, REST API.",
        more: true,
      },
      {
        name: ".NET MAUI",
        text: ".NET MAUI, .NET MAUI Blazor, Visual Studio, .NET Core, REST/SOAP API, SQLite, XAML.",
      },
    ],
  },
  {
    id: "clouds",
    label: "Clouds",
    items: [
      {
        name: "AWS",
        text: "Amazon EC2, S3, ECS, DynamoDB, RDS, AWS Lambda, ElastiCache, CloudSearch.",
        more: true,
      },
      {
        name: "Azure",
        text: "Azure Virtual Machines, Web Apps, Functions, Blob Storage, Notification Hub, Azure AI, IoT Hub, Event Hub, Tables, Queue, DevOps Pipelines, CDN, Application Insights, Kubernetes, SQL.",
        more: true,
      },
      {
        name: "GCP",
        text: "Google Compute Engine, App Engine, Kubernetes Engine, Cloud Functions, Cloud SQL, Cloud Storage, Datastore, Bigtable.",
        more: true,
      },
      {
        name: "DigitalOcean",
        text: "Docker, Kubernetes, Rancher, SaltStack, Puppet, Ansible, Droplets, Spaces, Volumes Block Storage.",
      },
      {
        name: "Private Clouds",
        text: "Terraform, Ansible, Chef, Kubernetes, OpenShift, PowerShell DSC and other scripting languages.",
      },
    ],
  },
  {
    id: "erp",
    label: "ERP & CRM",
    items: [
      {
        name: "SAP",
        text: "SAP ABAP 7.5+, SAP UI5, SAP Fiori, JavaScript, HTML, XML, JSON, SAP S/4HANA, HANA DB, AMDP, CDS Extractors, SAP FI, SAP SD, SAP RE, SAP SCM, SAP HCM, SAP BTP, SAP RAP, CAP, ADT Eclipse, SOAP, OData APIs, IDOC, ALV Grid, ALV Tree.",
        more: true,
      },
      {
        name: "MS Dynamics 365",
        text: "XrmToolBox, Level Up, Sitemap Editor, Azure, Power Apps, Power BI, etc.",
      },
      { name: "Odoo", text: "OdooRPC, Odoo Mobile Framework." },
      {
        name: "Salesforce",
        text: "Salesforce, Apex Code, Visualforce, Site.com, Customer 360 Platform, Lightning Web Components, REST/SOAP API.",
        more: true,
      },
    ],
  },
  {
    id: "others",
    label: "Others",
    items: [
      {
        name: "Embedded",
        text: "C, C++, Zephyr RTOS, FreeRTOS, eRTOS, Yocto, Buildroot, Altium Designer, Cadence Allegro, PCAD, KiCAD, Eagle, Xilinx, NVIDIA, VHDL, Verilog, etc.",
        more: true,
      },
      {
        name: "Mainframes",
        text: "TSO, SDSF, ISPF, MQ, IPCS, SCLM, XDC, RACF, SMF, SMPE, DMS, JCL, JES, CICS, SMS, VSAM, GDG, DASD, Tapes, etc.",
        more: true,
      },
      {
        name: "BI Tools",
        text: "Microsoft Power BI, Tableau, Qlik, Looker, Grafana, Apache Superset, etc.",
      },
      {
        name: "eCommerce Platforms",
        text: "Salesforce, Shopify, Magento, Oracle, PrestaShop, WooCommerce, BigCommerce, CS-Cart, OpenCart, Shopware, Drupal Commerce, Pimcore, Spryker, Squarespace, WIX, etc.",
        more: true,
      },
      {
        name: "CMS",
        text: "WordPress, Magento, Drupal, TYPO3, Concrete CMS, MODX, ExpressionEngine, Joomla, CraftCMS, October CMS, Bolt CMS, etc.",
        more: true,
      },
      {
        name: "And many more",
        text: "For a full list of our stack, visit the Technologies page or use the search function above.",
      },
    ],
  },
];

const TECH_ORDER = TECH.map((group) => group.id);

/* =========================================================
   LIVE SIMULATIONS
   ========================================================= */

/* Custom SaaS: an editor that types real code, then "passes the build" */
function SimCode() {
  const HOLD = 100;
  const [reduced] = useState(prefersReduced);
  const [file, setFile] = useState(0);
  const [chars, setChars] = useState(reduced ? Infinity : 0);

  const cur = CODE_FILES[file];
  const total = cur.lines.reduce(
    (n, l) => n + l.reduce((a, [, t]) => a + t.length, 0),
    0,
  );

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setChars((c) => c + 2);
    }, 40);
    return () => window.clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    if (chars >= total + HOLD) {
      setFile((f) => (f + 1) % CODE_FILES.length);
      setChars(0);
    }
  }, [chars, total, reduced]);

  const typed = Math.min(chars, total);
  const done = chars >= total;

  let left = typed;
  let curLine = 1;
  let curCol = 1;
  const rows = [];

  for (let li = 0; li < cur.lines.length; li++) {
    if (left <= 0 && li > 0) break;
    const out = [];
    let lineTyped = 0;
    for (const [cls, text] of cur.lines[li]) {
      if (left <= 0) break;
      const part = text.slice(0, left);
      left -= part.length;
      lineTyped += part.length;
      out.push(
        <span key={out.length} className={`tk-${cls}`}>
          {part}
        </span>,
      );
    }
    const isLast = left <= 0;
    curLine = li + 1;
    curCol = lineTyped + 1;
    rows.push(
      <div key={li} className="code-line">
        <i>{li + 1}</i>
        <code>
          {out}
          {isLast && !done && <b className="code-caret"></b>}
        </code>
      </div>,
    );
    if (isLast) break;
  }

  return (
    <div className="viz viz--sim sim-editor" aria-hidden="true">
      <div className="ed-bar">
        <span className="ed-dots">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span className="ed-tabs">
          {CODE_FILES.map((f, i) => (
            <span key={f.file} className={i === file ? "on" : ""}>
              {f.file}
            </span>
          ))}
        </span>
        <span className="ed-lang">{cur.lang}</span>
      </div>
      <div className="ed-code">{rows}</div>
      <div className="ed-status">
        <span className={done ? "ok" : "busy"}>
          {done
            ? `✓ Build passed · ${cur.tests}/${cur.tests} tests`
            : "● Writing code…"}
        </span>
        <span>
          Ln {curLine}, Col {curCol}
        </span>
      </div>
    </div>
  );
}

/* MVP: a 6-week sprint tracker that fills in as weeks pass */
function SimMvp({ m }) {
  const week = Math.min(6, (m.tick % 8) + 1);
  const launched = week === 6;

  return (
    <div className="viz viz--sim sim-mvp" aria-hidden="true">
      <div className="sim-top">
        <b>Launch in 6 weeks</b>
        <span className="sim-chip">{launched ? "Live" : `Week ${week}`}</span>
      </div>
      <div className="sim-weeks">
        {[1, 2, 3, 4, 5, 6].map((w) => (
          <i
            key={w}
            className={
              w < week ? "done" : w === week ? (launched ? "done" : "now") : ""
            }
          >
            W{w}
          </i>
        ))}
      </div>
      <ul className="sim-checks">
        {MVP_FEATURES.map(([name, after]) => (
          <li key={name} className={week > after ? "on" : ""}>
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* UI/UX: design tokens that recolour a live component preview */
function SimDesign({ m }) {
  const current = PALETTE[m.tick % PALETTE.length];

  return (
    <div
      className="viz viz--sim sim-design"
      style={{ "--c": current.c }}
      aria-hidden="true"
    >
      <div className="sim-top">
        <b>Design tokens</b>
        <span className="sim-chip">{current.n}</span>
      </div>
      <div className="sim-design__grid">
        <div className="sim-tokens">
          <span className="sim-tokens__label">Primary color</span>
          <div className="sim-swatches">
            {PALETTE.map((p) => (
              <i
                key={p.n}
                className={p.n === current.n ? "on" : ""}
                style={{ "--sw": p.c }}
              ></i>
            ))}
          </div>
          <code className="sim-hex">
            <Flash value={current.c} />
          </code>
          <div className="sim-type">
            <b>Aa</b>
            <span>Bricolage · 16/24</span>
          </div>
        </div>
        <div className="sim-preview">
          <span className="sim-preview__bar"></span>
          <span className="sim-preview__line"></span>
          <span className="sim-preview__line l2"></span>
          <span className="sim-preview__btn">Start free trial</span>
          <span className="sim-cursor"></span>
        </div>
      </div>
    </div>
  );
}

/* Cloud: instances scale out and in as traffic rises and falls */
function SimCloud({ m }) {
  const cpu = Math.round(52 + 38 * Math.sin(m.tick / 1.6));
  const nodes = clamp(Math.ceil(cpu / 20), 1, 5);
  const level = cpu < 50 ? "" : cpu < 75 ? "mid" : "high";
  const trend = cpu >= 75 ? "Scaling out" : cpu <= 30 ? "Scaling in" : "Stable";
  const region = ["AWS", "Azure", "Google Cloud"][m.tick % 3];

  return (
    <div className="viz viz--sim sim-cloud" aria-hidden="true">
      <div className="sim-top">
        <b>Auto-scaling</b>
        <span className="sim-chip">{trend}</span>
      </div>
      <div className="sim-cloud__grid">
        <div className="sim-load">
          <div className="sim-stat">
            <span>CPU load</span>
            <b>
              <Flash value={`${cpu}%`} />
            </b>
          </div>
          <div className="sim-meter">
            <i className={level} style={{ "--v": `${cpu}%` }}></i>
          </div>
          <div className="sim-stat">
            <span>Traffic</span>
            <b>{fmt.format(cpu * 38)} req/s</b>
          </div>
        </div>
        <div className="sim-nodes" title={`${nodes} instances`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <i key={n} className={n <= nodes ? "on" : ""}></i>
          ))}
        </div>
      </div>
      <div className="sim-tags">
        {["AWS", "Azure", "Google Cloud"].map((name) => (
          <span key={name} className={name === region ? "on" : ""}>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

/* API: a request console that streams calls and lights up the integration */
function SimApi({ m }) {
  const latencyOf = (t) => 22 + ((t * 37) % 41);
  const rows = [0, 1, 2].map((k) => {
    const t = m.tick - k;
    return { t, req: at(REQS, t) };
  });
  const activeService = rows[0].req.svc;

  return (
    <div className="viz viz--sim sim-api" aria-hidden="true">
      <div className="sim-top">
        <b>API requests</b>
        <span className="sim-live">
          <i className="live-dot"></i>Live
        </span>
      </div>
      <div className="sim-log">
        {rows.map(({ t, req }) => (
          <div key={t} className="sim-req">
            <b>{req.m}</b>
            <span>{req.p}</span>
            <em className={req.s >= 400 ? "warn" : ""}>{req.s}</em>
            <small>{latencyOf(t)} ms</small>
          </div>
        ))}
      </div>
      <div className="sim-tags">
        {API_TAGS.map((name) => (
          <span key={name} className={name === activeService ? "on" : ""}>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

/* Maintenance: uptime heartbeat + a feed of automated maintenance events */
function SimOps({ m }) {
  const events = [0, 1, 2].map((k) => ({
    t: m.tick - k,
    ev: at(OPS_EVENTS, m.tick - k),
  }));

  return (
    <div className="viz viz--sim sim-ops-viz" aria-hidden="true">
      <div className="sim-top">
        <b>System health</b>
        <span className="sim-live">
          <i className="live-dot"></i>All systems operational
        </span>
      </div>
      <div className="sim-ops">
        <div className="sim-uptime">
          <strong>99.98%</strong>
          <span>uptime · last 30 checks</span>
          <div className="sim-beats">
            {m.beats.map((b, i) => (
              <i key={i} className={b ? "warn" : ""}></i>
            ))}
          </div>
          <span>
            {fmt.format(m.tickets)} tickets resolved · avg. response 12 min
          </span>
        </div>
        <div className="sim-feed">
          {events.map(({ t, ev }) => (
            <div key={t} className={`sim-event ${ev.warn ? "warn" : ""}`}>
              <span>{ev.t}</span>
              <time>{ev.a}</time>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* FlowDesk: a sprint board where cards really move across columns */
function SimKanban({ m }) {
  const cards = KAN_CARDS.map((c) => {
    const t = (m.tick + c.o) % KAN_CYCLE;
    return {
      ...c,
      stage: Math.floor(t / KAN_STAGE),
      prog: (t % KAN_STAGE) / KAN_STAGE,
      since: t % KAN_STAGE,
    };
  });

  const last = cards.reduce((a, b) => (b.since < a.since ? b : a));
  const verb = ["added", "started", "shipped"][last.stage];
  const pct = Math.round(
    (cards.reduce(
      (s, c) =>
        s + (c.stage === 2 ? 1 : c.stage === 1 ? 0.2 + 0.6 * c.prog : 0),
      0,
    ) /
      cards.length) *
      100,
  );
  const online = 2 + (Math.floor(m.tick / 4) % 3);

  return (
    <div className="win win--sim win--kanban">
      <div className="sim-top">
        <small>FlowDesk · Sprint 14</small>
        <span className="sim-live">
          <i className="live-dot"></i>
          {online} online
        </span>
      </div>

      <div className="kb-board">
        {KAN_COLS.map((name, s) => {
          const list = cards.filter((c) => c.stage === s);
          return (
            <div key={name} className="kb-col">
              <div className="kb-col__head">
                <span>{name}</span>
                <b>{list.length}</b>
              </div>
              {list.map((c) => (
                <div
                  key={c.title}
                  className={`kb-card ${["", "is-doing", "is-done"][s]}`}
                >
                  <span className="kb-card__title">{c.title}</span>
                  {s === 1 && (
                    <span className="kb-bar">
                      <i style={{ "--w": `${20 + 60 * c.prog}%` }}></i>
                    </span>
                  )}
                  <span className="kb-card__meta">
                    <em className="kb-tag">{c.tag}</em>
                    <b className="kb-who">{c.who}</b>
                  </span>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <div className="kb-sprint">
        <span>Sprint progress</span>
        <span className="kb-track">
          <i style={{ "--w": `${pct}%` }}></i>
        </span>
        <b>{pct}%</b>
      </div>

      <div className="sim-feed">
        <div key={m.tick - last.since} className="sim-event">
          <span>{`${last.name} ${verb} “${last.title}”`}</span>
          <time>{ago(last.since)}</time>
        </div>
      </div>
    </div>
  );
}

/* PayLedger: live revenue, spark line and an invoice stream */
function SimPay({ m }) {
  const rows = [0, 1, 2].map((k) => {
    const t = m.tick - k;
    return { t, inv: at(INVOICES, t) };
  });

  return (
    <div className="win win--sim">
      <div className="sim-top">
        <small>Revenue</small>
        <span className="sim-live">
          <i className="live-dot"></i>Live
        </span>
      </div>
      <strong>
        <Flash value={`$${fmt.format(m.revenue)}`} />
      </strong>
      <div className="spark spark--sm" style={{ "--p": toPolygon(m.spark) }}>
        <span className="area area--line"></span>
        <span className="area area--fill"></span>
      </div>
      <div className="sim-invoices">
        {rows.map(({ t, inv }) => (
          <div key={t} className="sim-inv">
            <b>INV-{1040 + t}</b>
            <span>{inv.c}</span>
            <b>${inv.a}</b>
            <em className={`sim-pill ${inv.s}`}>
              {inv.s === "paid"
                ? "Paid"
                : inv.s === "pending"
                  ? "Pending"
                  : "Retrying"}
            </em>
          </div>
        ))}
      </div>
    </div>
  );
}

/* InsightHub: live visitors, retention ring and a conversion funnel */
function SimInsight({ m }) {
  return (
    <div className="win win--sim">
      <div className="sim-top">
        <small>Customer analytics</small>
        <span className="sim-live">
          <i className="live-dot"></i>
          <Flash value={fmt.format(m.visitors)} /> online
        </span>
      </div>
      <div className="sim-insight__body">
        <div className="sim-ring">
          <span className="donut" style={{ "--saas-pct": `${m.ret}%` }}></span>
          <span className="sim-ring__txt">
            <b>{Math.round(m.ret)}%</b>
            <small>retention</small>
          </span>
        </div>
        <ul className="sim-funnel">
          {m.funnel.map((v, i) => (
            <li key={FUNNEL_LABELS[i]}>
              <span>{FUNNEL_LABELS[i]}</span>
              <span className="track">
                <i style={{ "--w": `${v}%` }}></i>
              </span>
              <b>{v}%</b>
            </li>
          ))}
        </ul>
      </div>
      <div className="sim-feed">
        <div key={m.tick} className="sim-event">
          <span>{at(INSIGHT_EVENTS, m.tick)}</span>
          <time>just now</time>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   PAGE
   ========================================================= */

export default function SaasPage() {
  const [openTech, setOpenTech] = useState("frontend");
  const m = useLiveMetrics();

  const deployStage = Math.floor(m.tick / 2) % DEPLOY_STAGES.length;
  const deployBusy = deployStage < DEPLOY_STAGES.length - 1;
  const growth = (12.4 + ((m.mrr - INITIAL.mrr) / INITIAL.mrr) * 100).toFixed(1);
  const signBars = barsOf(m.sign);
  const histBars = barsOf(m.hist);

  /* live platform status */
  const avgRps = m.hist.reduce((a, b) => a + b, 0) / m.hist.length;
  const rpsDelta = ((m.rps - avgRps) / avgRps) * 100;
  const latWarn = m.latency > 60;
  const deployCycles = Math.floor((m.tick + 2) / 8);
  const sinceLive = deployCycles > 0 ? m.tick - (deployCycles * 8 - 2) : null;

  const statusItems = [
    {
      label: "Requests / sec",
      value: fmt.format(m.rps),
      bars: histBars,
      delta: `${rpsDelta >= 0 ? "▲" : "▼"} ${Math.abs(rpsDelta).toFixed(1)}%`,
      tone: rpsDelta >= 0 ? "good" : "warn",
      note: "vs. 5 min avg",
    },
    {
      label: "Avg. response",
      value: `${m.latency} ms`,
      bars: barsOf(m.latHist),
      delta: `p95 ${Math.round(m.latency * 1.6)} ms`,
      tone: latWarn ? "warn" : "good",
      note: latWarn ? "above target" : "within SLO",
      warn: latWarn,
    },
    {
      label: "Deployments today",
      value: String(INITIAL.deploys + deployCycles),
      steps: true,
      delta: deployBusy ? DEPLOY_STAGES[deployStage] : "Pipeline idle",
      tone: deployBusy ? "warn" : "good",
      note:
        sinceLive === null
          ? "last release 6 min ago"
          : `last release ${ago(sinceLive)}`,
    },
    {
      label: "Active tenants",
      value: fmt.format(m.tenants),
      bars: barsOf(m.tenHist),
      delta: `▲ ${m.tenants - INITIAL.tenants + 14} today`,
      tone: "good",
      note: "new accounts",
    },
  ];

  // Highlight the process step currently visible on screen.
  useEffect(() => {
    const steps = document.querySelectorAll(".log li");
    if (!steps.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          steps.forEach((step) => step.classList.remove("active"));
          entry.target.classList.add("active");
        });
      },
      { threshold: 0.6 },
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  // Technology accordion: keep one item open on desktop; allow closing on smaller screens.
  const handleTechClick = (tech) => {
    const isDesktop = window.matchMedia("(min-width: 1180px)").matches;
    setOpenTech((current) => {
      if (current === tech) return isDesktop ? current : "";
      return tech;
    });
  };

  const handleTechKeyDown = (event, tech) => {
    const currentIndex = TECH_ORDER.indexOf(tech);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % TECH_ORDER.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + TECH_ORDER.length) % TECH_ORDER.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TECH_ORDER.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    document.getElementById(`sp-${TECH_ORDER[nextIndex]}`)?.focus();
  };

  // Animated counters for the "Why choose us" facts.
  useEffect(() => {
    const counters = document.querySelectorAll(".facts dd");

    const animateCounter = (counter) => {
      const text = counter.textContent.trim();
      const target = parseFloat(text.replace(/[^\d.]/g, ""));
      const suffix = text.replace(/[\d.]/g, "");

      const duration = 1800;
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);

        // Smooth animation
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        const currentValue = Math.floor(target * easedProgress);

        counter.textContent = currentValue + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = text;
        }
      };

      requestAnimationFrame(updateCounter);
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );

    counters.forEach((counter) => observer.observe(counter));

    return () => observer.disconnect();
  }, []);

  // If the viewport changes to desktop while every stripe is closed, reopen the first.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1180px)");
    const handleMediaChange = (event) => {
      if (event.matches) {
        setOpenTech((current) => current || "frontend");
      }
    };
    media.addEventListener?.("change", handleMediaChange);
    return () => media.removeEventListener?.("change", handleMediaChange);
  }, []);

  return (
    <>
      <SEO />
      <main className="saas">
        {/* ===== HERO ===== */}
        <section className="hero" id="home">
          <div className="container hero__grid">
            <div className="hero__copy">
              <p className="pill">
                <span className="pill__dot"></span>
                Now booking new SaaS projects
              </p>
              <h1>
                We Build Powerful SaaS Applications That Scale Your Business.
              </h1>
              <p className="lead">
                We design, engineer and launch custom SaaS products, from first
                MVP to a secure, high-performance platform that grows with your
                customers.
              </p>
              <div className="hero__cta">
                <a href="#contact" className="btn btn--primary">
                  Start Your Project
                </a>
                <a href="#services" className="btn btn--ghost">
                  Explore Services
                </a>
              </div>
              <ul className="hero__proof">
                <li>
                  <strong>120+</strong>
                  products shipped
                </li>
                <li>
                  <strong>99.9%</strong>
                  average uptime
                </li>
                <li>
                  <strong>6 wks</strong>
                  typical MVP launch
                </li>
              </ul>
            </div>
            <div className="stage" aria-hidden="true">
              <div className="dash">
                <div className="dash__top">
                  <i></i>
                  <i></i>
                  <i></i>
                  <span>app.yourproduct.com/overview</span>
                  <em className="live">
                    <i></i>LIVE
                  </em>
                </div>
                <div className="dash__body">
                  <div className="dash__side">
                    <b></b>
                    <span className="on"></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="dash__main">
                    <div className="dash__head">
                      <div>
                        <small>Monthly recurring revenue</small>
                        <strong>
                          <Flash value={`$${fmt.format(m.mrr)}`} />
                        </strong>
                      </div>
                      <em>+{growth}%</em>
                    </div>
                    <div className="spark" style={{ "--p": toPolygon(m.spark) }}>
                      <span className="area area--line"></span>
                      <span className="area area--fill"></span>
                    </div>
                    <div className="tiles">
                      <div>
                        <small>Active users</small>
                        <strong>{fmt.format(m.users)}</strong>
                      </div>
                      <div>
                        <small>Trials</small>
                        <strong>{m.trials}</strong>
                      </div>
                      <div>
                        <small>Churn</small>
                        <strong>{m.churn.toFixed(1)}%</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="float float--a">
                <span
                  className="donut"
                  style={{ "--saas-pct": `${m.conv}%` }}
                ></span>
                <div>
                  <small>Trial to paid</small>
                  <strong>{Math.round(m.conv)}%</strong>
                </div>
              </div>
              <div className="float float--b">
                <span className={`tick ${deployBusy ? "tick--busy" : ""}`}></span>
                <div>
                  <small>Deployment</small>
                  <strong>{DEPLOY_STAGES[deployStage]}</strong>
                </div>
              </div>
              <div className="float float--c">
                <small>New signups today</small>
                <strong>+{m.signups}</strong>
                <span className="mini">
                  {signBars.map((h, i) => (
                    <i key={i} style={{ "--h": `${h}%` }}></i>
                  ))}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="trusted" aria-label="Trusted by">
          <marquee className="container">
            <ul>
              <li>Northwind</li>
              <li>Lumina</li>
              <li>Coreflow</li>
              <li>Helix</li>
              <li>Orbitly</li>
              <li>Stackwise</li>
            </ul>
          </marquee>
        </section>
        <div className="container n2">
          <p>Trusted by product teams</p>
        </div>

        {/* ===== LIVE PLATFORM STATUS ===== */}
        <section className="status" aria-label="Live platform status">
          <div className="container status__bar">
            <p className="status__title">
              <span className="live-dot" aria-hidden="true"></span>
              Live platform status
              <small className={latWarn ? "is-warn" : ""}>
                {latWarn
                  ? "Elevated latency · auto-scaling"
                  : "All systems operational"}
              </small>
            </p>
            <ul className="status__grid">
              {statusItems.map((item) => (
                <li
                  key={item.label}
                  className={`status__item ${item.warn ? "is-warn" : ""}`}
                >
                  <span className="status__label">{item.label}</span>
                  <span className="status__val">
                    <Flash value={item.value} />
                  </span>
                  <span className="status__sub">
                    <em className={item.tone}>{item.delta}</em>
                    {item.note}
                  </span>
                  {item.steps ? (
                    <span className="status__steps" aria-hidden="true">
                      {DEPLOY_STAGES.map((s, i) => (
                        <i
                          key={s}
                          className={
                            i < deployStage
                              ? "on"
                              : i === deployStage
                                ? deployBusy
                                  ? "busy"
                                  : "on"
                                : ""
                          }
                        ></i>
                      ))}
                    </span>
                  ) : (
                    <span className="status__bars" aria-hidden="true">
                      {item.bars.slice(-8).map((h, i) => (
                        <i key={i} style={{ "--h": `${h}%` }}></i>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== SERVICES ===== */}
        <section className="section" id="services">
          <div className="container split">
            <div className="split__head">
              <h2>Our SaaS Development Services</h2>
              <p>
                One team across strategy, design, engineering and support, so
                nothing gets lost between handoffs.
              </p>
              <a href="#contact" className="link">
                Discuss your project
              </a>
            </div>
            <div className="bento">
              <article className="tile tile--wide">
                <SimCode />
                <h3>Custom SaaS Development</h3>
                <p>
                  Full-stack products built around your workflows, users and
                  revenue model, with clean code your team can own.
                </p>
              </article>
              <article className="tile">
                <SimMvp m={m} />
                <h3>SaaS MVP Development</h3>
                <p>
                  Validate your idea with a focused first release in weeks, not
                  months.
                </p>
              </article>
              <article className="tile">
                <SimDesign m={m} />
                <h3>SaaS UI/UX Design</h3>
                <p>
                  Clear, conversion-focused interfaces that users understand on
                  day one.
                </p>
              </article>
              <article className="tile">
                <SimCloud m={m} />
                <h3>Cloud-Based Application Development</h3>
                <p>
                  Multi-tenant, auto-scaling architecture on AWS, Azure or
                  Google Cloud.
                </p>
              </article>
              <article className="tile">
                <SimApi m={m} />
                <h3>API Development & Integration</h3>
                <p>
                  Robust APIs plus integrations with payments, CRMs and
                  analytics tools.
                </p>
              </article>
              <article className="tile tile--wide">
                <SimOps m={m} />
                <h3>SaaS Maintenance & Support</h3>
                <p>
                  Monitoring, security updates and fast response, so your
                  product stays healthy while you focus on customers.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ===== WHY CHOOSE US ===== */}
        <section className="section section--light" id="why">
          <div className="container">
            <div className="head">
              <h2>Why Choose Our SaaS Development</h2>
              <p>
                Engineering you can trust, with clear communication from kickoff
                to launch and beyond.
              </p>
            </div>
            <dl className="facts">
              <div>
                <dt>Projects delivered</dt>
                <dd>120+</dd>
              </div>
              <div>
                <dt>Client satisfaction</dt>
                <dd>98%</dd>
              </div>
              <div>
                <dt>Years of experience</dt>
                <dd>10+</dd>
              </div>
              <div>
                <dt>Engineers and designers</dt>
                <dd>40+</dd>
              </div>
            </dl>
            <div className="points">
              {WHY.map((item) => (
                <article key={item.title}>
                  <div className="points__top">
                    <h3>{item.title}</h3>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {item.icon}
                    </svg>
                  </div>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TYPES OF SAAS APPLICATIONS ===== */}
        <section
          className="section saas-types-section"
          id="saas-types"
          aria-labelledby="saas-types-title"
        >
          <div className="container">
            <div className="head">
              <h2 id="saas-types-title">Types of SaaS Applications We Build</h2>
              <p>
                From customer management to payments, we design and develop SaaS
                platforms for the way your business works.
              </p>
            </div>

            <div className="saas-types-grid">
              {SAAS_TYPES.map((type) => (
                <article key={type.title} className="saas-types-card">
                  <div className="saas-types-top">
                    <h3>{type.title}</h3>
                    <span className="saas-types-icon">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        {type.icon}
                      </svg>
                    </span>
                  </div>
                  <p>{type.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PROCESS ===== */}
        <section className="section" id="process">
          <div className="container split">
            <div className="split__head">
              <h2>Our Development Process</h2>
              <p>
                Five stages, weekly demos and no surprises. You always know what
                shipped and what is next.
              </p>
            </div>
            <ol className="log">
              {PROCESS.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <span className="when">{item.when}</span>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== FEATURED PROJECTS ===== */}
        <section className="section section--light" id="work">
          <div className="container">
            <div className="head">
              <h2>Featured SaaS Projects</h2>
              <p>
                A few of the products we have designed and built from scratch.
              </p>
            </div>
            <div className="projects">
              <article className="proj proj--lead">
                <div className="pv" aria-hidden="true">
                  <SimKanban m={m} />
                </div>
                <div className="proj__body">
                  <h3>FlowDesk</h3>
                  <p>
                    A project management platform with real-time collaboration,
                    boards and automations for remote teams. Replaced three
                    separate tools and cut status meetings in half.
                  </p>
                  <ul className="tags">
                    <li>React</li>
                    <li>Node.js</li>
                    <li>PostgreSQL</li>
                  </ul>
                </div>
              </article>
              <article className="proj">
                <div className="pv" aria-hidden="true">
                  <SimPay m={m} />
                </div>
                <div className="proj__body">
                  <h3>PayLedger</h3>
                  <p>
                    A subscription billing and invoicing dashboard with revenue
                    analytics.
                  </p>
                  <ul className="tags">
                    <li>Next.js</li>
                    <li>Python</li>
                    <li>AWS</li>
                  </ul>
                </div>
              </article>
              <article className="proj">
                <div className="pv" aria-hidden="true">
                  <SimInsight m={m} />
                </div>
                <div className="proj__body">
                  <h3>InsightHub</h3>
                  <p>
                    A customer analytics suite that turns raw product data into
                    clear reports.
                  </p>
                  <ul className="tags">
                    <li>React</li>
                    <li>MongoDB</li>
                    <li>Docker</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ===== TECHNOLOGIES ===== */}
        <section className="ts" id="technologies" aria-labelledby="ts-title">
          <div className="ts__inner">
            <div className="ts__heading">
              <h2 id="ts-title">
                Technologies
                <span>.</span>
              </h2>
              <p className="ts__tag">All Technologies</p>
            </div>
            <p className="ts__hint">
              <span aria-hidden="true"></span>
              Select a category to open it
            </p>
            <div className="ts__acc">
              {TECH.map((group, index) => {
                const open = openTech === group.id;
                const number = String(index + 1).padStart(2, "0");
                const count = `${group.items.length} technologies`;

                return (
                  <div
                    key={group.id}
                    className={`ts__item ${open ? "is-open" : ""}`}
                  >
                    <h3 className="ts__h">
                      <button
                        type="button"
                        className="ts__spine"
                        id={`sp-${group.id}`}
                        aria-expanded={open}
                        onClick={() => handleTechClick(group.id)}
                        onKeyDown={(event) =>
                          handleTechKeyDown(event, group.id)
                        }
                        aria-controls={`bd-${group.id}`}
                      >
                        <span className="ts__no" aria-hidden="true">
                          {number}
                        </span>
                        <span className="ts__label">{group.label}</span>
                        <span className="ts__count">
                          <span className="sr-only">{count}</span>
                          <span aria-hidden="true">{group.items.length}</span>
                        </span>
                        <span className="ts__chev" aria-hidden="true"></span>
                      </button>
                    </h3>
                    <div
                      className="ts__body"
                      id={`bd-${group.id}`}
                      role="region"
                      hidden={!open}
                      aria-labelledby={`sp-${group.id}`}
                      tabIndex="0"
                    >
                      <div className="ts__bhead">
                        <div>
                          <p className="ts__title" aria-hidden="true">
                            {group.label}
                          </p>
                          <p className="ts__sub">{count}</p>
                        </div>
                        <span className="ts__mark" aria-hidden="true">
                          {number}
                        </span>
                      </div>
                      <div className="ts__grid">
                        {group.items.map((tech) => (
                          <article key={tech.name} className="ts__tech">
                            <h4>{tech.name}</h4>
                            <p>{tech.text}</p>
                            {tech.more && <small>+ others</small>}
                          </article>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===== FINAL CTA ===== */}
        <section className="cta" id="contact">
          <div className="container cta__grid">
            <h2>Ready to Build Your Next SaaS Product?</h2>
            <div>
              <p>
                Share your idea and our team will help you turn it into a
                scalable SaaS platform, from the first prototype to a live
                product with paying customers.
              </p>
              <a href="mailto:hello@nimbuslabs.com" className="btn btn--light">
                Book a Free Consultation
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}