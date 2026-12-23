import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async"; // wrap your app in <HelmetProvider>
import {
  Activity, BellRing, Building2, Car, Cctv, ClipboardList, DoorClosed, DoorOpen, Expand, Factory, Fingerprint, Flame, GraduationCap, Hospital, Hotel, House, Landmark, Layers, LockKeyhole, MonitorSmartphone, Network, Radar, ScanFace, Settings, ShieldAlert, ShieldCheck, Siren, Store, UserCheck, Warehouse, Wifi, Wrench,
} from "lucide-react";
import "./Network.scss";

const SOLUTIONS = ["CCTV Surveillance", "Biometric Attendance", "Facial Recognition", "Access Control", "Fire Alarm", "Intrusion Detection", "Gate Automation", "Visitor Management", "Video Intercom", "Smart Building", "Security Networking", "Centralized Monitoring"];

// [title, icon, description, features, form option, visual]
const SERVICES = [
  ["Intelligent CCTV Surveillance", Cctv, "See every critical area through one clear view, with recording and event review planned around your site.", ["IP camera coverage", "Motion events", "Remote viewing"], "CCTV", "lens"],
  ["Biometric Attendance Management", Fingerprint, "Record working hours with fingerprint or face verification and keep attendance reports organised.", ["Fingerprint and face", "Shift rules", "Report export"], "Attendance", "pad"],
  ["Facial Recognition", ScanFace, "Touch-free identity checks for entry and attendance.", ["Face enrolment", "Entry verification", "Attendance records"], "Attendance", "face"],
  ["Access Control Systems", LockKeyhole, "Decide who can enter which door and when, with a searchable record of each attempt.", ["Cards and biometrics", "Time-based permissions", "Entry history"], "Access Control", "pad"],
  ["Fire Detection & Alarm Systems", Flame, "Detection, sounders and zone panels designed to warn people early.", ["Smoke and heat sensors", "Zone panels", "Audible alerts"], "Fire Alarm", "panel"],
  ["Intrusion Detection", Radar, "Perimeter and interior sensors that flag unexpected entry, especially after hours.", ["Door contacts", "Motion sensors", "Arming schedules"], "Intrusion Detection", "lens"],
  ["Automatic Gate Automation", Car, "Controlled vehicle entry with motorised gates and barriers suited to your traffic.", ["Boom barriers", "Vehicle credentials", "Safety sensors"], "Gate Automation", "gate"],
  ["Visitor Management", UserCheck, "Register guests, notify hosts and keep a tidy record of who is on site.", ["Pre-registration", "Visitor passes", "Host alerts"], "Other", "panel"],
  ["Video Intercom", MonitorSmartphone, "Speak with and see callers before you let them in.", ["Two-way audio", "Door release", "Indoor monitors"], "Access Control", "panel"],
  ["Smart Building Automation", Settings, "Coordinate lighting, alarms and access so routine actions happen on schedule.", ["Schedules", "Sensor triggers", "Central control"], "Smart Building", "net"],
  ["Security Networking", Network, "Structured cabling, switching and power that keep security devices connected.", ["Structured cabling", "PoE switching", "Network segmentation"], "Other", "net"],
  ["Centralized Monitoring", MonitorSmartphone, "Bring cameras, doors and alarms into one operating view.", ["Multiple sites", "Unified alerts", "Role-based access"], "Other", "net"],
];

const INDUSTRIES = [
  ["Corporate Offices", Building2, "Manage staff, visitors and restricted rooms.", "Access control, attendance, visitor management"],
  ["Educational Institutions", GraduationCap, "Keep entrances and shared spaces visible.", "CCTV, gate automation, fire alarm"],
  ["Hospitals & Healthcare", Hospital, "Protect restricted areas without slowing care teams.", "Access control, CCTV, fire detection"],
  ["Retail Stores", Store, "Watch sales floors and stock rooms.", "CCTV, intrusion detection"],
  ["Warehouses", Warehouse, "Cover aisles, loading bays and perimeters.", "CCTV, perimeter sensors, barriers"],
  ["Manufacturing", Factory, "Track shifts and monitor production zones.", "Attendance, fire alarm, CCTV"],
  ["Residential Communities", House, "Control who reaches the gate and the door.", "Video intercom, gates, CCTV"],
  ["Hotels", Hotel, "Balance a warm welcome with controlled areas.", "Access control, fire alarm, CCTV"],
  ["Commercial Buildings", Landmark, "Coordinate tenants, visitors and shared areas.", "Access control, video intercom, CCTV"],
];

const STEPS = [["Assess", "Understand the security requirements.", ClipboardList], ["Design", "Plan the appropriate devices and infrastructure.", Layers], ["Install", "Deploy and configure security hardware.", Wrench], ["Manage", "Monitor, maintain and improve the system.", MonitorSmartphone]];
const PEOPLE = [["Employee A", "Operations", "NN-014"], ["Employee B", "Finance", "NN-027"], ["Employee C", "Engineering", "NN-031"]];
const CAMS = [["CAM-01", "Office", "office"], ["CAM-02", "Warehouse", "warehouse"], ["CAM-03", "Entrance", "entrance"], ["CAM-04", "Parking", "parking"]];
const DOORS = ["Main entrance", "Server room", "Records office", "Loading bay"];

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function useTick(ms) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => setT((n) => n + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return t;
}
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
const time = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

const Status = ({ tone = "ok", children }) => <span className={`status ${tone}`}><i />{children}</span>;
const Frame = ({ title, children }) => (
  <div className="frame">
    <header><strong>{title}</strong><Status tone="info">Simulated demo</Status></header>
    {children}
  </div>
);
const Section = ({ id, title, text, children }) => (
  <section id={id} className="section" data-reveal>
    <div className="heading"><h2>{title}</h2>{text && <p>{text}</p>}</div>
    {children}
  </section>
);

function Feed({ cam, selected, motion, onClick }) {
  const [id, name, scene] = cam;
  const offline = id === "CAM-04" && !motion && selected !== id;
  return (
    <button type="button" className={`feed ${scene} ${selected === id ? "on" : ""} ${offline ? "offline" : ""}`} onClick={onClick} aria-pressed={selected === id} aria-label={`${id} ${name}, ${offline ? "offline" : "online"}`}>
      <span className="scene"><i /><i /><i /><b /></span>
      {motion && !offline && <span className="motion">Motion</span>}
      <span className="meta"><em>{id} {name}</em><em>{offline ? "Offline" : "● REC"} {time()}</em></span>
    </button>
  );
}

function CameraSim() {
  const t = useTick(2500);
  const [sel, setSel] = useState("CAM-01");
  const active = t % 3;
  return (
    <Frame title="CCTV surveillance center">
      <div className="split">
        <div className="feeds">{CAMS.map((c, i) => <Feed key={c[0]} cam={c} selected={sel} motion={i === active} onClick={() => setSel(c[0])} />)}</div>
        <aside>
          <h3>{sel} activity</h3>
          <div className="timeline">{Array.from({ length: 24 }, (_, i) => <i key={i} className={(i + t) % 7 === 0 ? "hit" : ""} />)}</div>
          <ul className="log">{[0, 1, 2].map((i) => <li key={i}><Activity size={14} />Motion detected, {CAMS[(t + 3 - i) % 3][1]}</li>)}</ul>
        </aside>
      </div>
    </Frame>
  );
}

function AttendanceSim() {
  const t = useTick(1800);
  const phase = t % 4;
  const cycle = Math.floor(t / 4);
  const [name, dept, code] = PEOPLE[cycle % 3];
  const labels = ["Idle", "Scanning", "Verified", "Attendance recorded"];
  const present = 42 + (cycle % 4) + (phase === 3 ? 1 : 0);
  return (
    <Frame title="Biometric attendance">
      <div className="split even">
        <div className={`terminal p${phase}`} aria-live="off">
          <Fingerprint size={88} strokeWidth={1.2} />
          <strong>{labels[phase]}</strong>
          <Status tone={phase > 1 ? "ok" : "warn"}><ScanFace size={14} /> Face {phase > 1 ? "matched" : "waiting"}</Status>
        </div>
        <div>
          <div className="profile"><span>{name.slice(-1)}</span><div><h3>{name}</h3><p>{dept}, {code}</p></div><Status>{cycle % 2 ? "Check-out" : "Check-in"}</Status></div>
          <dl className="stats"><div><dt>Present</dt><dd>{present}</dd></div><div><dt>Absent</dt><dd>{52 - present}</dd></div><div><dt>Late</dt><dd>3</dd></div></dl>
          <div className="scroll"><table><thead><tr><th>Employee</th><th>Time</th><th>Status</th></tr></thead>
            <tbody>{PEOPLE.map((p, i) => <tr key={p[2]}><td>{p[0]}</td><td>{["08:52", "08:58", "09:14"][i]}</td><td><Status tone={i === 2 ? "warn" : "ok"}>{i === 2 ? "Late" : "On time"}</Status></td></tr>)}</tbody></table></div>
        </div>
      </div>
    </Frame>
  );
}

function AccessSim() {
  const [manual, setManual] = useState(0);
  const t = useTick(2600) + manual;
  const door = t % 4;
  const denied = t % 5 === 3;
  const who = (n) => (n % 5 === 3 ? "Unknown card" : PEOPLE[n % 3][0]);
  return (
    <Frame title="Smart access control">
      <div className="split even">
        <div className="doors">{DOORS.map((d, i) => {
          const open = i === door && !denied;
          const Icon = open ? DoorOpen : DoorClosed;
          return <div key={d} className={`door ${open ? "open" : i === door ? "deny" : ""}`}><Icon size={34} /><h3>{d}</h3><span>{open ? "Unlocked" : "Locked"}</span></div>;
        })}</div>
        <div>
          <div className="rfid"><span>Employee access card</span><b>{who(t)}</b></div>
          <button type="button" className="btn" onClick={() => setManual(manual + 1)}>Simulate access request</button>
          <div className={`reader ${denied ? "deny" : ""}`} key={t}><LockKeyhole /><div><h3>{denied ? "Access denied" : "Access authorized"}</h3><p>{who(t)} at {DOORS[door]}</p></div></div>
          <ul className="log">{[1, 2, 3, 4].filter((i) => t - i >= 0).map((i) => <li key={i}><Status tone={(t - i) % 5 === 3 ? "bad" : "ok"}>{(t - i) % 5 === 3 ? "Denied" : "Granted"}</Status>{who(t - i)}, {DOORS[(t - i) % 4]}</li>)}</ul>
        </div>
      </div>
    </Frame>
  );
}

function CommandSim() {
  const t = useTick(2000);
  const alerts = t % 6 === 4 ? 2 : 1;
  return (
    <Frame title="Security control room">
      <div className="sites">{["Head office", "Warehouse", "Retail branch", "Campus"].map((s, i) => <span key={s}><Status tone={t % 4 === i ? "warn" : "ok"}>{s}</Status></span>)}</div>
      <dl className="stats four"><div><dt>Total cameras</dt><dd>64</dd></div><div><dt>Active devices</dt><dd>{118 + (t % 3)}</dd></div><div><dt>Connected locations</dt><dd>4</dd></div><div><dt>Active alerts</dt><dd className="amber">{alerts}</dd></div></dl>
      <div className="split">
        <div>
          <h3>Security events by hour</h3>
          <div className="bars" role="img" aria-label="Simulated hourly security events">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ height: `${25 + (((i + t) * 37) % 70)}%` }} />)}</div>
        </div>
        <ul className="log">
          <li><Status>System health</Status>98% simulated</li>
          <li><Status tone="info">Network</Status>{12 + (t % 5)} ms latency</li>
          <li><Status>Recorder</Status>Online</li>
          <li><Status tone={alerts > 1 ? "bad" : "warn"}>{alerts > 1 ? "Critical" : "Notice"}</Status>{alerts > 1 ? "Door held open" : "Storage review due"}</li>
        </ul>
      </div>
    </Frame>
  );
}

function BuildingSim() {
  const t = useTick(3000);
  const [forced, setForced] = useState(null);
  const event = forced ?? t % 4; // 0 normal, 1 motion, 2 smoke, 3 perimeter
  const zones = ["Reception", "Open office", "Storage", "Perimeter"];
  const tone = (i) => (event === 2 && i === 2 ? "bad" : (event === 1 && i === 1) || (event === 3 && i === 3) ? "warn" : "ok");
  const message = ["All zones normal", "Motion in open office", "Smoke alert in storage. Demo evacuation notice.", "Perimeter beam interrupted"][event];
  return (
    <Frame title="Smart building and alarm monitoring">
      <div className="controls">{["Normal", "Motion", "Smoke", "Intrusion", "Auto"].map((l, i) => <button type="button" key={l} aria-pressed={forced === (i === 4 ? null : i)} onClick={() => setForced(i === 4 ? null : i)}>{l}</button>)}</div>
      <div className={`banner ${["ok", "warn", "bad", "warn"][event]}`}><Siren size={20} />{message}</div>
      <div className="split even">
        <div className="zones">{zones.map((z, i) => <div key={z} className={tone(i)}><h3>{z}</h3><Status tone={tone(i)}>{tone(i) === "ok" ? "Clear" : "Alert"}</Status></div>)}</div>
        <ul className="log">
          {[["Fire alarm panel", Flame, event === 2 ? "bad" : "ok"], ["Smoke sensors", BellRing, event === 2 ? "bad" : "ok"], ["Motion detectors", Radar, event === 1 ? "warn" : "ok"], ["Perimeter", ShieldAlert, event === 3 ? "warn" : "ok"], ["Sensor connectivity", Wifi, "ok"]].map(([n, Icon, s]) => <li key={n}><Icon size={16} />{n}<Status tone={s}>{s === "ok" ? "Normal" : "Check"}</Status></li>)}
        </ul>
      </div>
    </Frame>
  );
}

const HARDWARE = [["bullet", "Bullet CCTV camera"], ["dome", "Dome CCTV camera"], ["ptz", "PTZ camera"], ["nvr", "Network video recorder"], ["finger", "Fingerprint device"], ["facer", "Face recognition terminal"], ["rfid", "RFID access reader"], ["lock", "Smart door lock"], ["smoke", "Fire alarm sensor"], ["rack", "Network security rack"]];
const SERVICE_HW = ["bullet", "finger", "facer", "rfid", "smoke", "dome", "lock", "facer", "rfid", "ptz", "rack", "nvr"];
const INDUSTRY_HW = [["rfid", "facer"], ["bullet", "smoke"], ["dome", "lock"], ["dome", "nvr"], ["ptz", "bullet"], ["finger", "smoke"], ["facer", "bullet"], ["lock", "smoke"], ["rfid", "dome"]];
const PRINCIPLES = [
  ["Intelligent Protection", "Integrated security technologies working together.", ShieldCheck, "dome"],
  ["Simple Management", "Easy monitoring and centralized control.", MonitorSmartphone, "nvr"],
  ["Built to Scale", "Security solutions designed for small businesses and large enterprises.", Expand, "rack"],
  ["Reliable Infrastructure", "Professional installation, connected devices, and ongoing support.", Network, "ptz"],
];
const TABS = [["Overview", Activity], ["Cameras", Cctv], ["Attendance", Fingerprint], ["Access Control", LockKeyhole], ["Alarms", BellRing], ["Devices", Network], ["Reports", ClipboardList]];

const Device = ({ type }) => <div className={`hw ${type}`} aria-hidden="true"><i /><i /><i /><b /></div>;
const Bars = ({ t, n = 14 }) => <div className="bars small" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} style={{ height: `${20 + (((i + t) * 29) % 75)}%` }} />)}</div>;
const KPIS = () => <dl className="stats four">{[["Total cameras", 24], ["Online devices", 21], ["Employees present", 86], ["Active alerts", "03"]].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>;
const Rows = ({ rows }) => <ul className="log">{rows.map(([label, state, tone]) => <li key={label}>{label}<Status tone={tone}>{state}</Status></li>)}</ul>;

function Dashboard() {
  const [tab, setTab] = useState("Overview");
  const t = useTick(2200);
  const feeds = <div className="feeds">{CAMS.map((c, i) => <Feed key={c[0]} cam={c} motion={i === t % 4} onClick={() => setTab("Cameras")} />)}</div>;
  const devices = <Rows rows={[["Recorder NVR-01", "Online", "ok"], ["Entrance reader", "Online", "ok"], ["Attendance terminal", "Online", "ok"], ["Parking camera", t % 2 ? "Reconnecting" : "Offline", "warn"]]} />;
  const access = <Rows rows={[["Main entrance, Employee A", "Granted", "ok"], ["Server room, unknown card", "Denied", "bad"], ["Loading bay, Employee C", "Granted", "ok"]]} />;
  const views = {
    Overview: <><KPIS /><div className="split">{feeds}<div>{devices}<Bars t={t} /></div></div>{access}</>,
    Cameras: feeds,
    Attendance: <><Rows rows={[["Employee A, 08:52", "On time", "ok"], ["Employee B, 08:58", "On time", "ok"], ["Employee C, 09:14", "Late", "warn"]]} /><Bars t={t} /></>,
    "Access Control": access,
    Alarms: <Rows rows={[["Storage smoke sensor", "Normal", "ok"], ["Rear door contact", "Held open", "bad"], ["Perimeter beam", "Check", "warn"], ["Recorder storage", "Review due", "warn"]]} />,
    Devices: devices,
    Reports: <><h3>Weekly security events</h3><Bars t={0} n={7} /><h3>Weekly attendance</h3><Bars t={3} n={7} /></>,
  };
  return (
    <Frame title="Security management dashboard (demo simulation)">
      <div className="app">
        <nav aria-label="Demo dashboard views">{TABS.map(([name, Icon]) => <button type="button" key={name} aria-pressed={tab === name} onClick={() => setTab(name)}><Icon size={16} />{name}</button>)}</nav>
        <div className="view">{views[tab]}</div>
      </div>
    </Frame>
  );
}

const VIEWS = {
  "Surveillance": ["Camera", ["Lobby", "Reception", "Parking", "Warehouse", "Office", "Gate", "Corridor", "Stairwell", "Loading bay", "Roof"], Cctv],
  "Access Control": ["Door reader", ["Main entrance", "Server room", "Records", "Loading bay", "Office", "Gate", "Lab", "Store room", "Lift lobby", "Rear door"], LockKeyhole],
  "Attendance": ["Terminal", ["Reception", "Staff entry", "Workshop", "Warehouse", "Office", "Canteen", "Lab", "Dispatch", "Admin", "Security desk"], Fingerprint],
  "Fire Alarm": ["Sensor", ["Kitchen", "Server room", "Storage", "Lobby", "Office", "Stairwell", "Plant room", "Corridor", "Archive", "Canteen"], Flame],
  "Multi-site": ["Recorder", ["Head office", "Warehouse", "Retail branch", "Campus", "Factory", "Clinic", "Hotel", "Residency", "Depot", "Showroom"], Building2],
};
const UNITS = ["patch", "switch", "switch", "blank", "patch", "switch", "disk", "disk", "blank", "patch", "switch", "disk", "power", "vent"];

function Showcase() {
  const t = useTick(2400);
  const [view, setView] = useState("Surveillance");
  const [sel, setSel] = useState(0);
  const [locked, setLocked] = useState(true);
  const [alert, setAlert] = useState(true);
  const [tab, setTab] = useState("Home");
  const [cam, setCam] = useState(2);
  const [log, setLog] = useState(["Front door locked", "Motion at parking"]);
  const [kind, places] = VIEWS[view];
  const add = (x) => setLog((l) => [x, ...l].slice(0, 4));
  const door = () => { add(`Front door ${locked ? "unlocked" : "locked"} at ${time()}`); setLocked(!locked); };
  const test = () => { setAlert(true); add(`Test alert at ${time()}`); };
  const ack = () => { setAlert(false); add("Alerts acknowledged"); };
  const feed = (i, onClick) => <Feed key={i} cam={CAMS[i]} motion={alert && i === t % 4} onClick={onClick} />;
  const doorText = locked ? "Unlock door" : "Lock door";
  const logList = <ul className="log">{log.map((x, i) => <li key={x + i}>{x}</li>)}</ul>;
  const screens = {
    Home: <><div className="tiles"><span><b>21</b>Online</span><span><b>86</b>Present</span><span><b>{alert ? 1 : 0}</b>Alerts</span></div>{feed(cam, () => setTab("Cameras"))}<button type="button" className="btn" onClick={door}>{doorText}</button></>,
    Cameras: <>{feed(cam)}<div className="feeds">{CAMS.map((_, i) => feed(i, () => setCam(i)))}</div></>,
    Door: <><button type="button" className={`knob ${locked ? "" : "open"}`} onClick={door}>{locked ? <LockKeyhole size={38} /> : <DoorOpen size={38} />}{doorText}</button>{logList}</>,
    Alerts: <>{alert ? <div className="notice">Motion detected near parking</div> : <div className="notice clear">No open alerts</div>}<button type="button" className="btn" onClick={alert ? ack : test}>{alert ? "Acknowledge" : "Send test alert"}</button>{logList}</>,
  };
  return (
    <>
      <div className="pills">{Object.entries(VIEWS).map(([name, [, , Icon]]) => <button type="button" key={name} aria-pressed={view === name} onClick={() => { setView(name); setSel(0); }}><Icon size={16} />{name}</button>)}</div>
      <div className="showcase">
        <div className="tower" aria-hidden="true">{UNITS.map((u, i) => <i key={i} className={u} />)}</div>
        <div className="right">
          <div className="eco" aria-hidden="true">
            {["rfid", "finger", "facer"].map((d) => <span key={d} className="mini"><Device type={d} /></span>)}
            <span className="hub"><ShieldCheck size={30} /></span>
            {["nvr", "dome", "bullet"].map((d) => <span key={d} className="mini"><Device type={d} /></span>)}
          </div>
          <div className="bench">
            <div className="desk">
              <div className="window">
                <div className="bar"><i /><i /><i /><strong>Naming Network command center (demo)</strong><span>{time()}</span></div>
                <div className="body">
                  <aside>{Object.entries(VIEWS).map(([name, [, , Icon]]) => <button type="button" key={name} title={name} aria-label={name} aria-pressed={view === name} onClick={() => { setView(name); setSel(0); }}><Icon size={17} /></button>)}</aside>
                  <div className="main">
                    <div className="tiles"><span><b>24</b>Devices</span><span><b>21</b>Online</span><span><b>{alert ? 1 : 0}</b>Alerts</span><span><b>{locked ? "Secure" : "Open"}</b>Front door</span></div>
                    <div className="scroll">
                      <table>
                        <thead><tr><th>{view}</th><th>{kind}</th><th>Status</th></tr></thead>
                        <tbody>{places.slice(0, 8).map((p, i) => <tr key={p} className={i === sel ? "sel" : ""}><td><button type="button" onClick={() => setSel(i)}>{p}</button></td><td>{kind} {i + 1}</td><td><Status tone={alert && i === 2 ? "warn" : "ok"}>{alert && i === 2 ? "Alert" : "Online"}</Status></td></tr>)}</tbody>
                      </table>
                    </div>
                  </div>
                  <div className="side">
                    <strong>{places[sel]}</strong>
                    {feed(sel % 4)}
                    <button type="button" className="btn" onClick={door}>{doorText}</button>
                    <button type="button" className="btn ghost" onClick={alert ? ack : test}>{alert ? "Acknowledge alert" : "Test alert"}</button>
                    {logList}
                  </div>
                </div>
              </div>
            </div>
            <div className="phone">
              <div className="status-bar"><b>{time().slice(0, 5)}</b><i /><Wifi size={13} /></div>
              <strong>{tab}</strong>
              <div className="screen">{screens[tab]}</div>
              <nav aria-label="Demo phone views">{[["Home", House], ["Cameras", Cctv], ["Door", DoorOpen], ["Alerts", BellRing]].map(([n, Icon]) => <button type="button" key={n} aria-pressed={tab === n} onClick={() => setTab(n)}><Icon size={17} />{n}</button>)}</nav>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const PANELS = [
  ["Engineered around your site, not a fixed package.", "Cameras, readers and sensors chosen to work as one.", "Coverage planned before a single cable is run."],
  ["One view for doors, cameras and alarms.", "Clear screens your team can learn quickly.", "Check on sites from desk or phone."],
  ["Start with one door or one camera.", "Add floors, branches and users as you grow.", "Network capacity planned for expansion."],
  ["Neat installation and labelled cabling.", "Devices tested together before handover.", "Support and maintenance agreed up front."],
];

function Scene({ n }) {
  if (n === 0) return <div className="scene-a">{["dome", "facer", "bullet", "smoke"].map((d) => <Device key={d} type={d} />)}</div>;
  if (n === 1) return <div className="scene-b"><div className="tilt"><strong>Today</strong><Rows rows={[["Cameras", "21 online", "ok"], ["Doors", "Secured", "ok"], ["Alarm", "1 notice", "warn"]]} /><Bars t={2} n={16} /><Bars t={7} n={16} /></div></div>;
  if (n === 2) return <div className="scene-c">{[5, 8, 12].map((h) => <div key={h} className="tower" style={{ height: h * 24 }}>{UNITS.slice(0, h).map((u, i) => <i key={i} className={u} />)}</div>)}</div>;
  return <div className="scene-d">{["Assessment", "Cabling", "Device setup", "Testing", "Handover"].map((s, i) => <p key={s}><span>{s}</span><i style={{ "--w": `${100 - i * 9}%` }} /></p>)}</div>;
}

export default function NamingNetwork({ contactHref = "/contact" }) {
  const root = useRef(null);
  const [industry, setIndustry] = useState(0);
  const [principle, setPrinciple] = useState(0);
  useEffect(() => {
    const reveal = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.dataset.seen = "1"; reveal.unobserve(e.target); } }), { threshold: 0 });
    root.current.querySelectorAll("[data-reveal]").forEach((n) => reveal.observe(n));
    return () => reveal.disconnect();
  }, []);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || reduced()) return;
    const id = setInterval(() => setPrinciple((p) => (p + 1) % 4), 6000);
    return () => clearInterval(id);
  }, [hold, principle]);
  const Ind = INDUSTRIES[industry];
  const title = "Security Systems & CCTV Solutions | Naming Network - WellCreator";
  const desc = "Discover Naming Network security solutions by WellCreator, including CCTV surveillance, biometric attendance, access control, fire alarms, and intelligent security management.";
  const url = "https://YOUR-DOMAIN.example/naming-network";

  return (
    <div className="wc-naming-network" ref={root}>
      <Helmet>
        <title>{title}</title>
        <meta name="title" content={title} />
        <meta name="description" content={desc} />
        <meta name="keywords" content="CCTV, biometric attendance, access control, fire alarm, security solutions" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={url} />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Sora:wght@600;700&display=swap" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: "Naming Network security solutions", description: desc, url, serviceType: SOLUTIONS, provider: { "@type": "Organization", name: "WellCreator" } })}</script>
      </Helmet>

      <div className="hero">
        <h1>Intelligent Security. Complete Control.</h1>
        <p>Protect your people, spaces, and operations with intelligent surveillance, biometric attendance, smart access control, and connected security solutions.</p>
        <div className="actions"><button type="button" className="btn" onClick={() => go("wc-solutions")}>Explore solutions</button><a className="btn ghost" href={contactHref}>Request a consultation</a></div>
        <Showcase />
      </div>

      <Section id="wc-dashboard" title="One view of your security" text="Choose a view in the sidebar. All data is sample data, simulated in your browser."><Dashboard /></Section>
      <Section title="See each system at work" text="These demonstrations are not connected to real hardware."><CameraSim /><AttendanceSim /><AccessSim /><CommandSim /><BuildingSim /></Section>

      <Section title="The hardware behind it" text="Illustrative device types. Models are selected for each project.">
        <ul className="products">{HARDWARE.map(([type, name]) => <li key={type}><Device type={type} /><h3>{name}</h3></li>)}</ul>
      </Section>

      <Section id="wc-solutions" title="Security solutions">
        <div className="services">{SERVICES.map(([name, Icon, text, features], i) => (
          <article key={name} className="service">
            <div>
              <span className="icon"><Icon size={24} /></span>
              <h3>{name}</h3><p>{text}</p>
              <ul>{features.map((f) => <li key={f}>{f}</li>)}</ul>
              <details><summary>Learn more</summary><p>Devices and compatibility are confirmed during a site assessment. <a href={contactHref}>Ask about {name.toLowerCase()}</a></p></details>
            </div>
            <div className="stage"><Device type={SERVICE_HW[i]} /></div>
          </article>
        ))}</div>
      </Section>

      <Section title="Built around your industry">
        <div className="industries">{INDUSTRIES.map(([n, Icon], i) => <button type="button" key={n} aria-pressed={i === industry} onClick={() => setIndustry(i)}><Icon size={20} />{n}</button>)}</div>
        <div className="detail" key={industry}>
          <div><h3>{Ind[0]}</h3><p>{Ind[2]}</p><p><strong>Recommended:</strong> {Ind[3]}</p><ul className="trust">{["Site-specific coverage", "Central event history", "Role-based permissions"].map((x) => <li key={x}><ShieldCheck size={16} />{x}</li>)}</ul></div>
          <div className="stage">{INDUSTRY_HW[industry].map((type) => <Device key={type} type={type} />)}</div>
        </div>
      </Section>

      <Section title="Brand Principles">
        <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="pills tabs">{PRINCIPLES.map(([name, , Icon], i) => <button type="button" key={name} className={hold ? "held" : ""} aria-pressed={i === principle} onClick={() => setPrinciple(i)}><Icon size={16} />{name}</button>)}</div>
          <div className="principle" key={principle}>
            <div className="copy"><h3>{PRINCIPLES[principle][0]}</h3>{PANELS[principle].map((x) => <p key={x}>{x}</p>)}<a className="btn" href={contactHref}>Plan your system</a></div>
            <Scene n={principle} />
          </div>
        </div>
      </Section>

      <Section title="How our security system works">
        <ol className="steps">{STEPS.map(([n, text, Icon], i) => <li key={n}><span><Icon size={22} /></span><h3>{`0${i + 1}. ${n}`}</h3><p>{text}</p></li>)}</ol>
      </Section>

      <Section title="Ready to Secure Your Environment?" text="Let's design an intelligent security solution that fits your business.">
        <div className="actions"><a className="btn" href={contactHref}>Request consultation</a><button type="button" className="btn ghost" onClick={() => go("wc-solutions")}>Explore our solutions</button></div>
      </Section>
    </div>
  );
}