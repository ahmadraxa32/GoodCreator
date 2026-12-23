import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngular, faJs, faHtml5, faCss3Alt } from "@fortawesome/free-brands-svg-icons";
import {
  LayoutDashboard, Users, CalendarCheck, Wallet, Bell, Fingerprint, CheckCircle2, UserPlus, Search,
  FolderKanban, ReceiptText, Calculator, FileSignature, Magnet, CreditCard, Banknote, LifeBuoy, BookOpenCheck,
  ListChecks, Handshake, ClipboardList, CalendarDays, Newspaper, Target, SlidersHorizontal, ChartNoAxesCombined,
  ChartPie, Lightbulb, PenTool, Workflow, ShieldCheck, DatabaseBackup, Headset, CircleHelp, BookText, Ticket, ArrowRight,
} from "lucide-react";
import { Helmet } from "react-helmet";
import "./HRM.scss";

const TITLE = "HRM Software | Employee Management, Attendance & Payroll - WellCreator";
const DESC = "Manage employees, attendance, leave, payroll and performance with WellCreator HRM software. Simplify workforce management with an integrated HR solution.";
const URL = "https://wellcreator.com/hrm";
const OG = "https://wellcreator.com/logo192.png";

const SEO = () => (
  <Helmet>
    <title>{TITLE}</title>
    <meta name="title" content={TITLE} />
    <meta name="description" content={DESC} />
    <meta name="keywords" content="HRM software, attendance, payroll, leave management, WellCreator" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href={URL} />
    <meta property="og:title" content={TITLE} />
    <meta property="og:description" content={DESC} />
    <meta property="og:url" content={URL} />
    <meta property="og:image" content={OG} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={TITLE} />
    <meta name="twitter:description" content={DESC} />
    <meta name="twitter:image" content={OG} />
    <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet" />
    <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "WellCreator HRM", applicationCategory: "BusinessApplication", operatingSystem: "Web", description: DESC, url: URL })}</script>
  </Helmet>
);

function useTick(ms) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setN((v) => v + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return n;
}

const STAFF = [
  ["WC-101", "Ahmad Khan", "Engineering", "Developer", "Present", 120000],
  ["WC-102", "Sara Ahmed", "HR", "HR Officer", "Late", 85000],
  ["WC-103", "Ali Raza", "Sales", "Executive", "Present", 70000],
  ["WC-104", "Hina Malik", "Marketing", "Designer", "Present", 90000],
  ["WC-105", "Usman Tariq", "Operations", "Coordinator", "On Leave", 65000],
];
const DEPTS = [["Engineering", 92], ["Sales", 58], ["Operations", 46], ["Marketing", 34], ["HR", 18]];
const pkr = (n) => "PKR " + n.toLocaleString("en-PK");

const Badge = ({ s }) => <span className={"badge-s " + s.toLowerCase().replace(" ", "-")}>{s}</span>;
const Stats = () => {
  const t = useTick(2200);
  return (
  <div className="sim-stats">
    {[["Total Employees", 248, Users], ["Present Today", 214 + (t % 5), CheckCircle2], ["On Leave", 20 - (t % 5), CalendarCheck], ["Pending Requests", "0" + (5 + (t % 4)), Bell]].map(([l, v, I]) => (
      <div key={l}><I size={18} className="ico" /><b>{v}</b><small>{l}</small></div>
    ))}
  </div>
  );
};
const Bars = ({ data }) => {
  const t = useTick(1500);
  return (
  <div className="sim-bars">
    {data.map((_, i) => <span key={i} style={{ height: data[(i + t) % data.length] + "%" }} />)}
  </div>
  );
};
const Depts = () => {
  const t = useTick(1700);
  return DEPTS.map(([d, v], i) => {
    const n = v - ((t + i) % 4) * 3;
    return (
  <div className="sim-dept" key={d}><span>{d}</span><i><em style={{ width: n + "%" }} /></i><b>{n}</b></div>
    );
  });
};

const FEED = ["Ahmad checked in", "Sara requested leave", "Payroll completed", "Bilal onboarded", "Review scheduled", "Task completed"];

const HeroDash = () => {
  const t = useTick(2000);
  return (
  <div className="hero-dash" aria-label="Demo HR dashboard">
    <div className="monitor">
      <div className="monitor-top"><strong>WellCreator HRM</strong><span>Demo data</span></div>
      <Stats />
      <div className="sim-grid">
        <div className="panel"><h6>Attendance this week</h6><Bars data={[82, 88, 79, 92, 87, 54]} /></div>
        <div className="panel"><h6>Departments</h6><Depts /></div>
      </div>
      <div className="panel mt">Payroll summary: <b>{pkr(18450000)}</b> · Activity: <span className="pop" key={t}>{FEED[t % FEED.length]}</span></div>
    </div>
    <div className="stand" />
    {[[Fingerprint, "Ahmad checked in"], [UserPlus, "New employee added"], [CalendarCheck, "Leave approved"], [Wallet, "Payroll processed"]].map(([I, t], i) => (
      <div className={"float f" + i} key={t}><I size={16} />{t}</div>
    ))}
  </div>
  );
};

const NAV = [["Overview", LayoutDashboard], ["Employees", Users], ["Leave", CalendarCheck], ["Payroll", Wallet]];
const STAGES = ["Calculating", "Validating", "Processing", "Completed"];

function CommandCenter() {
  const [picked, setTab] = useState(null);
  const t = useTick(3500);
  const tab = picked || NAV[Math.floor(t / 2) % NAV.length][0];
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("All");
  const [leaves, setLeaves] = useState([
    { id: 1, name: "Sara Ahmed", type: "Sick", dates: "Jan 4–5", days: 2, status: "Pending" },
    { id: 2, name: "Ali Raza", type: "Annual", dates: "Jan 11–15", days: 5, status: "Pending" },
    { id: 3, name: "Usman Tariq", type: "Casual", dates: "Dec 23", days: 1, status: "Approved" },
  ]);
  const [slip, setSlip] = useState(null);
  const stage = STAGES[useTick(1800) % STAGES.length];
  useEffect(() => {
    if (picked || !t) return;
    setLeaves((l) => l.map((x, i) => (i === t % l.length ? { ...x, status: ["Pending", "Approved", "Rejected"][t % 3] } : x)));
  }, [t, picked]);
  const decide = (id, status) => setLeaves((l) => l.map((x) => (x.id === id ? { ...x, status } : x)));
  const rows = STAFF.filter((s) => (dept === "All" || s[2] === dept) && (s[1] + s[0]).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="command" id="hrm-demo">
      <aside>
        {NAV.map(([n, I]) => (
          <button key={n} className={tab === n ? "active" : ""} aria-pressed={tab === n} onClick={() => setTab(n)}><I size={17} />{n}</button>
        ))}
      </aside>
      <div className="command-main">
        <div className="command-top">
          <strong>{tab}</strong><span>{new Date().toLocaleDateString("en-GB")} · Demo data</span>
        </div>
        {tab === "Overview" && (<>
          <Stats />
          <div className="sim-grid">
            <div className="panel"><h6>Employee growth</h6><Bars data={[48, 55, 61, 70, 78, 90]} /></div>
            <div className="panel"><h6>Departments</h6><Depts /></div>
            <div className="panel"><h6>Upcoming birthdays</h6><p>Hina Malik · Dec 28</p><p>Ali Raza · Jan 3</p></div>
            <div className="panel"><h6>Recent activity</h6>{[0, 1, 2].map((i) => <p className="pop" key={t + i}>{FEED[(t + i) % FEED.length]}</p>)}</div>
          </div>
        </>)}
        {tab === "Employees" && (<>
          <Stats />
          <div className="filters">
            <label><Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or ID" aria-label="Search employees" /></label>
            <select value={dept} onChange={(e) => setDept(e.target.value)} aria-label="Department">
              {["All", ...DEPTS.map((d) => d[0])].map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="table-wrap"><table>
            <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Position</th><th>Status</th></tr></thead>
            <tbody>
              {rows.map((s, i) => <tr key={s[0]} className={i === t % rows.length ? "hit" : ""}><td>{s[0]}</td><td>{s[1]}</td><td>{s[2]}</td><td>{s[3]}</td><td><Badge s={s[4]} /></td></tr>)}
              {!rows.length && <tr><td colSpan="5">No employees match your search.</td></tr>}
            </tbody>
          </table></div>
        </>)}
        {tab === "Leave" && (<>
          <p className="flow">Employee request <ArrowRight size={14} /> Manager review <ArrowRight size={14} /> Decision · Balance: Annual 12, Sick 6, Casual 4</p>
          {leaves.map((l) => (
            <div className="leave" key={l.id}>
              <span><b>{l.name}</b><small>{l.type} · {l.dates} · {l.days} day(s)</small></span>
              <Badge s={l.status} />
              {l.status === "Pending" && <span><button onClick={() => decide(l.id, "Approved")}>Approve</button><button onClick={() => decide(l.id, "Rejected")}>Reject</button></span>}
            </div>
          ))}
        </>)}
        {tab === "Payroll" && (<>
          <div className="filters">{STAGES.map((s) => <span key={s} className={s === stage ? "on" : ""}>{s}</span>)}</div>
          <div className="table-wrap"><table>
            <thead><tr><th>Employee</th><th>Basic</th><th>Net</th><th>Payslip</th></tr></thead>
            <tbody>{STAFF.map((s) => <tr key={s[0]}><td>{s[1]}</td><td>{pkr(s[5])}</td><td>{pkr(s[5] + 8000 - 3000)}</td><td><button onClick={() => setSlip(s)}>View</button></td></tr>)}</tbody>
          </table></div>
          {slip && (
            <div className="payslip">
              <h6>WellCreator · Sample payslip</h6>
              {[["Employee", slip[1]], ["ID", slip[0]], ["Designation", slip[3]], ["Basic", pkr(slip[5])], ["Allowances", pkr(8000)], ["Deductions", pkr(3000)], ["Net payable", pkr(slip[5] + 5000)], ["Status", "Paid (demo)"]].map(([k, v]) => <p key={k}><span>{k}</span><b>{v}</b></p>)}
              <button onClick={() => setSlip(null)}>Close</button>
            </div>
          )}
        </>)}
      </div>
    </div>
  );
}

const SCANS = ["Ready to scan", "Scanning…", "Employee verified", "Check-in recorded"];
const LOG = [["Ahmad Khan", "09:02 AM", "Present"], ["Sara Ahmed", "09:15 AM", "Late"], ["Ali Raza", "08:45 AM", "Present"], ["Hina Malik", "09:05 AM", "Present"]];

function Biometric() {
  const t = useTick(1600);
  const step = t % 4;
  const who = LOG[Math.floor(t / 4) % LOG.length];
  return (
    <div className="bio">
      <div className={"terminal s" + step}>
        <div className="screen"><small className="block">Demo terminal</small><b className="block">{SCANS[step]}</b><span className="block">{step >= 2 ? who[0] : "Place your finger"}</span></div>
        <div className="scanner">{step >= 2 ? <CheckCircle2 size={58} /> : <Fingerprint size={58} />}</div>
      </div>
      <div className="panel">
        <h6>Today's attendance · 87% · 3 present, 1 late</h6>
        <div className="table-wrap"><table>
          <thead><tr><th>Employee</th><th>Check-in</th><th>Status</th></tr></thead>
          <tbody>{LOG.map((r) => <tr key={r[0]} className={step === 3 && r === who ? "hit" : ""}><td>{r[0]}</td><td>{r[1]}</td><td><Badge s={r[2]} /></td></tr>)}</tbody>
        </table></div>
      </div>
    </div>
  );
}

const TEAM = [
  ["Ahmad Khan", "Developer", 120000, 12000, 4500, 92], ["Sara Ahmed", "HR Officer", 85000, 8000, 3000, 88],
  ["Ali Raza", "Sales Executive", 70000, 9500, 2500, 81], ["Hina Malik", "Designer", 90000, 7000, 3200, 95],
  ["Usman Tariq", "Coordinator", 65000, 6000, 2000, 76], ["Bilal Hassan", "QA Engineer", 95000, 8500, 3500, 84],
];
const STATE = ["Working", "Meeting", "Working", "Break", "Working", "Remote"];
const initials = (n) => n.split(" ").map((w) => w[0]).join("");
const Person = ({ name, role }) => <div className="person"><i>{initials(name)}</i><span><b>{name}</b><small>{role}</small></span></div>;
const Window = ({ title, children }) => (
  <div className="window">
    <div className="win-bar"><i /><i /><i /><b>{title}</b><span className="live">Simulation</span></div>
    <div className="win-body">{children}</div>
  </div>
);

function Workforce() {
  const t = useTick(1500);
  return (
    <Window title="Live Workforce Monitor">
      <div className="split">
        <div className="table-wrap"><table className="pro">
          <thead><tr><th>Employee</th><th>Status</th><th>Shift progress</th><th>Hours</th></tr></thead>
          <tbody>{TEAM.map(([n, r], i) => {
            const st = STATE[(i + Math.floor((t + i) / 4)) % STATE.length];
            const pct = 25 + ((t * 2 + i * 13) % 72);
            return (
              <tr key={n} className={t % TEAM.length === i ? "hit" : ""}>
                <td><Person name={n} role={r} /></td>
                <td><span className={"state " + st.toLowerCase()}>{st}</span></td>
                <td><div className="meter"><em style={{ width: pct + "%" }} /></div></td>
                <td>{(pct * 0.09).toFixed(1)}h</td>
              </tr>
            );
          })}</tbody>
        </table></div>
        <div className="feed">
          <h6><Bell size={16} /> Activity stream · {new Date().toLocaleTimeString("en-GB")}</h6>
          {[0, 1, 2, 3, 4].map((i) => {
            const k = t + 5 - i;
            return <div className="pop" key={k}><i>{initials(TEAM[k % TEAM.length][0])}</i><span><b>{TEAM[k % TEAM.length][0]}</b><small>{["clocked in", "started a break", "completed a task", "requested leave", "joined a review"][k % 5]}</small></span></div>;
          })}
        </div>
      </div>
    </Window>
  );
}

function PayrollRun() {
  const step = useTick(1200) % (TEAM.length + 3);
  const net = (e) => e[2] + e[3] - e[4];
  const paid = TEAM.slice(0, step).reduce((a, e) => a + net(e), 0);
  const total = TEAM.reduce((a, e) => a + net(e), 0);
  return (
    <Window title="Monthly Payroll Run">
      <div className="kpis">
        <div><small>Net payroll</small><b>{pkr(total)}</b></div>
        <div><small>Disbursed (demo)</small><b>{pkr(paid)}</b></div>
        <div><small>Processed</small><b>{Math.min(step, TEAM.length)} / {TEAM.length}</b></div>
      </div>
      <div className="meter big"><em style={{ width: (paid / total) * 100 + "%" }} /></div>
      <div className="table-wrap"><table className="pro">
        <thead><tr><th>Employee</th><th>Basic</th><th>Allowances</th><th>Deductions</th><th>Net payable</th><th>Status</th></tr></thead>
        <tbody>{TEAM.map((e, i) => {
          const st = i < step ? "Paid" : i === step ? "Processing" : "Queued";
          return (
            <tr key={e[0]} className={i === step ? "hit" : ""}>
              <td><Person name={e[0]} role={e[1]} /></td><td>{pkr(e[2])}</td><td className="plus">+ {pkr(e[3])}</td><td className="minus">- {pkr(e[4])}</td><td><b>{pkr(net(e))}</b></td>
              <td><span className={"state " + st.toLowerCase()}>{st}</span></td>
            </tr>
          );
        })}</tbody>
      </table></div>
    </Window>
  );
}

function Analytics() {
  const t = useTick(2000);
  const series = Array.from({ length: 12 }, (_, i) => 45 + ((i + t) * 17) % 40 + i);
  const points = series.map((v, i) => i * 50 + "," + (110 - v)).join(" ");
  const ranked = TEAM.map((e, i) => [e[0], e[1], e[5] - ((t + i) % 4) * 2]).sort((a, b) => b[2] - a[2]);
  return (
    <Window title="Performance Analytics">
      <div className="rings">
        {[["Goal completion", 78], ["Attendance", 87], ["Reviews done", 64]].map(([l, v], i) => {
          const n = v + ((t + i) % 5);
          return <div key={l}><div className="ring" style={{ "--p": n + "%" }}><b>{n}%</b></div><small>{l}</small></div>;
        })}
      </div>
      <div className="split">
        <div className="chart">
          <h6>Productivity trend</h6>
          <svg viewBox="0 0 550 120" preserveAspectRatio="none" role="img" aria-label="Demo productivity trend">
            <polygon points={"0,120 " + points + " 550,120"} />
            <polyline points={points} />
          </svg>
        </div>
        <div className="table-wrap"><table className="pro">
          <thead><tr><th>Rank</th><th>Employee</th><th>Score</th></tr></thead>
          <tbody>{ranked.map(([n, r, v], i) => <tr key={n}><td>#{i + 1}</td><td><Person name={n} role={r} /></td><td><b>{v}</b></td></tr>)}</tbody>
        </table></div>
      </div>
    </Window>
  );
}

const FEATURES = [
  [FolderKanban, "Project Management Tool", "Manage and invoice projects with the powerful project management feature. Track expenses and time spent on tasks and bill your customers. Ability to assign multiple staff members on task and track time logged by assigned project member."],
  [ReceiptText, "One Click Invoice Creation", "Build professional and great looking invoices. Attach files and send directly to your clients including the invoice PDF. Invoice with different tax based on item. Create recurring invoices which will be regenerated automatically based on your setup (every 1 to 12 months)."],
  [Calculator, "Create Estimates", "Create an estimate within a minute. Send it to your customers and wait for them to accept. Ability to auto convert the estimate to an invoice after the customer accepts. Your customers can view and act on the estimate even without login."],
  [FileSignature, "Create Good Looking Proposals", "Create good looking proposals and impress your potential clients or customers. Include images, tables and YouTube videos with the powerful editor. Proposal comments allow further discussion with the customer."],
  [Magnet, "Leads Management", "With the simple Kanban you can keep track of leads and easily follow their progress. Attach files, convert lead to customer, auto import leads from email, create proposals, leave notes."],
  [CreditCard, "Record Expenses", "Record company expenses. Set up a recurring expense and it will automatically be created after the specified period (days, weeks, months or years). Ability to set expenses billable to customers or projects."],
  [Banknote, "Record Payments", "Record and receive payments in different currencies. Customers can pay you via PayPal and Stripe. Auto generated PDF after each recorded payment."],
  [LifeBuoy, "Awesome Support System", "Great support ticket system with autoresponse. Private ticket staff notes, ticket assignments, attachments, predefined ticket replies, knowledge base links, ticket priorities and statuses."],
  [BookOpenCheck, "Knowledge Base for Customers and Staff Members", "Add knowledge base articles from a text editor. “Did you find this article useful?” vote included in clients area."],
  [ListChecks, "Built In Staff Tasks", "Assign tasks to multiple employees, add task followers, task comments and task attachments."],
  [Handshake, "Manage Contracts", "Use the contracts feature to lock in current and future sales. Create PDF documents in a minute and send them to your customers via the built-in contracts feature. Ability to send customer reminders before contract expiry."],
  [ClipboardList, "Send Surveys to Leads and Customers", "Create surveys and impress your customers. Add your questions and improve your company productivity. Send surveys to leads, customers, staff members and manually created mail lists."],
  [CalendarDays, "Detailed Calendar", "Have a clear view of all your company events, invoice expiry dates, contract expiration, estimate expiration and task finish dates."],
  [Newspaper, "Company Newsfeed", "Share great company events, upload documents, easy employee communications."],
  [Target, "Goals Tracking", "Set up goals and track achievements. Notify staff members about failure or achievement. Track everything."],
  [SlidersHorizontal, "Create Additional Custom Fields", "Custom fields are available for most of the important features. You can add custom fields to PDF invoices, estimates and more."],
  [ChartNoAxesCombined, "Simple Reports For Quick Overview", "Sales item reports, total income reports, reports by customer, custom date picker, lead conversions and knowledge base article feedback (improve text based on votes)."],
  [ChartPie, "Survey Reports", "Generate powerful survey reports."],
];

const PROCESS = [
  [Lightbulb, "Discovery and Strategizing", "The consultation starts by identifying your needs and suggesting the solutions to implement in your HRM difficulties. According to your needs, we determine system requirements, recruit people, plan the project, and evaluate possible issues."],
  [PenTool, "Design and Development", "Developers build an HRM system for your company based on the description of the design. The objective is to combine existing features, adapt ready-made features or create the application modules from scratch based on your needs."],
  [Workflow, "Integrations", "We integrate your HRM solution with existing business workflows to ensure seamless data flow and synchronization. Our engineers can also incorporate third-party services to enhance the system's functionality and design."],
  [ShieldCheck, "Quality Assurance", "Our QA team rigorously tests the final product against predefined standards, identifying and resolving inefficiencies. We perform comprehensive testing to ensure all aspects of your software meet high-quality benchmarks."],
  [DatabaseBackup, "Data Migration", "We transfer essential data from legacy systems and spreadsheets to provide a complete and accurate picture. Our developers devise a migration strategy to prevent data loss and minimize disruption to your business operations."],
  [Headset, "Support", "Post-deployment, our team provides ongoing support, including regular updates, performance optimization, and security patches. We also fine-tune the solution to ensure it continues to meet your company's evolving needs."],
];

const HELP = [
  [CircleHelp, "FAQ", "Having some doubts? Check frequently asked questions for Wellcreator HRM.", "Browse FAQ"],
  [BookText, "DOCUMENTATION", "Read the documentation and get to know Wellcreator HRM.", "Browse Documentation"],
  [Ticket, "Support", "Use our dedicated support area to get support after purchasing.", "Get Support"],
];

const TOOLS = [
  ["Angular", <FontAwesomeIcon icon={faAngular} color="#c4244f" />],
  ["AWS", <img src="../../asessts/images/logo/Aws.svg" alt="" />],
  ["HTML", <FontAwesomeIcon icon={faHtml5} color="#ee5e11" />],
  ["CSS", <FontAwesomeIcon icon={faCss3Alt} color="#2862c8" />],
  ["Java", <img src="../../asessts/images/logo/java.svg" alt="" />],
  ["JavaScript", <FontAwesomeIcon icon={faJs} color="#e5a832" />],
];

const STEPS = ["Personal Information", "Document Verification", "Department Assignment", "Account Setup", "Onboarding Complete"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const KINDS = { M: "Morning", E: "Evening", N: "Night", O: "Off" };
const ROSTER = [["Ahmad Khan", "Engineering", "MMEEMOO"], ["Sara Ahmed", "HR", "EEMOMMO"], ["Ali Raza", "Sales", "NNMMEOO"], ["Hina Malik", "Marketing", "OMNNMEO"], ["Usman Tariq", "Operations", "MOEMNNE"]];
const PREVIEW = [["How is leave approved?", "Where are payslips?", "Can I edit shifts?"], ["Getting started", "Attendance setup", "Payroll guide"], ["Ticket received", "Agent assigned", "Reply sent"]];

function Onboarding() {
  const done = useTick(2000) % STEPS.length;
  return (
    <div className="onboard">
      <p><b>Demo employee:</b> Bilal Hassan · Engineering · Manager: Ahmad Khan</p>
      <ol>{STEPS.map((s, i) => <li key={s} className={i <= done ? "on" : ""}><b>0{i + 1}</b>{s}</li>)}</ol>
      <progress value={done + 1} max={STEPS.length} aria-label="Onboarding progress" />
    </div>
  );
}

function Schedule() {
  const [picked, setDay] = useState(null);
  const t = useTick(2500);
  const day = picked ?? t % 7;
  const count = (k) => ROSTER.filter((r) => r[2][day] === k).length;
  return (
    <div className="schedule">
      <div className="sch-top">
        <b>Week roster · {DAYS[day]}</b>
        {picked === null ? <span className="live">Auto preview</span> : <button onClick={() => setDay(null)}>Resume auto</button>}
      </div>
      <div className="cover">
        {Object.entries(KINDS).filter(([k]) => k !== "O").map(([k, n]) => (
          <div key={k} className={"k" + k}><span>{n}</span><b>{count(k)}</b><i><em style={{ width: (count(k) / ROSTER.length) * 100 + "%" }} /></i></div>
        ))}
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Employee</th>{DAYS.map((d, i) => <th key={d}><button className={i === day ? "active" : ""} aria-pressed={i === day} onClick={() => setDay(i)}>{d}</button></th>)}</tr></thead>
          <tbody>
            {ROSTER.map(([name, dept, week]) => (
              <tr key={name}>
                <td><span className="avatar">{name.split(" ").map((w) => w[0]).join("")}</span><span><b>{name}</b><small>{dept}</small></span></td>
                {[...week].map((k, i) => <td key={i} className={i === day ? "col" : ""}><span className={"shift k" + k}>{KINDS[k]}</span></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const OrgChart = () => {
  const t = useTick(1400);
  return (
  <div className="org">
    <span className="head">Management</span>
    <div>{DEPTS.map(([d, n], i) => <span key={d} className={i === t % 5 ? "lit" : ""}><b>{d} Manager</b><small>{n} team members</small></span>)}</div>
  </div>
  );
};

function HRM() {
  const t = useTick(1600);
  const lit = (i, n) => (i === t % n ? "lit" : "");
  return (
    <div>
      <div id="HRM" className="wc-hrm-page">
        <SEO />
        <div className="hero-header-seo wc-hero">
          <div className="wrap hero-wrap">
            <nav aria-label="Breadcrumb" className="crumbs"><Link to="/">Home</Link> / <Link to="/">Products</Link> / <span className="bread">HRM</span></nav>
            <div className="hero-grid">
              <div>
                <h1 className="eyebrow">Custom HRM Development Products</h1>
                <h2 className="hero-title">Prioritize Customer Experience</h2>
                <p className="hero-header-seo-p">Enhance your customer relationships with our specialized HRM software development services. We ensure seamless communication and efficient data management to improve every interaction. Increase satisfaction, streamline operations, and drive your business success with our expert HRM solutions.</p>
                <Link to="/get-a-quote" className="seo-btn wc-btn">Lets discuss your project</Link>
              </div>
              <div><HeroDash /></div>
            </div>
          </div>
        </div>

        <section className="wc-section">
          <div className="wrap"><h2>HR Command Center</h2><p>Try the sidebar, search, leave approvals and payslips. Demonstration only.</p><CommandCenter /></div>
        </section>
        <section className="wc-section dark">
          <div className="wrap"><h2>Your Workforce, Live</h2><p>Sample data showing how a working day could look on screen.</p><Workforce /></div>
        </section>
        <section className="wc-section ">
          <div className="wrap"><h2>Payroll in Motion</h2><p>A simulated payroll run. No real payments are made.</p><PayrollRun /></div>
        </section>
        <section className="wc-section white">
          <div className="wrap"><h2>Performance Analytics</h2><p>Demonstration scores and trends.</p><Analytics /></div>
        </section>
        <section className="wc-section white">
          <div className="wrap"><h2>Attendance Management</h2><p>A simulated biometric check-in. No device or employee database is connected.</p><Biometric /></div>
        </section>

        <section className="wc-section">
          <div className="wrap">
            <h2>Features and Benefits</h2>
            <p>Explore the awesome Wellcreator HRM features that will help you get your business to the next level.</p>
            <div className="features">
              {FEATURES.map(([I, name, d], i) => <article key={name} className={lit(i, FEATURES.length)}><span className="ico"><I size={28} /></span><div><h5>{name}</h5><p>{d}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="wc-section navy">
          <div className="wrap">
            <h2>Want to Build Your <em>HRM System?</em></h2>
            <p>If you are excited to know about HRM development and how it can impact your business, we are here to facilitate you with a suitable solution.</p>
            <Link to="/get-a-quote" className="wc-btn">Schedule a Consultant Call!</Link>
          </div>
        </section>

        <section className="wc-section white">
          <div className="wrap">
            <h2>Our Toolbox for <em>HRM Software Development</em></h2>
            <p>Use the information provided through our in-house developed HRM software to make wiser decisions. Convenient tools for generating reports and analyzing customers’ activity, sales rates, and productive performance enable decision-makers to focus on strategic actions supported by the actual data gained.</p>
            <div className="tools">{TOOLS.map(([n, i], x) => <div key={n} className={lit(x, TOOLS.length)}>{i}<p>{n}</p></div>)}</div>
          </div>
        </section>

        <section className="wc-section navy">
          <div className="wrap">
            <h2>Our HRM System <em>Development Process</em></h2>
            <p className="hero-header-seo-p2">We offer a full Agile development life cycle that encompasses and serves your needs, employing the optimal Agile methodologies and centering on what the user wants.</p>
            <ol className="process">
              {PROCESS.map(([I, name, d], i) => <li key={name} className={lit(i, PROCESS.length)}><div><b>0{i + 1}</b><I size={26} /></div><h4>{name}</h4><p>{d}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="wc-section">
          <div className="wrap"><h2>Employee Onboarding</h2><p>Sample demonstration data.</p><Onboarding /></div>
        </section>
        <section className="wc-section white">
          <div className="wrap"><h2>Shift & Schedule Management</h2><p>Sample demonstration data.</p><Schedule /></div>
        </section>
        <section className="wc-section">
          <div className="wrap"><h2>Organization Structure</h2><p>Sample demonstration data.</p><OrgChart /></div>
        </section>

        <div className="HRM-Doc wrap">
          <h3>Help & Documentation</h3>
          <div className="help-grid">
            {HELP.map(([I, name, d, a], x) => (
              <div key={name}>
                <div className={"Hrm-help " + lit(x, HELP.length)}>
                  <div className="hrm-help1"><I size={40} /></div>
                  <h5 className="hrm-help2">{name}</h5>
                  <p className="hrm-help3">{d}</p>
                  <div className="preview"><span className="pop" key={t}>{PREVIEW[x][t % 3]}</span><i><em style={{ width: ((t % 3) + 1) * 33.3 + "%" }} /></i></div>
                  <p className="hrm-help4">{a} <ArrowRight size={16} className="inline" /></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="wc-hrm-page">
        <div className="cta">
          <div className="wrap cta-grid">
            <div>
              <h2>Test yourself!</h2>
              <p>Try the demo to see how WellCreator HRM can help you succeed.</p>
              <a className="wc-btn" href="#hrm-demo">TRY DEMO <ArrowRight size={18} /></a>
            </div>
            <div className="monitor">
              <div className="monitor-top"><strong>Live preview</strong><span>Demo data</span></div>
              <Stats />
              <Bars data={[62, 84, 71, 93, 77, 88, 68]} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HRM;