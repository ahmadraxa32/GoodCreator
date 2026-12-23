import React, { useEffect, useRef } from "react";
import {
  Stethoscope,
  Sparkles,
  Dumbbell,
  GraduationCap,
  CarFront,
  CalendarDays,
  BriefcaseBusiness,
} from "lucide-react";
import "./Bookings.scss";

// Frontend-only demo data. Nothing here talks to a backend.
// [selector, seconds, one message list per matched element]
const FEEDS = [
  [
    ".inline-list li",
    4,
    [
      ["12 active", "Court hire edited"],
      ["8 on shift", "1 on break"],
      ["5 of 6 free", "Room 2 in use"],
      ["Breaks synced", "Holiday added"],
      ["24 today", "1 moved"],
      ["3 online now", "1 at the desk"],
      ["46 sent", "1 sending"],
      ["9 queued", "2 replies"],
      ["£18 paid", "£6 refunded"],
      ["Rota updated", "Shift swapped"],
      ["Next: Mon 08:00", "Report ready"],
      ["Email sent", "WhatsApp read"],
    ],
  ],
  [
    ".chip-item",
    5,
    [
      ["14 today", "15 today"],
      ["22 today", "23 today"],
      ["31 today", "32 today"],
      ["9 today", "10 today"],
      ["6 out", "7 out"],
      ["2 tonight", "3 tonight"],
      ["11 today", "12 today"],
    ],
  ],
  [
    ".ind__head",
    4,
    [
      [
        "Healthcare · New patient appointment confirmed",
        "Beauty & wellness · Salon appointment confirmed",
        "Fitness · New gym class booking received",
        "Education · New course session reserved",
        "Rentals · Vehicle reservation confirmed",
        "Events · Venue booking confirmed",
        "Professional services · Client consultation booked",
      ],
    ],
  ],
  [
    ".feature-item",
    3.5,
    [
      ["Clash refused: Court 2, 13:30", "Booking moved to 15:00"],
      ["Visitor choosing a time", "Customer rescheduled online"],
      ["Dr Lee: with patient", "Room 1: ready"],
      ["Deposit £4.32 received", "Refund £18.00 sent"],
      ["Reminder delivered", "Confirmation opened"],
      ["Yoga: 9 of 12 places", "Yoga: 10 of 12 places"],
      ["New WhatsApp from Ada", "Intake form signed"],
      ["Revenue report refreshed", "Retention report refreshed"],
      ["North branch: 7 bookings", "Riverside: 11 bookings"],
      ["Brand colours applied", "book.yourcompany.com online"],
    ],
  ],
  [
    ".step-item",
    4,
    [
      ["Adding services…", "6 services saved"],
      ["Setting hours…", "Rules saved"],
      ["Link shared", "First booking in"],
    ],
  ],
  [
    ".timeline-item",
    4.5,
    [
      ["Sent to Ada", "Sent to Sam"],
      ["Scheduled: 4", "Delivered: 4"],
      ["2 replies", "5-star reply"],
      ["Processing…", "Paid"],
    ],
  ],
  [
    ".growth-item",
    4,
    [
      ["North 7 · Riverside 11", "North 8 · Riverside 12"],
      ["Applying logo…", "Brand live"],
      ["Bookings, last 7 days"],
      ["Pack sold: 10 credits", "Membership renewed"],
      ["Weekly yoga: 8 dates", "Tue 10:00 repeats"],
      ["3 may be drifting", "1 won back"],
    ],
  ],
  [
    ".plan",
    3,
    [
      ["32 of 50 bookings used", "33 of 50 bookings used"],
      ["7 of 10 staff on shift", "WhatsApp reminder sent"],
      ["Webhook: booking.created", "SSO sign-in: staff"],
    ],
  ],
  [
    ".final .wrap",
    3.5,
    [["Ada booked Court 2", "Sam paid a deposit", "Priya joined a class"]],
  ],
];

const PEOPLE = [
  ["Ada O.", "Court 2"],
  ["Sam K.", "Check-up"],
  ["Priya S.", "Yoga"],
  ["Leo M.", "Massage"],
];
const STATUS = ["Pending", "Confirmed", "Checked in", "Completed"];

function useLiveDemo(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const all = (s) => [...root.querySelectorAll(s)];
    const one = (s) => root.querySelector(s);
    const added = [];
    const originals = new Map();
    const jobs = [];

    const add = (parent, tag, cls, html = "") => {
      const el = document.createElement(tag);
      el.className = cls;
      el.innerHTML = html; // static strings from this file only
      parent.appendChild(el);
      added.push(el);
      return el;
    };
    const keep = (el) => {
      if (el && !originals.has(el))
        originals.set(el, [el.innerHTML, el.className]);
    };
    const set = (el, text) => {
      if (!el) return;
      keep(el);
      el.textContent = text;
    };
    const job = (el, seconds, fn, delay = 0) => {
      if (el)
        jobs.push({
          el,
          every: Math.round(seconds * 2),
          wait: delay * 2,
          n: 0,
          fn,
        });
    };

    // A status line in every content block
    FEEDS.forEach(([selector, seconds, lists]) => {
      all(selector).forEach((el, i) => {
        const list = lists[i % lists.length];
        const contextClass = el.matches(".plan")
          ? "pricing"
          : el.matches(".feature-item")
            ? "feature"
            : el.matches(".chip-item")
              ? "industry"
              : el.matches(".step-item")
                ? "steps"
                : el.matches(".timeline-item")
                  ? "timeline"
                  : el.matches(".growth-item")
                    ? "growth"
                    : el.matches(".inline-list li")
                      ? "list"
                      : "general";

        const out = add(el, "output", `live-tag live-tag--${contextClass}`);
        out.setAttribute("aria-live", "off");
        const getTone = (message) => {
          const value = message.toLowerCase();

          if (/refused|clash|cancel|error|failed|refund/.test(value))
            return "red";

          if (
            /paid|payment|active|confirmed|completed|ready|sent|saved|free|online|renewed/.test(
              value,
            )
          )
            return "green";

          if (/report|revenue|£|price|deposit/.test(value)) return "amber";

          if (/whatsapp|reply|message|customer|booking/.test(value))
            return "purple";

          if (/staff|shift|room|court|schedule|holiday/.test(value))
            return "teal";

          return "blue";
        };

        const updateTag = (message) => {
          out.textContent = message;
          out.dataset.tone = getTone(message);
        };

        updateTag(list[0]);
        job(el, seconds + (i % 4) * 0.5, (n) => {
          updateTag(list[n % list.length]);
          out.style.setProperty("--p", `${35 + ((n * 17 + i * 11) % 65)}%`);
          out.classList.toggle("flip");
        });
      });
    });

    // Highlight that walks through each group
    [
      [".chips", ".chip-item"],
      [".feats", ".feature-item"],
      [".steps", ".step-item"],
      [".timeline", ".timeline-item"],
      [".plans", ".plan"],
      [".ticks", "li"],
    ].forEach(([p, c]) => {
      const parent = one(p);
      if (!parent) return;
      const kids = [...parent.querySelectorAll(c)];
      job(parent, 3, (n) =>
        kids.forEach((k, i) =>
          k.classList.toggle("is-live", i === n % kids.length),
        ),
      );
    });

    // Hero calendar
    const slots = all(".hero .slot-item");
    const days = all(".hero .day-item");
    [...slots, ...days].forEach(keep);
    job(
      one(".ui--main"),
      2.5,
      (n) => {
        const s = (n + 2) % slots.length;
        const d = (Math.floor(n / slots.length) + 2) % days.length;
        slots.forEach((el, i) => {
          el.classList.toggle("on", i === s);
          el.classList.toggle(
            "taken",
            i === (s + slots.length - 1) % slots.length,
          );
        });
        days.forEach((el, i) => el.classList.toggle("on", i === d));
        set(
          one(".cta-row small"),
          n % 2 ? `${slots[s].textContent} held for you` : "£18.00 paid · card",
        );
      },
      3,
    );

    // Revenue and reminder (start after the page's own intro animations)
    job(
      one(".ui--stat"),
      4,
      (n) =>
        set(
          one(".stat-value"),
          `£${(2515 + (n % 20) * 18).toLocaleString("en-GB")}`,
        ),
      4,
    );
    const notes = [
      "Court 2 is yours at 15:00 tomorrow, Ada.",
      "Sam, your check-up is confirmed.",
      "Priya, one yoga place just opened.",
    ];
    job(
      one(".ui--note"),
      5,
      (n) => set(one(".ui--note-message"), notes[n % notes.length]),
      20,
    );
    const tags = [
      "Club membership · 20% off",
      "Membership renewed · Ada",
      "Recurring · Tuesdays 10:00",
    ];
    job(
      one(".ui--tag"),
      4.5,
      (n) => set(one(".ui--tag"), tags[n % tags.length]),
      5,
    );

    // Availability check
    const checks = all(".schedule-check");
    job(one(".ui--sched"), 2, (n) => {
      checks.forEach((el, i) =>
        el.classList.toggle("is-live", i === n % checks.length),
      );
      const booked = 3 + (Math.floor(n / checks.length) % 3);
      set(checks[3]?.querySelector("i"), `${booked} patients`);
      set(checks[5]?.querySelector("i"), `${9 - booked} times`);
    });

    // Appointment board fills the empty space beside the Growth list
    const growthHead = one(".growth > div");
    if (growthHead) {
      const board = add(
        growthHead,
        "div",
        "live-board",
        "<b>Today’s appointments (demo)</b>",
      );
      const rows = PEOPLE.map(([name, what]) =>
        add(board, "p", "live-row", `<span>${name} · ${what}</span><i></i>`),
      );
      const paint = (n) =>
        rows.forEach((row, i) => {
          const k = (n + i) % STATUS.length;
          row.dataset.state = k;
          row.lastChild.textContent = STATUS[k];
        });
      paint(0);
      job(board, 3, paint);
    }

    // Analytics bars
    const analytics = all(".growth-item")[2];
    if (analytics) {
      const chart = add(analytics, "div", "live-bars", "<i></i>".repeat(7));
      const paint = (n) =>
        [...chart.children].forEach((bar, i) => {
          bar.style.height = `${25 + ((i * 29 + n * 13) % 75)}%`;
        });
      paint(0);
      job(chart, 2.5, paint);
    }

    const copy = one(".hero__copy");
    if (copy)
      add(copy, "p", "live-note", "Live activity on this page is demo data.");

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const visible = new Set();
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver((entries) =>
            entries.forEach((e) =>
              e.isIntersecting
                ? visible.add(e.target)
                : visible.delete(e.target),
            ),
          )
        : null;
    jobs.forEach((j) =>
      observer ? observer.observe(j.el) : visible.add(j.el),
    );

    // One shared clock; off-screen blocks and hidden tabs are skipped
    let tick = 0;
    const timer = reduced
      ? null
      : setInterval(() => {
          if (document.hidden) return;
          tick += 1;
          jobs.forEach((j) => {
            if (tick > j.wait && tick % j.every === 0 && visible.has(j.el))
              j.fn(++j.n);
          });
        }, 500);

    return () => {
      clearInterval(timer);
      observer?.disconnect();
      added.forEach((el) => el.remove());
      originals.forEach(([html, cls], el) => {
        el.innerHTML = html;
        el.className = cls;
      });
      all(".is-live").forEach((el) => el.classList.remove("is-live"));
    };
  }, [rootRef]);
}

const SIGNUP = "https://bookings.Wellcreator.com/signup";

const SETUP = [
  ["Services", "and booking types"],
  ["Staff", "and their hours"],
    ["Customer bookings", "online or at the desk"],
  ["Availability", "with breaks and time off"],
  ["Appointments", "on a team calendar"],
    ["Rooms", "and equipment"],

];
const AUTO = [
  ["Confirmations", "sent at once"],
  ["Follow-ups", "after the visit"],
  ["Payments", "and refunds handled"],
  ["Staff scheduling", "with self-service"],
  ["Reporting", "sent on a schedule (Pro)"],
  ["Reminders", "by email, SMS and WhatsApp"],
];
const CHECKS = [
  ["Opening hours", "9:00 am to 5:00 pm"],
  ["Dr Lee", "Lunch at 12:00pm"],
  ["Room 1", "Free All Day"],
  ["Already booked", "3 patients"],
  ["Your rules", "15 min between"],
  ["Free to book", "6 times"],
];

const INDUSTRIES = [
  ["healthcare", "Healthcare"],
  ["beauty", "Beauty & wellness"],
  ["fitness", "Fitness & sport"],
  ["education", "Education"],
  ["rentals", "Rentals"],
  ["events", "Events & venues"],
  ["professional", "Professional services"],
];

const INDUSTRY_ICONS = {
  healthcare: Stethoscope,
  beauty: Sparkles,
  fitness: Dumbbell,
  education: GraduationCap,
  rentals: CarFront,
  events: CalendarDays,
  professional: BriefcaseBusiness,
};

const IndustryIcon = ({ type }) => {
  const Icon = INDUSTRY_ICONS[type];
  if (!Icon) return null;
  return <Icon className="industry-svg" strokeWidth={1.8} aria-hidden="true" />;
};

const FEATURES = [
  [
    "Smart Booking Management",
    "Services inherit rules from their booking type. Drag bookings on the team calendar; clashes are refused.",
    "Free",
  ],
  [
    "Online Booking Pages",
    "In your colours, with your prices and free times. Customers can change or cancel their own bookings.",
    "Free",
  ],
  [
    "Staff & Resource Scheduling",
    "People, rooms, equipment and vehicles, with working hours, breaks and holidays.",
    "Free",
  ],
  [
    "Online Payments & Deposits",
    "Full payment, deposits or pay on the day by card (Stripe) or PayPal. Refund in a click or by policy.",
    "Free",
  ],
  [
    "Reminders & Notifications",
    "Email confirmations and reminders; SMS and WhatsApp on Pro.",
    "Free · Pro",
  ],
  [
    "Classes & Memberships",
    "Class timetables and recurring bookings on Free; memberships, packages and credit packs on Pro.",
    "Free · Pro",
  ],
  [
    "Customer Management",
    "Customer accounts, a two-way inbox for email, text and WhatsApp, and intake forms with signatures.",
    "Pro",
  ],
  [
    "Reports & Analytics",
    "Fifteen reports from revenue to retention, filterable by service, location or person.",
    "Free",
  ],
  [
    "Multi-location",
    "Branches with their own staff and rooms; staff can work at more than one.",
    "Pro",
  ],
  [
    "White-label & Custom Domain",
    "Your logo, colours and wording, then your own address like book.yourcompany.com.",
    "Pro · Business",
  ],
];
const STEPS = [
  [
    "Set up your business and services",
    "Pick a starting point, then add services, prices and hours.",
  ],
  [
    "Configure schedules, staff and rules",
    "Lengths, gaps, notice, deposits and cancellation terms.",
  ],
  ["Share your page and take bookings", "Send your link and let it run."],
];
const TIMELINE = [
  ["Straight away", "You're booked"],
  ["The day before", "See you at 15:00"],
  ["2 hours after", "How did it go?"],
  ["Payment", "£4.32 deposit paid · £10.08 on the day"],
];
const GROWTH = [
  ["Multiple locations", "Grow from one site to many."],
  ["Custom branding", "Your name on the door."],
  ["Analytics", "See what's working, by service."],
  ["Memberships & packages", "Sell memberships, packages and class credits."],
  ["Recurring bookings", "Weekly classes and regular appointments in one go."],
  ["Retention", "Customer insights show who may be drifting away."],
];
const PLANS = [
  {
    name: "Free",
    price: "£0",
    per: " for ever",
    cta: "Start free",
    items: [
      "2 bookable staff",
      "1 location",
      "50 bookings a month",
      "Online booking page",
    ],
  },
  {
    name: "Pro",
    price: "£9.99",
    per: " per-month",
    cta: "Try Pro free for 14 days",
    hot: true,
    items: [
      "10 bookable staff",
      "3 locations",
      "Unlimited bookings",
      "Text & WhatsApp messages",
      "Memberships & packages",
    ],
  },
  {
    name: "Business",
    price: "£24.99",
    per: " per-month",
    cta: "Get started",
    items: [
      "Unlimited staff & locations",
      "Your own domain",
      "API & webhooks",
      "Single sign-on",
    ],
  },
];

const List = ({ items }) => (
  <ul className="inline-list">
    {items.map(([b, t]) => (
      <li key={b}>
        <b>{b}</b> {t}
      </li>
    ))}
  </ul>
);

const Bookings = () => {
  const bookingsRef = useRef(null);
  useLiveDemo(bookingsRef);

  // Revenue count-up on load
  useEffect(() => {
    const stat = bookingsRef.current?.querySelector(".stat-value");
    if (!stat || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    let frame;
    const start = performance.now();
    const step = (time) => {
      const p = Math.min(1, Math.max(0, (time - start) / 1400));
      stat.textContent =
        "£" + Math.round(2515 * (1 - (1 - p) ** 3)).toLocaleString("en-GB");
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="bookings-page" ref={bookingsRef}>
      <main>
        <section className="hero wrap">
          <div className="hero__copy">
            <p className="eyebrow">Bookings</p>
            <h1 className="hero-title">
              Bookings that <span>run themselves.</span>
            </h1>
            <p className="lead">
              Customers book and pay online, day or night. Reminders,
              follow-ups, memberships and reports take care of themselves. Set
              up your services, staff and rooms once.
            </p>
            <div className="actions">
              <a className="btn btn--primary" href={SIGNUP}>
                Get Started
              </a>
              <a className="btn btn--ghost" href="#features">
                Explore Features
              </a>
            </div>
            <ul className="ticks">
              <li>Book and pay online</li>
              <li>Email, SMS and WhatsApp reminders</li>
              <li>Your brand, your domain</li>
            </ul>
          </div>

          <div className="hero__ui" aria-label="Sample booking interface">
            <div className="ui ui--main">
              <div className="ui__bar">
                <span className="dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <b>Baseline Tennis Club</b>
                <em>Book online</em>
              </div>
              <div className="ui__row">
                <span>Court hire · 60 min · Court 2</span>
                <b>£18</b>
              </div>
              <div className="days">
                {["Mon", "Tue", "Wed", "Thu"].map((d, i) => (
                  <span key={d} className={`day-item${i === 2 ? " on" : ""}`}>
                    {d}
                    <b>{i + 5}</b>
                  </span>
                ))}
              </div>
              <div className="slots">
                {["09:30", "11:00", "13:30", "15:00", "16:30", "17:15"].map(
                  (t, i) => (
                    <i key={t} className={`slot-item${i === 2 ? " on" : ""}`}>
                      {t}
                    </i>
                  ),
                )}
              </div>
              <div className="cta-row">
                <span>Confirm booking</span>
                <small>£18.00 paid · card</small>
              </div>
            </div>
            <div className="ui ui--note fl">
              <small className="note-label">Reminder · WhatsApp</small>
              <span className="ui--note-message">
                Court 2 is yours at 15:00 tomorrow, Ada. Tap to move it.
              </span>
            </div>
            <div className="ui ui--stat fl">
              <small>This week</small>
              <b className="stat-value">£2,515</b>
              <em>+18%</em>
            </div>
            <div className="ui ui--tag fl">Club membership · 20% off</div>
            <p className="sample">Sample interface</p>
          </div>
        </section>

        <section className="band how-section">
          <div className="wrap">
            <div className="how-heading">
              <p className="eyebrow">How it works</p>
              <h2 className="section-heading">
                Describe your business once. It works out the rest.
              </h2>
              <p className="muted">
                Every free time and every price is worked out live from your
                set-up, so customers only see what is really available.
              </p>
            </div>

            <div className="how-grid">
              <div className="how-setup">
                <h3 className="booking-subheading">
                  Everything your business needs
                </h3>
                <List items={SETUP} />
              </div>

              <div className="how-demo">
                <div
                  className="ui ui--sched"
                  aria-label="Sample availability check"
                >
                  <div className="ui__bar">
                    <b>Check-up · 30 min · Dr Lee</b>
                    <em>Tue 6 Oct</em>
                  </div>
                  {CHECKS.map(([a, b], i) => (
                    <div
                      key={a}
                      className={`schedule-check${i === 5 ? " chk--ok" : ""}`}
                    >
                      <span>{a}</span>
                      <i>{b}</i>
                    </div>
                  ))}
                  <small className="muted">
                    Checked again as it's booked, so two people can never take
                    the same slot.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ind">
          <div className="wrap">
            <div className="ind__head">
              <p className="eyebrow">Industries we serve</p>
              <h2 className="section-heading">
                One booking platform. Every kind of business.
              </h2>
              <p className="muted">
                Ready-made booking experiences for 174 kinds of business. Manage
                appointments, schedules, resources and customers from one place.
              </p>
            </div>

            <ul className="chips">
              {INDUSTRIES.map(([icon, name]) => (
                <li key={name} className={`chip-item chip-item--${icon}`}>
                  <span className="ico">
                    <IndustryIcon type={icon} />
                  </span>
                  <span className="chip-label">{name}</span>
                  <span className="chip-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="17" height="17">
                      <path
                        d="M5 12h14m-6-6 6 6-6 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </li>
              ))}
            </ul>

            <p className="ind__note">
              Also supports pets, food & drink, home & car repairs, technology,
              public services and much more.
            </p>
          </div>
        </section>

        <section className="band band--dark" id="features">
          <div className="wrap">
            <p className="eyebrow">Features</p>
            <h2 className="section-heading">
              Everything around the booking, handled.
            </h2>
            <ol className="feats">
              {FEATURES.map(([h, p, plan]) => (
                <li key={h} className="feature-item">
                  <h3 className="booking-subheading">{h}</h3>
                  <p>{p}</p>
                  <em>{plan}</em>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap steps-sec">
          <p className="eyebrow">Get started</p>
          <h2 className="section-heading">Open for bookings in three steps.</h2>
          <ol className="steps">
            {STEPS.map(([h, p], i) => (
              <li key={h} className="step-item">
                <span>{i + 1}</span>
                <h3 className="booking-subheading">{h}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="band automation-section">
          <div className="wrap automation-wrap">
            <div className="automation-heading">
              <p className="eyebrow">Automation</p>
              <h2 className="section-heading">Less typing. Fewer no-shows.</h2>
            </div>

            <div className="automation-grid">
              <div className="automation-features">
                <List items={AUTO} />
              </div>

              <div className="timeline" aria-label="Sample message timeline">
                {TIMELINE.map(([when, what], i) => (
                  <div
                    key={when}
                    className={`timeline-item${i === 3 ? " tl--pay" : ""}`}
                  >
                    <small>{when}</small>
                    {what}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="wrap growth">
          <div>
            <p className="eyebrow">Growth</p>
            <h2 className="section-heading">
              Fill every place. Keep customers coming back.
            </h2>
          </div>
          <dl className="growth-list">
            {GROWTH.map(([t, d]) => (
              <div key={t} className="growth-item">
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="band" id="pricing">
          <div className="wrap">
            <p className="eyebrow">Pricing</p>
            <h2 className="section-heading">
              Start free. Grow when you're ready.
            </h2>
            <p className="muted">
              Every new company gets 14 days of Pro free, no card needed. Every
              plan has unlimited customers and services.
            </p>

<div className="plans">

  {/* FREE PLAN */}
  <div className="plan">
    <div className="plan__head">
      <div>
        <span className="plan-label">GET STARTED</span>
        <h3 className="plan_sub">Free</h3>
      </div>
      <div className="price">
        £0 <small>per-month</small>
      </div>
    </div>

    <p className="plan-description">
      Everything you need to start accepting bookings online.
    </p>

    <div className="plan-divider" />

    <ul className="plan-features">
      <li>Online booking page</li>
      <li>Basic appointment management</li>
      <li>Customer management</li>
      <li>Email notifications</li>
    </ul>

    <button className="plan__btn">Get Started</button>
  </div>

  {/* PRO PLAN */}
  <div className="plan plan--hot">
    <span className="badge">MOST POPULAR</span>

    <div className="plan__head">
      <div>
        <span className="plan-label">FOR GROWING TEAMS</span>
        <h3 className="plan_sub" >Pro</h3>
      </div>
      <div className="price">
        £19 <small>per-month</small>
      </div>
    </div>

    <p className="plan-description">
      Advanced tools and automation to grow your business faster.
    </p>

    <div className="plan-divider" />

    <ul className="plan-features">
      <li>Everything included in Free</li>
      <li>Advanced scheduling and availability</li>
      <li>Automated reminders and notifications</li>
      <li>Reports and business analytics</li>
    </ul>

    <button className="plan__btn">Choose Pro </button>
  </div>

  {/* BUSINESS PLAN */}
  <div className="plan">
    <div className="plan__head">
      <div>
        <span className="plan-label">FOR ESTABLISHED BUSINESSES</span>
        <h3 className="plan_sub" >Business</h3>
      </div>
      <div className="price">
        £39 <small>per-month</small>
      </div>
    </div>

    <p className="plan-description">
      Complete flexibility and control for larger operations.
    </p>

    <div className="plan-divider" />

    <ul className="plan-features">
      <li>Everything included in Pro</li>
      <li>Multiple staff accounts and locations</li>
      <li>Advanced reporting and insights</li>
      <li>Priority customer support</li>
    </ul>

    <button className="plan__btn">Choose Business</button>
  </div>

</div>

          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <h2 className="section-heading final-title">
              Your business runs better when bookings run themselves.
            </h2>
            <p className="final-description">
              Pick a starting point, add your services and hours, and share your
              link.
            </p>
            <a className="btn btn--light" href={SIGNUP}>
              Get Started
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Bookings;
