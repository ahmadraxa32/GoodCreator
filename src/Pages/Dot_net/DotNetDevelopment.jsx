import React, { useEffect, useRef, useState } from "react";
import "./DotNetDevlopment.scss";

// Set to your real endpoint to send messages. Empty = preview mode.
const CONTACT_ENDPOINT = "";

const ICONS = {
  users: "M16 11a3 3 0 1 0 0-6M8 11a3 3 0 1 0 0-6m0 8c-3 0-5 1.5-5 4h10c0-2.5-2-4-5-4zm8 0c3 0 5 1.5 5 4h-3",
  plug: "M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0zm6 9v4",
  chart: "M4 20V10m6 10V4m6 16v-7m5 7H3",
  box: "M12 3l9 5v8l-9 5-9-5V8zm0 8l9-3m-9 3L3 8m9 3v10",
  file: "M6 3h8l4 4v14H6zm8 0v4h4M9 12h6m-6 4h6",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zm-3 9l2 2 4-4",
  cloud: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z",
  cpu: "M6 6h12v12H6zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4",
  code: "M8 7l-5 5 5 5m8-10l5 5-5 5M14 4l-4 16",
  check: "M5 12l5 5 9-10",
};
const Ic = ({ n }) => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[n]} /></svg>;
const Live = ({ items }) => <output className="live" aria-live="off" data-live={items} />;

const FLOW = [
  ["Development", "We turn requirements into clean, maintainable C# code with an architecture that grows with your business.", "Compiling…|Tests passing|Code review approved"],
  ["Deployment", "Automated pipelines release your application to Azure, on-premises or hybrid environments with minimal downtime.", "Building image…|Deploying to staging|Release live"],
  ["Improvement", "We monitor, optimize and extend the product so it keeps pace with your users and your goals.", "Watching response times|Query optimised|Feature queued"],
];
const CAPS = [
  ["users", "B2C and B2B Portals", "Customer and partner portals with secure accounts, ordering and self-service.", "Partner signed in|Order placed"],
  ["plug", "API and Web Services", "REST and SOAP services that connect your systems reliably.", "GET /orders 200|POST /sync 201"],
  ["users", "CRM Development", "Customer relationship tools shaped around your sales and support process.", "Lead assigned|Ticket resolved"],
  ["chart", "ERP Development", "Unified systems for finance, inventory, HR and operations.", "Stock updated|Invoice posted"],
  ["globe", "Content Management and Distribution", "Publish and distribute content across channels from one place.", "Draft saved|Published to web"],
  ["shield", "Extranet and Intranet Solutions", "Private networks for employees, partners and clients.", "Access verified|Role updated"],
  ["file", "Document and Process Management", "Digital workflows, approvals and document storage.", "Awaiting approval|Approved"],
  ["box", "Company Sites and Portals", "Fast, maintainable corporate websites and portals.", "Page cached|Health check OK"],
  ["code", "Line-of-Business Applications", "Custom applications for the tasks your business depends on.", "Job running|Job complete"],
];
const SERVICES = [
  ["Custom .NET Web Application Development", "Responsive, high-performance web applications built with ASP.NET Core.", ["ASP.NET Core and Blazor", "Secure, scalable architecture", "Third-party integrations"]],
  [".NET Integration & Migration", "Connect systems and move legacy software to current .NET versions safely.", ["Legacy to .NET migration", "Data and API integration", "Zero-surprise cutover plans"]],
  [".NET App Modernization", "Refresh aging applications for better speed, security and maintainability.", ["Code refactoring", "Cloud and microservice readiness", "UI and UX upgrades"]],
  [".NET Consultation & Project Analysis", "Expert review of your idea, codebase or architecture before you invest.", ["Technical audits", "Estimates and roadmaps", "Technology recommendations"]],
  ["Custom .NET Desktop Application Development", "Powerful Windows applications for internal and customer-facing use.", ["WPF and WinForms", "Offline-capable apps", "Hardware and device support"]],
  ["Custom .NET Mobile Application Development", "Cross-platform iOS and Android apps from a single codebase.", [".NET MAUI and Xamarin", "Native device features", "App store release support"]],
];
const STATS = [["Years of Expertise", 11, "+"], ["Projects Delivered", 91, "+"], [".NET Developers", 10, "+"], ["Senior or Middle-Level Developers", 85, "%"]];
const WHY = [
  ["code", ".NET Development Consulting", "Senior engineers help you choose the right architecture, tools and roadmap before a line of code is written.", "Reviewing architecture|Drafting roadmap"],
  ["users", "Staff Augmentation", "Add experienced .NET developers to your team quickly.", "Matching skills|Developer onboarding"],
  ["chart", "Agile Development Methodologies", "Short sprints, regular demos and room to change direction.", "Sprint in progress|Demo scheduled"],
  ["check", "Quality-Centric Approach", "Code reviews and automated and manual testing at every stage.", "Running tests…|All checks passed"],
  ["shield", "Support & Maintenance", "Updates, monitoring and fixes after release.", "Monitoring|Patch applied"],
  ["globe", "Transparent Procedure", "Clear scope, pricing and progress reports throughout.", "Report prepared|Scope confirmed"],
];
// [tab number, title, description]
const SOLUTIONS = [
  [0, ".NET Microservice Development", "Independent, resilient services that scale and deploy separately."],
  [0, ".NET Cloud Development", "Cloud-native applications for Azure and other major platforms."],
  [1, ".NET Machine Learning App Development", "Apps that predict, classify and automate using ML.NET and AI services."],
  [2, ".NET Internet of Things App Development", "Connected device software with real-time data and dashboards."],
];
const CODE = ["public class OrdersController", "{", "  [HttpGet]", "  public async Task<IActionResult> Get()", "  {", "    var data = await _svc.LoadAsync();", "    return Ok(data); // fast, secure, tested", "  }", "}"];
const FIELDS = [["name", "Name", "text"], ["company", "Company (optional)", "text"], ["email", "Email", "email"], ["phone", "Phone", "tel"], ["website", "Website (optional)", "url"], ["msg", "Message", "area"]];
const RULES = {
  name: (v) => (v.trim().length < 2 ? "Enter your name (at least 2 characters)." : ""),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email address, like name@company.com."),
  phone: (v) => (/^\d{6,14}$/.test(v.replace(/[\s\-().]/g, "")) ? "" : "Enter a phone number with 6 to 14 digits."),
  website: (v) => (!v.trim() || /^https?:\/\/[^\s.]+\.\S+$/.test(v.trim()) ? "" : "Enter a full address, like https://example.com."),
  msg: (v) => (v.trim().length < 10 ? "Tell us a little more (at least 10 characters)." : ""),
};
const EMPTY = { name: "", company: "", email: "", code: "+44", phone: "", website: "", msg: "" };

function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const check = (id, v) => RULES[id]?.(v) || "";
  const change = (id, v) => {
    setValues((s) => ({ ...s, [id]: v }));
    if (errors[id]) setErrors((s) => ({ ...s, [id]: check(id, v) }));
  };
  const submit = async (e) => {
    e.preventDefault();
    const found = Object.fromEntries(Object.keys(RULES).map((k) => [k, check(k, values[k])]));
    setErrors(found);
    setStatus("");
    const bad = Object.keys(found).find((k) => found[k]);
    if (bad) return e.target.elements[bad].focus();
    if (!CONTACT_ENDPOINT) return setStatus("Preview mode: your details are valid, but nothing was sent.");
    setBusy(true);
    try {
      const res = await fetch(CONTACT_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      if (!res.ok) throw new Error();
      setValues(EMPTY);
      setStatus("Message sent. We will be in touch.");
    } catch {
      setStatus("Message not sent. Please try again or email info@wellcreator.com.");
    }
    setBusy(false);
  };

  return (
    <form className="form" noValidate onSubmit={submit}>
      {FIELDS.map(([id, label, type]) => {
        const props = { id, name: id, value: values[id], "aria-invalid": !!errors[id], onChange: (e) => change(id, e.target.value), onBlur: () => setErrors((s) => ({ ...s, [id]: check(id, values[id]) })) };
        return (
          <div key={id} className={`f${type === "area" ? " f--full" : ""}${errors[id] ? " bad" : ""}`}>
            <label htmlFor={id}>{label}</label>
            {type === "area" ? <textarea {...props} /> : id === "phone" ? (
              <div className="phone-row">
                <select aria-label="Country code" value={values.code} onChange={(e) => change("code", e.target.value)}>
                  {["+44", "+92", "+1", "+971"].map((c) => <option key={c}>{c}</option>)}
                </select>
                <input type="tel" {...props} />
              </div>
            ) : <input type={type} {...props} />}
            <span className="err">{errors[id]}</span>
          </div>
        );
      })}
      <button className="btn f--full" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
      {status && <p className="ok f--full" role="status">{status}</p>}
    </form>
  );
}

const TABS = ["Microservices & Cloud", "Machine Learning", "Internet of Things"];
const SERVICES_MAP = ["Orders", "Payments", "Accounts", "Search"];
const LOGS = ["build: Orders.Api succeeded", "test: all checks passed", "push: image to registry", "deploy: rolling update", "health: 200 OK", "scale: instance added"];
const SAMPLES = [["Support ticket", "Billing", 94], ["Product photo", "Footwear", 89], ["Payment", "Looks normal", 97], ["Review text", "Positive", 91]];
const DEVICES = [["Cold room", 4, "°C"], ["Server rack", 22, "°C"], ["Warehouse", 48, "% RH"]];

function Solutions() {
  const [tab, setTab] = useState(0);
  const [t, setT] = useState(0);
  const hold = useRef(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => !document.hidden && setT((n) => n + 1), 1200);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (t && t % 7 === 0 && !hold.current) setTab((n) => (n + 1) % TABS.length);
  }, [t]);

  const bars = (seed) => (
    <div className="sol__bars" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => <i key={i} style={{ height: `${28 + (((i + t) * seed) % 68)}%` }} />)}
    </div>
  );
  const copy = SOLUTIONS.filter((x) => x[0] === tab);

  return (
    <div className="sol" onMouseEnter={() => (hold.current = true)} onMouseLeave={() => (hold.current = false)} onFocus={() => (hold.current = true)} onBlur={() => (hold.current = false)}>
      <div className="sol__tabs">
        {TABS.map((name, i) => <button type="button" key={name} aria-pressed={tab === i} onClick={() => setTab(i)}>{name}</button>)}
      </div>
      <div className="sol__panel" key={tab}>
        <div className="sol__copy">
          {copy.map(([, h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}
        </div>
        <div className="sol__screen">
          <div className="sol__top"><span>{TABS[tab]} console</span><em>Demo data</em></div>
          {tab === 0 && (
            <>
              <div className="sol__gateway">API gateway <b>{120 + ((t * 17) % 60)} req/s</b></div>
              <div className="sol__nodes">
                {SERVICES_MAP.map((n, i) => (
                  <div key={n} className={t % 4 === i ? "hot" : ""}>
                    <b>{n}</b>
                    <span>{[0, 1, 2, 3].map((k) => <i key={k} className={k < 2 + ((t % 4 === i) ? 2 : 0) ? "up" : ""} />)}</span>
                    <small>{t % 4 === i ? "Scaling out" : "Healthy"}</small>
                  </div>
                ))}
              </div>
              <ul className="sol__log">{[0, 1, 2].map((k) => <li key={k}>{LOGS[(t + k) % LOGS.length]}</li>)}</ul>
            </>
          )}
          {tab === 1 && (
            <>
              {SAMPLES.map(([item, label, score], i) => (
                <div key={item} className={`sol__predict${t % 4 === i ? " hot" : ""}`}>
                  <span>{item}</span><b>{label}</b>
                  <div><i style={{ width: `${t % 4 === i ? score : score - 18}%` }} /></div>
                  <em>{score}%</em>
                </div>
              ))}
              <small>Model confidence over recent runs</small>
              {bars(13)}
            </>
          )}
          {tab === 2 && (
            <>
              <div className="sol__dials">
                {DEVICES.map(([name, base, unit], i) => {
                  const v = base + ((t + i) % 3);
                  return <div key={name}><div className="sol__dial" style={{ "--v": `${30 + ((t * 7 + i * 23) % 50)}%` }}><b>{v}</b><small>{unit}</small></div><span>{name}</span></div>;
                })}
              </div>
              <small>Live sensor signal</small>
              {bars(29)}
              <p className="sol__alert">{t % 6 < 3 ? "All devices online" : "Cold room door opened, alert sent"}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function useTick(ms) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => !document.hidden && setN((x) => x + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return n;
}

function Capabilities() {
  const [active, setActive] = useState(0);
  const hold = useRef(false);
  const t = useTick(1300);
  useEffect(() => {
    if (t && t % 3 === 0 && !hold.current) setActive((n) => (n + 1) % CAPS.length);
  }, [t]);
  const [icon, title, text, events] = CAPS[active];
  const list = events.split("|");
  return (
    <div className="explorer" onMouseEnter={() => (hold.current = true)} onMouseLeave={() => (hold.current = false)} onFocus={() => (hold.current = true)} onBlur={() => (hold.current = false)}>
      <div className="explorer__list">
        {CAPS.map(([ic, name], i) => (
          <button type="button" key={name} aria-pressed={i === active} onClick={() => setActive(i)}><Ic n={ic} />{name}</button>
        ))}
      </div>
      <div className="explorer__view" key={active}>
        <Ic n={icon} />
        <h3>{title}</h3>
        <p>{text}</p>
        <div className="explorer__feed">
          <small>Activity (demo data)</small>
          {[0, 1, 2].map((k) => <div key={k}><i />{list[(t + k) % list.length]}<span>{k ? `${k * 4}s ago` : "now"}</span></div>)}
        </div>
      </div>
    </div>
  );
}

const ORDER_STEPS = ["Received", "Packed", "On the way", "Delivered"];

function MobileDemo() {
  const t = useTick(1600);
  const step = t % ORDER_STEPS.length;
  const id = 2041 + Math.floor(t / ORDER_STEPS.length);
  return (
    <div className="mobile" aria-hidden="true">
      <div className="device device--ios">
        <span className="device__island" />
        <div className="device__status"><b>9:41</b><span>5G ▮▮▮</span></div>
        <div className="device__screen">
          {step === 3 && <div className="push">Order #{id} delivered</div>}
          <h4>My Orders</h4>
          <div className="balance"><small>Today (demo)</small><b>£{1240 + (t % 20) * 18}</b></div>
          {[0, 1, 2].map((k) => (
            <div className="order" key={k}><span>#{id - k}</span><em className={k || step === 3 ? "done" : ""}>{k ? "Delivered" : ORDER_STEPS[step]}</em></div>
          ))}
          <nav><span className="on">Home</span><span>Orders</span><span>Profile</span></nav>
        </div>
      </div>
      <div className="device device--android">
        <span className="device__cam" />
        <div className="device__status"><b>9:41</b><span>▲ ▮</span></div>
        <div className="device__screen">
          <div className="appbar">Track order #{id}</div>
          <div className="map"><span className="map__road" /><span className="map__van" style={{ "--s": step }} /><span className="map__pin" /></div>
          <ol className="track">{ORDER_STEPS.map((x, i) => <li key={x} className={i <= step ? "done" : ""}>{x}</li>)}</ol>
        </div>
      </div>
      <p className="mobile__sync">One .NET MAUI codebase · both synced with your .NET API</p>
    </div>
  );
}

const Head = ({ title, text }) => <div className="sec__head"><h2>{title}</h2><p>{text}</p></div>;

export default function DotNetDevelopment() {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tick = 0;
    const run = () => {
      root.querySelectorAll("[data-live]").forEach((el, i) => {
        const list = el.dataset.live.split("|");
        el.textContent = list[(Math.floor((tick + i) / 2)) % list.length];
      });
      root.querySelectorAll("[data-cycle]").forEach((box) => {
        [...box.children].forEach((child, i) => child.classList.toggle("is-on", i === tick % box.children.length));
      });
      tick += 1;
    };
    run();
    const timer = reduce ? null : setInterval(() => !document.hidden && run(), 1800);

    const frames = [];
    const io = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      io.unobserve(target);
      const start = performance.now();
      const step = (now) => {
        const p = Math.max(0, Math.min((now - start) / 1500, 1));
        target.textContent = Math.round(target.dataset.count * (1 - (1 - p) ** 3));
        if (p < 1) frames.push(requestAnimationFrame(step));
      };
      if (!reduce) frames.push(requestAnimationFrame(step));
    }));
    root.querySelectorAll("[data-count]").forEach((el) => io.observe(el));

    return () => {
      clearInterval(timer);
      io.disconnect();
      frames.forEach(cancelAnimationFrame);
    };
  }, []);

  const jump = (id) => (e) => {
    e.preventDefault();
    pageRef.current.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="dotnet-page" ref={pageRef}>
      <main id="main">
        <section className="hero">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol><li><a href="/">Home</a></li><li><a href="/services">Services</a></li><li aria-current="page">.NET Development</li></ol>
              </nav>
              <h1>Top .NET Development Services</h1>
              <p className="lead">We design, build and maintain secure, scalable software on the Microsoft .NET platform, from customer portals and APIs to ERP systems and cloud-native services.</p>
              <div className="hero__actions">
                <a className="btn" href="#contact" onClick={jump("#contact")}>Start your project</a>
                <a className="btn btn--ghost" href="#services" onClick={jump("#services")}>Explore services</a>
              </div>
            </div>
            <div className="hero__art" aria-hidden="true">
              <div className="code">
                <div className="code__bar"><i></i><i></i><i></i><span>OrdersController.cs</span></div>
                <pre data-cycle>{CODE.map((line, i) => <code key={i}>{line}</code>)}</pre>
                <Live items="Azure ready · build running|Secure by design · scan clean|GET /orders 200 OK" />
              </div>
              <p className="demo">Activity indicators on this page are demo data.</p>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <Head title="Create High-Performance Solutions with .NET Development Service" text="Whether you need a new product or a better version of an existing one, we guide your .NET project through three connected stages." />
            <ol className="flow" data-cycle>
              {FLOW.map(([h, p, live], i) => <li key={h}><span className="flow__n">{i + 1}</span><h3>{h}</h3><p>{p}</p><Live items={live} /></li>)}
            </ol>
          </div>
        </section>

        <section className="sec sec--tint">
          <div className="wrap">
            <Head title=".NET Development Capabilities" text="Nine solution types our team delivers regularly." />
            <Capabilities />
          </div>
        </section>

        <section className="sec" id="services">
          <div className="wrap">
            <Head title=".NET Development Services" text="End-to-end services for every stage of your software lifecycle." />
            <div className="services">
              {SERVICES.map(([h, p, list], i) => (
                <article key={h}>
                  <span className="services__no">0{i + 1}</span>
                  <div><h3>{h}</h3><p>{p}</p></div>
                  <ul data-cycle>{list.map((x) => <li key={x}>{x}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Company statistics">
          <dl className="wrap" data-cycle>
            {STATS.map(([label, n, unit]) => <div key={label}><dt>{label}</dt><dd><span data-count={n}>{n}</span>{unit}</dd></div>)}
          </dl>
        </section>

        <section className="sec">
          <div className="wrap">
            <Head title="Why Choose Wellcreator" text="A delivery partner that is open about process, careful about quality and around after launch." />
            <ul className="why__list" data-cycle>
              {WHY.map(([icon, h, p, live]) => <li key={h}><Ic n={icon} /><h3>{h}</h3><p>{p}</p><Live items={live} /></li>)}
            </ul>
          </div>
        </section>

        <section className="sec sec--navy">
          <div className="wrap">
            <Head title=".NET Development Solutions" text="Modern architectures built on the .NET ecosystem." />
            <Solutions />
          </div>
        </section>

        <section className="sec">
          <div className="wrap hl">
            <div>
              <h2>Need a Mobile App Built on .NET?</h2>
              <p>Reach users on iOS and Android with one shared codebase. Our team plans, designs, builds and launches mobile applications that feel native and integrate with your existing .NET systems.</p>
              <a className="btn" href="#contact" onClick={jump("#contact")}>Discuss your app</a>
            </div>
            <MobileDemo />
          </div>
        </section>

        {/* <section className="sec sec--tint" id="contact">
          <div className="wrap contact">
            <div className="contact__info">
              <h2>Tell us about your project</h2>
              <p>Share what you need and we will get back to you.</p>
              <ul>
                <li><a href="tel:+447354473871">+44 7354 473871</a></li>
                <li><a href="mailto:info@wellcreator.com">info@wellcreator.com</a></li>
                <li>London: 93 Bennetts Castle Lane, Dagenham, England, RM8 3YB</li>
                <li>Lahore: Office # 1 G-Floor Building #43, Street # 9 Shama Road</li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </section> */}
      </main>
    </div>
  );
}