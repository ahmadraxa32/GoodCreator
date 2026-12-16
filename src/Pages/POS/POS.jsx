import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Beef,
  Cake,
  Check,
  Coffee,
  Cookie,
  Croissant,
  CupSoda,
  GlassWater,
  LayoutDashboard,
  Minus,
  SlidersHorizontal,
  Nfc,
  Package,
  Plus,
  Printer,
  Sandwich,
  Search,
  Settings,
  ShoppingCart,
  Soup,
  User,
  Users,
} from "lucide-react";
import * as I from "lucide-react";
import "./POS.scss";

const MENU = [
  ["Cappuccino", 550, Coffee],
  ["Iced latte", 620, CupSoda],
  ["Margarita", 390, GlassWater],
  ["Croissant", 320, Croissant],
  ["Brownie", 280, Cookie],
  ["Cheesecake", 690, Cake],
  ["Sandwich", 850, Sandwich],
  ["Beef burger", 950, Beef],
  ["Pasta", 1100, Soup],
];
const ORDERS = [
  [0, 3, 6],
  [1, 7, 5],
];
// 0 dashboard, 1-3 items, 4 amount sent, 5 card tap, 6 processing, 7 approved, 8 receipt, 9 done
const TIME = [2500, 800, 800, 1100, 1300, 1400, 1500, 900, 4500];
const NAV = [
  ["Dashboard", LayoutDashboard],
  ["Sales", ShoppingCart],
  ["Inventory", Package],
  ["Customers", Users],
  ["Reports", BarChart3],
  ["Settings", Settings],
];
const PEOPLE = ["Walk-in", "Ali Khan", "Sara Ahmed", "Bilal Hussain"];
const PAST = [
  { no: "WC-1254", name: "Hamza Tariq", total: 1690 },
  { no: "WC-1253", name: "Ayesha Noor", total: 840 },
  { no: "WC-1252", name: "Usman Ali", total: 1130 },
  { no: "WC-1251", name: "Fatima Shah", total: 740 },
];
const GUESTS = [
  "Zain Malik",
  "Hira Aslam",
  "Danish Iqbal",
  "Mahnoor Butt",
  "Saad Qureshi",
];
const HUES = [
  "#8b5a2b",
  "#b9773f",
  "#2f9e44",
  "#d98e04",
  "#6b3f23",
  "#e0a100",
  "#c9772b",
  "#b5401f",
  "#e8590c",
];
// Sample units already sold, in MENU order. Every report is worked out from these plus live sales.
const GROUPS = [
  "Drinks",
  "Drinks",
  "Drinks",
  "Bakery",
  "Bakery",
  "Bakery",
  "Meals",
  "Meals",
  "Meals",
];
const BASE = {
  Today: [14, 11, 6, 9, 8, 5, 4, 7, 3],
  Yesterday: [12, 10, 7, 8, 6, 5, 3, 6, 2],
  "This week": [92, 81, 40, 63, 55, 37, 33, 49, 22],
  "This month": [380, 330, 170, 260, 230, 150, 140, 200, 95],
};
const BASE_ORDERS = {
  Today: 42,
  Yesterday: 38,
  "This week": 290,
  "This month": 1180,
};
const EARLIER = [52400, 61800, 48900, 70300, 66100, 58200]; // the six days before today, incl. tax
const START_STOCK = [24, 9, 30, 15, 6, 12, 20, 5, 18];
const LOW = 8;
function summary(range, sales) {
  const sold = (i) =>
    sales.reduce((s, x) => s + (x.lines.find((l) => l.i === i)?.q || 0), 0);
  const units = BASE[range].map((n, i) => n + sold(i));
  const baseGross = BASE[range].reduce((s, n, i) => s + n * MENU[i][1], 0);
  const baseDisc = Math.round(baseGross * 0.02);
  const gross =
    baseGross +
    sales.reduce(
      (s, x) => s + x.lines.reduce((a, l) => a + l.price * l.q, 0),
      0,
    );
  const discounts = baseDisc + sales.reduce((s, x) => s + (x.discount || 0), 0);
  const tax =
    Math.round((baseGross - baseDisc) * 0.16) +
    sales.reduce((s, x) => s + (x.tax || 0), 0);
  const net = gross - discounts;
  const best = units
    .map((q, i) => [MENU[i][0], q])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);
  return {
    units,
    gross,
    discounts,
    net,
    tax,
    revenue: net + tax,
    best,
    orders: BASE_ORDERS[range] + sales.length,
  };
}
const newNo = () => `WC-${String(Date.now()).slice(-6)}`;
const rs = (n) => `Rs ${n.toLocaleString("en-PK")}`;

function PosHardware({ onSale }) {
  const root = useRef(null);
  const still = useRef(
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  ).current;
  const [step, setStep] = useState(0);
  const [round, setRound] = useState(0);
  const [visible, setVisible] = useState(false);
  const [manual, setManual] = useState(false);
  const [view, setView] = useState("Sales");
  const [cart, setCart] = useState({});
  const [no, setNo] = useState(newNo);
  const [history, setHistory] = useState([]);
  const [receipt, setReceipt] = useState(null);
  const [stock, setStock] = useState(START_STOCK);
  const [points, setPoints] = useState([120, 340, 210]);
  const [person, setPerson] = useState(0);
  const [opt, setOpt] = useState({
    "Sales tax 16%": true,
    "10% discount": false,
    "Print receipt": true,
  });
  const [query, setQuery] = useState("");
  const [range, setRange] = useState("Today");
  const [repTab, setRepTab] = useState("Summary");
  const [invTab, setInvTab] = useState("Stock");
  const [find, setFind] = useState("");
  const [lowOnly, setLowOnly] = useState(false);
  const [adjust, setAdjust] = useState(false);
  const [moves, setMoves] = useState([]);
  const sold = useRef("");
  const pulse = useTick(1800);

  const lines = (
    manual
      ? Object.entries(cart)
      : ORDERS[round % 2].slice(0, Math.min(step, 3)).map((i) => [i, 1])
  ).map(([i, q]) => ({ i: Number(i), q, name: MENU[i][0], price: MENU[i][1] }));
  const subtotal = lines.reduce((s, l) => s + l.price * l.q, 0);
  const discount = opt["10% discount"] ? Math.round(subtotal * 0.1) : 0;
  const tax = opt["Sales tax 16%"]
    ? Math.round((subtotal - discount) * 0.16)
    : 0;
  const total = subtotal - discount + tax;
  const locked = step >= 4 && step < 7;
  const shown = manual ? view : step === 0 || step >= 8 ? "Dashboard" : "Sales";

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // In manual mode only the payment and printing steps run on a timer.
    if (!visible || (manual ? step < 5 || step > 8 : still)) return;
    const t = setTimeout(() => {
      if (step < (manual ? 9 : 8)) return setStep(step + 1);
      setStep(0);
      setRound((r) => r + 1);
      setNo(newNo());
    }, TIME[step]);
    return () => clearTimeout(t);
  }, [step, visible, manual, still]);

  useEffect(() => {
    if (step !== 7 || sold.current === no) return;
    sold.current = no;
    setReceipt({
      no,
      lines,
      subtotal,
      discount,
      tax,
      total,
      who: PEOPLE[person],
    });
    const name = person
      ? PEOPLE[person]
      : GUESTS[history.length % GUESTS.length];
    onSale?.({ no, total, lines, name, discount, tax });
    setHistory((h) =>
      [{ no, total, lines, name, discount, tax }, ...h].slice(0, 500),
    );
    setStock((s) =>
      s.map((n, i) => Math.max(0, n - (lines.find((l) => l.i === i)?.q || 0))),
    );
    setMoves((m) =>
      [
        ...lines.map((l) => ({
          type: "Sale",
          item: l.name,
          qty: -l.q,
          ref: no,
        })),
        ...m,
      ].slice(0, 40),
    );
    if (person)
      setPoints((p) =>
        p.map((v, i) => (i === person - 1 ? v + Math.round(total / 100) : v)),
      );
  }, [step]);

  const take = () => {
    if (manual) return;
    setManual(true);
    setView(shown);
    setCart({});
    setStep(3);
    setNo(newNo());
  };
  const change = (i, d) => {
    if (manual && locked) return;
    if (step >= 7) {
      setCart({});
      setNo(newNo());
    }
    setCart((c) => {
      const next = { ...c, [i]: Math.min(9, (c[i] || 0) + d) };
      if (next[i] <= 0) delete next[i];
      return Object.keys(next).length > 5 ? c : next;
    });
    setStep(3);
  };
  const press = (k) => {
    if (!manual || step !== 4) return;
    if (k === "✓") setStep(5);
    if (k === "✕") setStep(3);
  };
  const resume = () => {
    setManual(false);
    setCart({});
    setStep(0);
    setNo(newNo());
  };

  const report = summary(range, history);
  const day = summary("Today", history);
  const bars = [38, 52, 44, 68, 57, 74, Math.min(100, 50 + history.length * 7)];
  const Chart = (
    <div className="hw-card-box hw-bars">
      {bars.map((v, i) => {
        const d = WAVE[(pulse + i) % WAVE.length];
        return (
          <i
            key={i}
            className={d > 0 ? "up" : "down"}
            style={{ height: `${Math.max(12, Math.min(100, v + d * 2))}%` }}
          />
        );
      })}
    </div>
  );
  const fmt = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  // num = indexes of right-aligned number columns
  const table = (num, cols, rows, foot) => {
    const w = { 3: [40, 26, 34], 4: [34, 24, 16, 26], 5: [27, 14, 17, 16, 26] }[
      cols.length
    ];
    const cls = (i) => (num.includes(i) ? "num" : undefined);
    return (
      <div className="hw-card-box hw-table">
        <div className="hw-scroll">
          <table>
            <colgroup>
              {w.map((x, i) => (
                <col key={i} style={{ width: `${x}%` }} />
              ))}
            </colgroup>
            <thead>
              <tr>
                {cols.map((c, i) => (
                  <th key={c} className={cls(i)}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, x) => (
                    <td key={x} className={cls(x)}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            {foot && (
              <tfoot>
                <tr>
                  {foot.map((c, x) => (
                    <td key={x} className={cls(x)}>
                      {c}
                    </td>
                  ))}
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    );
  };
  const lowCount = stock.filter((n) => n <= LOW).length;
  const stockValue = stock.reduce((s, n, i) => s + n * MENU[i][1], 0);
  const days = [...EARLIER, day.revenue];
  const tabs = (list, value, set) => (
    <div className="hw-subtabs">
      {list.map((x) => (
        <button
          type="button"
          key={x}
          className={x === value ? "on" : ""}
          onClick={() => set(x)}
        >
          {x}
        </button>
      ))}
    </div>
  );
  const adjustStock = (i, d) => {
    setStock((s) => s.map((n, x) => (x === i ? Math.max(0, n + d) : n)));
    setMoves((m) =>
      [
        { type: "Adjustment", item: MENU[i][0], qty: d, ref: "ADJ" },
        ...m,
      ].slice(0, 40),
    );
  };
  const find2 = find.toLowerCase();
  const shownItems = MENU.map((m, i) => i).filter(
    (i) =>
      (!lowOnly || stock[i] <= LOW) &&
      (MENU[i][0].toLowerCase().includes(find2) ||
        `wc-${100 + i}`.includes(find2)),
  );

  const lcd =
    step < 4
      ? "Welcome"
      : step === 4
        ? manual
          ? "Press ✓ to pay"
          : "Tap your card"
        : step === 5
          ? "Reading card"
          : step === 6
            ? "Processing"
            : "Approved";

  const views = {
    Dashboard: (
      <>
        <div className="hw-three">
          {[
            ["Sales", rs(day.revenue)],
            ["Orders", day.orders],
            ["Average", rs(Math.round(day.revenue / day.orders))],
          ].map(([k, v]) => (
            <div className="hw-card-box" key={k}>
              <small>{k}</small>
              <b>{v}</b>
              <Trend t={pulse} i={k.length} />
            </div>
          ))}
        </div>
        <div className="hw-split">
          {Chart}
          <div className="hw-card-box hw-recent-card">
            <div className="hw-recent-heading">
              <b>Recent orders</b>
              <small>Live</small>
            </div>
            {[...history, ...PAST].slice(0, 4).map((h) => (
              <div className="hw-recent-order" key={h.no}>
                <div className="hw-recent-customer">
                  <span className="hw-customer-id">{h.no}</span>
                  <b>{h.name}</b>
                </div>
                <span className="hw-recent-price">{rs(h.total)}</span>
              </div>
            ))}
          </div>
        </div>
      </>
    ),
    Sales: (
      <div className="hw-sell">
        <div className="hw-products">
          {MENU.map(
            ([name, price, Icon], i) =>
              name.toLowerCase().includes(query.toLowerCase()) && (
                <button
                  type="button"
                  key={name}
                  className={lines.some((l) => l.i === i) ? "hit" : ""}
                  onClick={() => change(i, 1)}
                >
                  <Icon color={HUES[i]} />
                  <span>{name}</span>
                  <small>{rs(price)}</small>
                </button>
              ),
          )}
        </div>
        <div className="hw-card-box hw-order">
          <b>Order {no}</b>
          <div className="hw-lines">
            {!lines.length && <small>Tap a product to add it.</small>}
            {lines.map((l) => (
              <div className="hw-row" key={l.i}>
                <span>{l.name}</span>
                <span className="hw-qty">
                  <button
                    type="button"
                    aria-label="Less"
                    onClick={() => change(l.i, -1)}
                  >
                    <Minus />
                  </button>
                  {l.q}
                  <button
                    type="button"
                    aria-label="More"
                    onClick={() => change(l.i, 1)}
                  >
                    <Plus />
                  </button>
                </span>
              </div>
            ))}
          </div>
          {discount > 0 && (
            <div className="hw-row">
              <span>Discount</span>
              <span>−{rs(discount)}</span>
            </div>
          )}
          <div className="hw-row">
            <span>Tax</span>
            <span>{rs(tax)}</span>
          </div>
          <div className="hw-row hw-total">
            <b>Total</b>
            <b>{rs(total)}</b>
          </div>
          <button
            type="button"
            className="hw-charge"
            disabled={!manual || !total || step !== 3}
            onClick={() => setStep(4)}
          >
            {step >= 7 ? "Paid" : locked ? "Use terminal" : "Charge"}
          </button>
        </div>
      </div>
    ),
    Inventory: (
      <>
        <div className="hw-subtabs">
          {["Stock", "Movements"].map((x) => (
            <button
              type="button"
              key={x}
              className={x === invTab ? "on" : ""}
              onClick={() => setInvTab(x)}
            >
              {x}
            </button>
          ))}
          <small className="hw-grow">
            {MENU.length} products · <i className="st-low">{lowCount} low</i> ·
            value {rs(stockValue)}
          </small>
        </div>
        {invTab === "Stock" ? (
          <>
            <div className="hw-tools">
              <label>
                <Search />
                <input
                  aria-label="Search name or SKU"
                  placeholder="Search name, SKU or scan a barcode"
                  value={find}
                  onChange={(e) => setFind(e.target.value)}
                />
              </label>
              <label className="hw-check">
                <input
                  type="checkbox"
                  checked={lowOnly}
                  onChange={(e) => setLowOnly(e.target.checked)}
                />
                Low stock only
              </label>
              <button
                type="button"
                className={`hw-adjust ${adjust ? "on" : ""}`}
                onClick={() => setAdjust(!adjust)}
              >
                <SlidersHorizontal />
                Adjust
              </button>
            </div>
            {shownItems.length ? (
              table(
                [3, 4],
                [
                  "Product",
                  "SKU",
                  "Category",
                  "On hand",
                  adjust ? "Adjust" : "Status",
                ],
                shownItems.map((i) => {
                  const Icon = MENU[i][2];
                  const st =
                    stock[i] === 0
                      ? ["Out", "st-out"]
                      : stock[i] <= LOW
                        ? ["Low", "st-low"]
                        : ["In stock", "st-ok"];
                  return [
                    <>
                      <Icon color={HUES[i]} /> {MENU[i][0]}
                    </>,
                    `WC-${100 + i}`,
                    GROUPS[i],
                    <b>{stock[i]}</b>,
                    adjust ? (
                      <span className="hw-qty">
                        <button
                          type="button"
                          aria-label="Remove 5"
                          onClick={() => adjustStock(i, -5)}
                        >
                          <Minus />
                        </button>
                        <button
                          type="button"
                          aria-label="Add 5"
                          onClick={() => adjustStock(i, 5)}
                        >
                          <Plus />
                        </button>
                      </span>
                    ) : (
                      <em className={st[1]}>{st[0]}</em>
                    ),
                  ];
                }),
              )
            ) : (
              <div className="hw-card-box hw-empty">
                <b>No stock found</b>
                <small>Try another name or clear Low stock only.</small>
              </div>
            )}
          </>
        ) : moves.length ? (
          table(
            [2],
            ["Item", "Type", "Qty", "Ref"],
            moves
              .slice(0, 12)
              .map((m) => [
                m.item,
                m.type,
                <b className={m.qty < 0 ? "st-out" : "st-ok"}>
                  {m.qty > 0 ? `+${m.qty}` : m.qty}
                </b>,
                m.ref,
              ]),
          )
        ) : (
          <div className="hw-card-box hw-empty">
            <b>No movements yet</b>
            <small>Sales and adjustments appear here.</small>
          </div>
        )}
      </>
    ),
    Customers: (
      <div className="hw-card-box hw-list">
        <small>Choose who this order is for.</small>
        {PEOPLE.map((p, i) => (
          <button
            type="button"
            key={p}
            className={`hw-row ${person === i ? "hit" : ""}`}
            onClick={() => setPerson(i)}
          >
            <span>
              <User /> {p}
            </span>
            <span>{i ? `${points[i - 1]} points` : "No loyalty"}</span>
          </button>
        ))}
      </div>
    ),
    Reports: (
      <>
        <small className="hw-date">
          {fmt} · amounts in PKR · voided sales excluded
        </small>
        <div className="hw-tabs">
          {["Today", "Yesterday", "This week", "This month"].map((r) => (
            <button
              type="button"
              key={r}
              className={r === range ? "on" : ""}
              onClick={() => setRange(r)}
            >
              {r}
            </button>
          ))}
        </div>
        {tabs(["Summary", "By item", "By category"], repTab, setRepTab)}
        {repTab === "Summary" && (
          <>
            <div className="hw-kpis">
              {[
                ["Gross sales", rs(report.gross), "Before discounts"],
                ["Discounts", rs(report.discounts), "Offers applied"],
                ["Net sales", rs(report.net), "After discounts, excl. tax"],
                ["Tax collected", rs(report.tax), "Sales tax 16%"],
                ["Returns", rs(0), "0 returns"],
                ["Net after returns", rs(report.revenue), "Sales incl. tax"],
                ["Orders", report.orders, "Completed"],
                [
                  "Average basket",
                  rs(Math.round(report.revenue / report.orders)),
                  "Per order",
                ],
              ].map(([k, v, h]) => (
                <div className="hw-kpi" key={k}>
                  <small>{k}</small>
                  <b>{v}</b>
                  <small>{h}</small>
                </div>
              ))}
            </div>
            <div className="hw-card-box">
              <b>Sales by day</b>
              <small>Completed sales incl. tax, by business date.</small>
              <div className="hw-days">
                {days.map((v, i) => {
                  const d = new Date();
                  d.setDate(d.getDate() - (days.length - 1 - i));
                  return (
                    <span key={i} title={rs(v)}>
                      <small>{Math.round(v / 1000)}k</small>
                      <i
                        className={i && v < days[i - 1] ? "down" : "up"}
                        style={{ height: `${(v / Math.max(...days)) * 70}%` }}
                      />
                      <small>
                        {d.toLocaleDateString("en-GB", { weekday: "short" })}
                      </small>
                    </span>
                  );
                })}
              </div>
            </div>
          </>
        )}
        {repTab === "By item" &&
          table(
            [1, 2],
            ["Item", "Qty", "Sales"],
            MENU.map((m, i) => i)
              .sort((a, b) => report.units[b] - report.units[a])
              .map((i) => [
                MENU[i][0],
                report.units[i],
                rs(report.units[i] * MENU[i][1]),
              ]),
            [
              "Total",
              report.units.reduce((a, b) => a + b, 0),
              rs(report.gross),
            ],
          )}
        {repTab === "By category" &&
          table(
            [1, 2],
            ["Category", "Qty", "Sales"],
            ["Drinks", "Bakery", "Meals"].map((c) => {
              const ids = MENU.map((m, i) => i).filter((i) => GROUPS[i] === c);
              return [
                c,
                ids.reduce((s, i) => s + report.units[i], 0),
                rs(ids.reduce((s, i) => s + report.units[i] * MENU[i][1], 0)),
              ];
            }),
            [
              "Total",
              report.units.reduce((a, b) => a + b, 0),
              rs(report.gross),
            ],
          )}
      </>
    ),
    Settings: (
      <div className="hw-card-box hw-list">
        {Object.entries(opt).map(([k, on]) => (
          <button
            type="button"
            key={k}
            className="hw-row"
            aria-pressed={on}
            onClick={() => setOpt((o) => ({ ...o, [k]: !o[k] }))}
          >
            <span>{k}</span>
            <i className={`hw-switch ${on ? "on" : ""}`} />
          </button>
        ))}
      </div>
    ),
  };

  return (
    <div ref={root} className={`hw ${visible ? "" : "paused"}`}>
      <div className="hw-scene">
        <div className="hw-monitor">
          <div className="hw-bezel">
            <div className="hw-screen" onClickCapture={take}>
              <div className="hw-nav">
                <b>WellCreator</b>
                {NAV.map(([label, Icon]) => (
                  <button
                    type="button"
                    key={label}
                    className={label === shown ? "on" : ""}
                    onClick={() => setView(label)}
                  >
                    <Icon />
                    {label}
                  </button>
                ))}
              </div>
              <div className="hw-main">
                <div className="hw-head">
                  <b>{shown}</b>
                  <label>
                    <Search />
                    <input
                      aria-label="Search products"
                      placeholder="Search products"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setView("Sales");
                      }}
                    />
                  </label>
                </div>
                {views[shown]}
              </div>
            </div>
          </div>
          <div className="hw-neck" />
          <div className="hw-base" />
        </div>
        <div className={`hw-drawer ${step === 7 ? "open" : ""}`}>
          <div>
            <i />
            <em />
            <i />
          </div>
        </div>

        <div className="hw-terminal">
          <div className="hw-lcd" aria-live="polite">
            {step >= 7 ? <Check /> : <Nfc />}
            <b>{rs(step >= 4 ? total : 0)}</b>
            <span>{lcd}</span>
          </div>
          <div className="hw-keys">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "✕", "0", "✓"].map(
              (k) => (
                <button type="button" key={k} onClick={() => press(k)}>
                  {k}
                </button>
              ),
            )}
          </div>
          <div className={`hw-bankcard ${step === 5 ? "tap" : ""}`} />
        </div>

        <div className="hw-printer">
          <div className="hw-feed">
            <div
              className={`hw-paper ${step === 8 && opt["Print receipt"] ? "out" : ""}`}
            >
              {receipt && (
                <>
                  <div className="hw-receipt-brand">
                    <div className="hw-receipt-logo">POS</div>
                    <div>
                      <b>POINT OF SALE</b>
                    </div>
                  </div>
                  <span className="hw-receipt-address">Lahore, Pakistan</span>
                  <div className="hw-rc-meta">
                    <span>Order</span>
                    <span>{receipt.no}</span>
                    <span>Customer</span>
                    <span>{receipt.who}</span>
                    <span>Date</span>
                    <span>{new Date().toLocaleDateString("en-GB")}</span>
                  </div>
                  <div className="hw-rc-head">
                    <span>QTY</span>
                    <span>ITEM</span>
                    <span>AMOUNT</span>
                  </div>
                  {receipt.lines.map((l) => (
                    <div className="hw-rc-item" key={l.i}>
                      <span>{l.q}</span>
                      <span>{l.name}</span>
                      <span>{l.price * l.q}</span>
                    </div>
                  ))}
                  <div className="hw-rc-sum">
                    <div className="hw-row">
                      <span>Subtotal</span>
                      <span>{receipt.subtotal}</span>
                    </div>
                    {receipt.discount > 0 && (
                      <div className="hw-row">
                        <span>Discount</span>
                        <span>-{receipt.discount}</span>
                      </div>
                    )}
                    <div className="hw-row">
                      <span>Tax</span>
                      <span>{receipt.tax}</span>
                    </div>
                  </div>
                  <div className="hw-row hw-grand">
                    <b>TOTAL</b>
                    <b>{rs(receipt.total)}</b>
                  </div>
                  <span className="hw-rc-paid">PAID BY CARD</span>
                  <div className="hw-barcode" />
                  <span className="hw-rc-no">{receipt.no}</span>
                  <span>Thank you, visit again</span>
                </>
              )}
            </div>
          </div>
          <div className="hw-lid" />
          <div className="hw-body">
            <Printer />
          </div>
        </div>
      </div>
      <div className="hw-mode">
        <span>
          {manual
            ? "You are operating the counter."
            : "Auto demo. Click the screen to take over."}
        </span>
        {manual && (
          <button type="button" onClick={resume}>
            Resume auto demo
          </button>
        )}
      </div>
    </div>
  );
}

const cards = (rows) =>
  rows.map(([Icon, title, text]) => ({ Icon: I[Icon], title, text }));
const TRUST = cards([
  ["ShieldCheck", "No hidden charges"],
  ["Eye", "100% transparent"],
  ["Truck", "On-time delivery"],
  ["Headphones", "24/7 support"],
]);
const FEATURES = cards([
  [
    "Package",
    "Inventory management",
    "Track stock live and get low-stock alerts.",
  ],
  ["TrendingUp", "Sales tracking", "See every transaction as it happens."],
  [
    "Users",
    "Customer management",
    "Keep purchase history and loyalty programs.",
  ],
  ["ScanBarcode", "Barcode and QR", "Scan items for quicker billing."],
  ["BadgePercent", "Tax and discounts", "Apply rates and offers at checkout."],
  ["Building2", "Multi-store", "Run all branches from one place."],
  ["UserCog", "Employee roles", "Give each role the right access."],
  ["WifiOff", "Offline and online", "Keep selling when the internet drops."],
]);
const TYPES = cards([
  ["Store", "Retail stores"],
  ["UtensilsCrossed", "Restaurants"],
  ["Pill", "Pharmacies"],
  ["ShoppingCart", "Supermarkets"],
  ["Coffee", "Cafes"],
  ["Shirt", "Clothing stores"],
]);
const COMPARE = [
  ["Billing", "Written or typed by hand", "Tap or scan to add items"],
  ["Stock", "Counted at closing time", "Tracked live with low-stock alerts"],
  ["Reports", "Built manually", "Available in real time"],
  ["Branches", "Managed one by one", "Run from one place"],
];
const SHOWCASE = cards([
  ["Cloud", "Cloud based", "See your business from anywhere, at any time."],
  ["WifiOff", "Offline mode", "Keep billing without an internet connection."],
  ["ShieldCheck", "Secure", "Security designed to protect your data."],
  ["DatabaseBackup", "Automatic backup", "Your data is backed up every day."],
  [
    "MonitorSmartphone",
    "Any device",
    "Use your POS on desktop, tablet or mobile.",
  ],
]);
const FAQ = [
  [
    "What is WellCreator POS?",
    "A point of sale system to manage sales, inventory, customers and reports in real time.",
  ],
  [
    "Can it work offline?",
    "Yes. Offline mode keeps your business running without internet.",
  ],
  [
    "Does it support barcode scanners?",
    "It supports barcode and QR billing. Ask us about your scanner model during the demo.",
  ],
  ["Can I manage multiple branches?", "Yes, with multi-store management."],
  [
    "Does it generate sales reports?",
    "Yes, with detailed reports and analytics.",
  ],
  [
    "How can I request a demo?",
    "Use any Request demo button to reach our contact page.",
  ],
];

const Demo = () => (
  <a href="/contact-us" className="wc-pos-primary-btn">
    Request demo <I.ArrowRight />
  </a>
);
const Section = ({ id, title, children }) => (
  <section id={id}>
    <div className="wc-pos-container">
      <h2>{title}</h2>
      {children}
    </div>
  </section>
);
function useTick(ms = 1400) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setT((v) => v + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return t;
}
const Heading = ({ title, text }) => (
  <>
    <h2>{title}</h2>
    <p className="lv-sub">{text}</p>
  </>
);
const Bar = ({ label, value, shown }) => (
  <div className="lv-bar">
    <span>{label}</span>
    <b>{shown ?? `${value}%`}</b>
    <i>
      <em style={{ width: `${value}%` }} />
    </i>
  </div>
);

function Features() {
  const t = useTick();
  const stock = (start) => start - (t % 12);
  const branch = t % 4;
  const online = t % 6 < 4;
  const off = [5, 10, 15][t % 3];
  const list = [
    [
      "Package",
      "Inventory management",
      "Track stock live and get low-stock alerts.",
      [
        ["Latte beans", 40],
        ["Croissants", 36],
        ["Burger buns", 56],
      ].map(([n, v]) => (
        <Bar key={n} label={n} value={stock(v)} shown={stock(v)} />
      )),
    ],
    [
      "TrendingUp",
      "Sales tracking",
      "See every transaction as it happens.",
      <div className="lv-cols">
        {[35, 55, 45, 75, 60, 90, 70].map((v, i, a) => {
          const h = 30 + ((v + t * 13 + i * 7) % 70);
          const p = 30 + (((a[i - 1] ?? v) + t * 13 + (i - 1) * 7) % 70);
          return (
            <i
              key={i}
              className={i && h < p ? "down" : "up"}
              style={{ height: `${h}%` }}
            />
          );
        })}
      </div>,
    ],
    [
      "Users",
      "Customer management",
      "Keep purchase history and loyalty programs.",
      <>
        <div className="lv-people">
          {["AK", "SM", "RJ", "LT", "ZH"].map((n, i) => (
            <i key={n} className={t % 5 === i ? "on" : ""}>
              {n}
            </i>
          ))}
        </div>
        <small>+{1 + (t % 9)} joined today</small>
      </>,
    ],
    [
      "ScanBarcode",
      "Barcode and QR support",
      "Scan items for quicker billing.",
      <>
        <div className="lv-scan" />
        <small>
          Scanned:{" "}
          {[
            ["Cappuccino", 550],
            ["Brownie", 280],
            ["Croissant", 320],
          ][t % 3].join(", Rs ")}
        </small>
      </>,
    ],
    [
      "BadgePercent",
      "Tax and discounts",
      "Apply rates and offers at checkout.",
      <>
        <strong key={off}>-{off}%</strong>
        <small>
          <s>Rs 1,100</s> Rs {(1100 * (100 - off)) / 100}
        </small>
      </>,
    ],
    [
      "Building2",
      "Multi-store management",
      "Run all branches from one place.",
      <div className="lv-branches">
        {["Main", "North", "Mall", "Airport"].map((n, i) => (
          <span key={n} className={branch === i ? "on" : ""}>
            <i />
            {n}
          </span>
        ))}
      </div>,
    ],
    [
      "UserCog",
      "Employee management",
      "Give each role the right access.",
      ["Ayesha R.", "Bilal M.", "Sara R."].map((n, i) => {
        const s = ["Online", "On break", "Offline"][
          (i + Math.floor(t / 3)) % 3
        ];
        return (
          <div className="lv-line" key={n}>
            <span>{n}</span>
            <b className={s.replace(" ", "")}>{s}</b>
          </div>
        );
      }),
    ],
    [
      "WifiOff",
      "Offline and online",
      "Keep selling when the internet drops.",
      <div className={`lv-net ${online ? "" : "down"}`}>
        {online ? <I.Wifi /> : <I.WifiOff />}
        <b>{online ? "Online" : "Offline"}</b>
        <small>
          {online ? "All sales synced" : `${(t % 6) - 3} sales saved locally`}
        </small>
      </div>,
    ],
  ];
  return (
    <div className="lv-grid four">
      {list.map(([icon, title, text, demo]) => {
        const Icon = I[icon];
        return (
          <article className="lv-card" key={title}>
            <h3>
              <Icon />
              {title}
            </h3>
            <div className="lv-demo">{demo}</div>
            <p>{text}</p>
          </article>
        );
      })}
    </div>
  );
}

function Types() {
  const t = useTick();
  const list = [
    [
      "Store",
      "Retail stores",
      <div className="lv-shelf">
        <i />
      </div>,
    ],
    [
      "UtensilsCrossed",
      "Restaurants",
      ["#24 Burger", "#25 Pasta", "#26 Latte"].map((n, i) => {
        const s = ["New", "Cooking", "Ready"][(i + t) % 3];
        return (
          <div className="lv-line" key={n}>
            <span>{n}</span>
            <b className={s}>{s}</b>
          </div>
        );
      }),
    ],
    [
      "Pill",
      "Pharmacies",
      <>
        <div className="lv-pill" />
        <small>Batch expiry checked</small>
      </>,
    ],
    [
      "ShoppingCart",
      "Supermarkets",
      <>
        <div className="lv-dots">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} className={i <= t % 5 ? "on" : ""} />
          ))}
        </div>
        <I.ShoppingCart className="lv-big lv-roll" />
      </>,
    ],
    [
      "Coffee",
      "Cafes",
      <div className="lv-cafe">
        <I.Coffee className="lv-big lv-steam" />
        <b>Order #{101 + (t % 20)}</b>
      </div>,
    ],
    [
      "Shirt",
      "Clothing stores",
      <div className="lv-rail">
        {[0, 1, 2].map((i) => (
          <I.Shirt key={i} className="lv-big" />
        ))}
      </div>,
    ],
  ];
  return (
    <div className="lv-grid three">
      {list.map(([icon, title, demo]) => {
        const Icon = I[icon];
        return (
          <article className="lv-card" key={title}>
            <div className="lv-demo tall">{demo}</div>
            <h3>
              <Icon />
              {title}
            </h3>
          </article>
        );
      })}
    </div>
  );
}

function Analytics({ sales }) {
  const [range, setRange] = useState("Today");
  const t = useTick(2000);
  const today = range === "Today";
  const report = summary(range, sales);
  const bars = today ? [38, 58, 48, 85, 70, 95] : [52, 64, 60, 72, 88, 80];
  const last = Math.min(100, 70 + sales.length * 4 + (t % 4) * 3);
  return (
    <>
      <div className="lv-tabs">
        {["Today", "Week"].map((r) => (
          <button
            type="button"
            key={r}
            className={r === range ? "on" : ""}
            onClick={() => setRange(r)}
          >
            {r}
          </button>
        ))}
      </div>
      <div className="lv-grid four">
        {[
          ["Revenue", rs(report.revenue)],
          ["Orders", report.orders],
          ["Products", 9],
          ["Customers", (today ? 64 : 412) + WAVE[(t + 3) % WAVE.length]],
        ].map(([k, v], i) => (
          <div className="lv-card" key={k}>
            <small>{k}</small>
            <h3>{v}</h3>
            <Trend t={t} i={i} />
          </div>
        ))}
      </div>
      <div className="lv-report">
        <div className="lv-card lv-cols" role="img" aria-label="Sales graph">
          {[...bars, last].map((v, i) => {
            const d = WAVE[(t + i) % WAVE.length];
            return (
              <i
                key={i}
                className={d > 0 ? "up" : "down"}
                style={{ height: `${Math.max(12, Math.min(100, v + d * 2))}%` }}
              />
            );
          })}
        </div>
        <div className="lv-card">
          <h3>Target progress</h3>
          <Bar
            label="Daily sales goal"
            value={Math.min(100, 72 + sales.length * 2)}
          />
          <Bar label="Stock accuracy" value={96} />
          <Bar label="Peak-hour coverage" value={58 + (t % 5)} />
          <h3>Recent transactions</h3>
          {!sales.length && (
            <small>Sales from the monitor above appear here.</small>
          )}
          {sales.slice(0, 4).map((s) => (
            <div className="lv-line" key={s.no}>
              <span>{s.name}</span>
              <span>Rs {s.total.toLocaleString("en-PK")}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Why() {
  const list = [
    [
      "MousePointerClick",
      "Easy to use",
      "A clear screen your staff can learn quickly.",
      "click",
    ],
    [
      "Zap",
      "Fast transactions",
      "Add items and take payment in a few taps.",
      "zap",
    ],
    ["Lock", "Secure payments", "Built to protect your business data.", "ring"],
    ["BarChart3", "Real-time reports", "Know what is selling today.", "grow"],
    ["Headphones", "Reliable support", "Help is available 24/7.", "ring"],
    ["Receipt", "Transparent pricing", "No hidden charges.", "print"],
  ];
  return (
    <div className="lv-grid three">
      {list.map(([icon, title, text, motion]) => {
        const Icon = I[icon];
        return (
          <article className="lv-card" key={title}>
            <span className={`lv-icon ${motion}`}>
              <Icon />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        );
      })}
    </div>
  );
}

function Connected() {
  const t = useTick(2800);
  const [pinned, setPinned] = useState(null);
  const list = [
    [
      "Cloud",
      "Cloud based",
      "Sign in to see your business from anywhere, at any time.",
      <div className="lv-sync">
        <I.Cloud />
        <i />
        <I.Monitor />
      </div>,
    ],
    [
      "WifiOff",
      "Offline mode",
      "Keep billing even without an internet connection.",
      <div className="lv-sync">
        <div className="lv-scan small" />
        <small>Saving offline</small>
      </div>,
    ],
    [
      "ShieldCheck",
      "Secure and reliable",
      "Security designed to protect your data.",
      <div className="lv-sync">
        <I.ShieldCheck className="lv-big lv-steam" />
      </div>,
    ],
    [
      "DatabaseBackup",
      "Automatic backup",
      "Your data is backed up every day.",
      <div className="lv-fill">
        <i />
      </div>,
    ],
    [
      "MonitorSmartphone",
      "Any device",
      "Use your POS on desktop, tablet or mobile.",
      <div className="lv-sync">
        <I.Monitor />
        <I.Tablet />
        <I.Smartphone />
      </div>,
    ],
  ];
  const active = pinned ?? t % list.length;
  return (
    <>
      <div className="lv-grid five">
        {list.map(([icon, title, , demo], i) => {
          const Icon = I[icon];
          return (
            <button
              type="button"
              key={title}
              className={`lv-card ${i === active ? "active" : ""}`}
              aria-pressed={i === pinned}
              onClick={() => setPinned(i === pinned ? null : i)}
            >
              <span className="lv-icon">
                <Icon />
              </span>
              {demo}
              <b>{title}</b>
            </button>
          );
        })}
      </div>
      <p className="lv-detail" key={active}>
        {list[active][2]}
      </p>
      <div className="lv-center">
        <Demo />
      </div>
    </>
  );
}

const WAVE = [4, 7, -3, 5, -6, 8, -2];
function Trend({ t, i }) {
  const d = WAVE[(t + i * 2) % WAVE.length];
  return (
    <em key={d} className={`trend ${d > 0 ? "up" : "down"}`}>
      {d > 0 ? <I.TrendingUp /> : <I.TrendingDown />}
      {Math.abs(d)}%
    </em>
  );
}

const BIZ = [
  ["Coffee", "Cafe / Bakery", "Quick counter billing with sizes and add-ons."],
  [
    "UtensilsCrossed",
    "Casual Dining",
    "Table orders and kitchen tickets in one flow.",
  ],
  ["Pizza", "Pizzeria", "Build pizzas by size, crust and toppings."],
  ["ChefHat", "Fine Dining", "Serve course by course and split bills."],
  ["Martini", "Bar / Lounge", "Open tabs and happy hour pricing."],
  ["Beer", "Brewery", "Track kegs, taps and pour sizes."],
  ["Truck", "Food Truck", "Keep selling on the road, even offline."],
  ["BedDouble", "Hotel", "Charge meals and services to a room."],
];
const PERKS = [
  ["Cloud", "Cloud Based", "Access your business from anywhere, anytime."],
  ["WifiOff", "Offline Mode", "Keep running even without internet."],
  [
    "ShieldCheck",
    "Secure & Reliable",
    "Security designed to protect your data.",
  ],
  ["DatabaseBackup", "Automatic Backup", "Your data is backed up every day."],
];

function BusinessType() {
  const t = useTick(2600);
  const [picked, setPicked] = useState(null);
  const active = picked ?? t % BIZ.length;
  return (
    <section className="bt">
      <div className="wc-pos-container">
        <h2>Choose your business type</h2>
        <div className="bt-tabs">
          {BIZ.map(([icon, name], i) => {
            const Icon = I[icon];
            return (
              <button
                type="button"
                key={name}
                className={i === active ? "on" : ""}
                aria-pressed={i === active}
                onClick={() => setPicked(i)}
              >
                <Icon />
                {name}
              </button>
            );
          })}
        </div>
        <p className="bt-note" key={active}>
          {BIZ[active][2]}
        </p>
        <div className="bt-perks">
          {PERKS.map(([icon, title, text]) => {
            const Icon = I[icon];
            return (
              <article key={title}>
                <span>
                  <Icon />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const CATS = [
  ["CupSoda", "Beverages", "Cold drink", 250],
  ["Hamburger", "Burger", "Cheese burger", 890],
  ["Pizza", "Pizza", "Pizza slice", 450],
  ["CakeSlice", "Desserts", "Cupcake", 300],
  ["Popcorn", "Fries", "French fries", 320],
  ["Sandwich", "Combo", "Combo meal", 1150],
  ["Coffee", "Coffee", "Cappuccino", 450],
  ["Donut", "Donuts", "Glazed donut", 220],
];
const CAT_HUES = [
  "#d93636",
  "#c9772b",
  "#e8590c",
  "#d6336c",
  "#e0a100",
  "#2f9e44",
  "#8b5a2b",
  "#a64d79",
];
const AUTO = [6, 1, 4];

function AllInOne() {
  const t = useTick(1300);
  const [own, setOwn] = useState(null); // null while the demo runs
  const [paid, setPaid] = useState(false);
  const phase = t % 7;
  const cart =
    own ??
    Object.fromEntries(AUTO.slice(0, Math.min(phase, 3)).map((i) => [i, 1]));
  const done = own ? paid : phase >= 5;
  const rows = Object.entries(cart).map(([i, q]) => [CATS[i], q, i]);
  const total = rows.reduce((s, [c, q]) => s + c[3] * q, 0);
  const add = (i) => {
    const base = own && !paid ? own : {};
    setOwn({ ...base, [i]: (base[i] || 0) + 1 });
    setPaid(false);
  };
  return (
    <section className="aio">
      <div className="wc-pos-container aio-row">
        <div>
          <span className="wc-pos-label">All-in-one solution</span>
          <h2>Everything You Need in One Powerful POS</h2>
          <p>
            WellCreator POS is built for retail stores, restaurants, pharmacies
            and supermarkets. Manage everything from one place.
          </p>
          <ul>
            {[
              "User-friendly interface",
              "Barcode & QR support",
              "Works online & offline",
              "Tax & discount management",
              "Multi-store management",
              "Role-based access",
            ].map((x) => (
              <li key={x}>
                <I.CircleCheckBig />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="aio-stage">
          <div className="aio-screen">
            <div className="aio-cats">
              {CATS.map(([icon, name], i) => {
                const Icon = I[icon] || I.Utensils;
                return (
                  <button
                    type="button"
                    key={name}
                    className={cart[i] ? "on" : ""}
                    onClick={() => add(i)}
                  >
                    <Icon color={CAT_HUES[i]} />
                    {name}
                  </button>
                );
              })}
            </div>
            <div className="aio-cart">
              <b>Cart</b>
              <div>
                {rows.map(([c, q, i]) => (
                  <p key={i}>
                    <span>
                      {q} × {c[2]}
                    </span>
                    <span>{c[3] * q}</span>
                  </p>
                ))}
                {!rows.length && <p>Tap a category</p>}
              </div>
              <p className="sum">
                <span>Total</span>
                <span>Rs {total.toLocaleString("en-PK")}</span>
              </p>
              <button
                type="button"
                disabled={!total || done}
                onClick={() => setPaid(true)}
              >
                {done ? "Paid" : "Checkout"}
              </button>
              {own && (
                <button
                  type="button"
                  className="link"
                  onClick={() => {
                    setOwn(null);
                    setPaid(false);
                  }}
                >
                  Resume demo
                </button>
              )}
            </div>
          </div>
          <div className="aio-printer">
            <div className="aio-slip">
              <p className={done ? "out" : ""}>
                WELLCREATOR
                <br />
                Rs {total}
                <br />
                PAID
              </p>
            </div>
            <I.Printer />
          </div>
          <div className={`aio-scanner ${done ? "" : "live"}`}>
            <svg viewBox="0 0 80 90" aria-hidden="true">
              <path
                d="M30 40 L52 40 L62 80 Q63 86 57 87 L46 88 Q41 88 40 83 Z"
                fill="#22242c"
              />
              <path
                d="M34 46 Q27 55 37 60"
                fill="none"
                stroke="#4a4e5c"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M10 18 Q12 8 26 8 L58 12 Q72 16 70 30 Q68 44 52 43 L20 40 Q9 38 10 18 Z"
                fill="#33363f"
              />
              <path
                d="M24 13 L56 16 Q62 18 63 22"
                fill="none"
                stroke="#8b90a0"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <rect x="8" y="17" width="9" height="22" rx="4" fill="#0b0c10" />
              <rect
                x="10"
                y="20"
                width="3"
                height="16"
                rx="1.5"
                fill="#e5484d"
              />
              <circle cx="52" cy="27" r="3" fill="#3ddc84" />
            </svg>
            <i />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function WellCreatorPOS() {
  const [demo, setDemo] = useState(0);
  const [faq, setFaq] = useState(0);
  const [sales, setSales] = useState([]);
  const addSale = (s) => setSales((all) => [s, ...all].slice(0, 50));

  return (
    <main className="wc-pos-page">
      <section className="wc-pos-hero">
        <div className="wc-pos-container wc-pos-hero-row">
          <div>
            <span className="wc-pos-label">Point of sale system</span>
            <h1>
              Smart POS System for <strong>Modern Business</strong>
            </h1>
            <p>
              Manage sales, inventory, customers and reports in real time with
              WellCreator POS. Fast, reliable and easy to use.
            </p>
            <div className="wc-pos-actions">
              <Demo />
              <button
                type="button"
                className="wc-pos-outline-btn"
                onClick={() => setDemo((d) => d + 1)}
              >
                <I.Play /> Watch overview
              </button>
            </div>
            <ul>
              {TRUST.map(({ Icon, title }) => (
                <li key={title}>
                  <Icon />
                  {title}
                </li>
              ))}
            </ul>
          </div>
          <PosHardware key={demo} onSale={addSale} />
        </div>
      </section>

      <BusinessType />
      <AllInOne />

      <section id="features">
        <div className="wc-pos-container">
          <Heading
            title="Features for daily business"
            text="The tools behind the counter, working right now."
          />
          <Features />
        </div>
      </section>

      <section>
        <div className="wc-pos-container">
          <Heading
            title="Analytics and reporting"
            text="Demo data. Every sale completed on this page is added."
          />
          <Analytics sales={sales} />
        </div>
      </section>
      <section>
        <div className="wc-pos-container">
          <Heading
            title="Why choose WellCreator POS"
            text="Practical reasons for a busy counter."
          />
          <Why />
        </div>
      </section>
      <section>
        <div className="wc-pos-container">
          <Heading
            title="Your business stays connected"
            text="Cards cycle automatically. Select one to pin it."
          />
          <Connected />
        </div>
      </section>

      <Section title="Frequently asked questions">
        <div className="wc-pos-faq">
          {FAQ.map(([q, a], i) => (
            <div key={q}>
              <button
                type="button"
                aria-expanded={faq === i}
                onClick={() => setFaq(faq === i ? -1 : i)}
              >
                {q}
                {faq === i ? <I.Minus /> : <I.Plus />}
              </button>
              {faq === i && <p>{a}</p>}
            </div>
          ))}
        </div>
        <div className="wc-pos-cta">
          <h3>Ready to transform your business?</h3>
          <Demo />
        </div>
      </Section>
    </main>
  );
}
