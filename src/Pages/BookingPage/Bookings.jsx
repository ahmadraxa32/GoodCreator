
import React, { useEffect, useRef } from "react";
import "./Bookings.scss";
const Bookings = () => {
  const bookingsRef = useRef(null);

  useEffect(() => {
    const bookings = bookingsRef.current;
    if (!bookings) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const $ = (selector, context = bookings) =>
      [...context.querySelectorAll(selector)];

    const timers = new Set();
    const timeout = (fn, delay) => {
      const id = setTimeout(() => {
        timers.delete(id);
        fn();
      }, delay);
      timers.add(id);
      return id;
    };

    let alive = true;
    let animationFrame;

    const raf2 = (fn) =>
      requestAnimationFrame(() => requestAnimationFrame(fn));

    const show = (el) => {
      if (!alive || !el) return;
      el.classList.add("in");

      timeout(() => {
        if (!alive) return;
        if (el.classList.contains("rv")) {
          el.classList.remove("rv", "in");
        } else {
          el.classList.add("done");
        }
      }, 4200);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!(entry.isIntersecting || entry.boundingClientRect.top < 0))
            return;

          io.unobserve(entry.target);
          (entry.target._kids || [entry.target]).forEach(show);
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -8% 0px" }
    );

    const single = (selector) => {
      $(selector).forEach((el) => {
        el.classList.add("rv");
        io.observe(el);
      });
    };

    const group = (parent, child, cls = "rv") => {
      $(parent).forEach((p) => {
        const children = $(child, p);

        children.forEach((el, index) => {
          if (cls) el.classList.add(cls);
          el.style.setProperty("--i", index);
        });

        p._kids = [p, ...(cls ? children : [])];
        io.observe(p);
      });
    };

    // Headings
    $(".section-heading").forEach((el) => io.observe(el));

    // Animated groups
    group(".chips", ".chip-item");
    group(".feats", ".feature-item");
    group(".growth-list", ".growth-item");
    group(".plans", ".plan");
    group(".steps", ".step-item", "");
    group(".timeline", ".timeline-item", "");
    group(".ui--sched", ".schedule-check", "");

    // Individual animations
    single(".band .split .muted");
    single(".ind__head .muted");
    single(".ind > .small");
    single(".steps-sec .eyebrow");
    single(".growth .eyebrow");
    single(".band .eyebrow");
    single(".ind .eyebrow");
    single(".band--dark .eyebrow");
    single(".final-description");
    single(".final .btn");

    $(".band--dark, .final").forEach((el) => io.observe(el));

    // Hero animation
    const h1 = $(".hero-title")[0];
    const main = $(".hero .ui--main")[0];

    [
      [".hero .eyebrow", 0],
      [".hero .lead", 5],
      [".hero .actions", 6],
      [".hero .ticks", 7],
    ].forEach(([selector, index]) => {
      const el = $(selector)[0];
      if (!el) return;

      el.classList.add("rv");
      el.style.setProperty("--i", index);
      raf2(() => show(el));
    });

    $(".hero .ui--main .days .day-item, .hero .ui--main .slots .slot-item")
      .forEach((el, index) => {
        el.style.setProperty("--i", index);
      });

    $(".hero .fl").forEach((el, index) => {
      el.style.setProperty("--i", index);
    });

    raf2(() => {
      if (!alive) return;
      h1?.classList.add("in");
      show(main);
      $(".hero .fl").forEach(show);
    });

    // Revenue count-up animation
    const stat = $(".ui--stat .stat-value")[0];

    if (stat) {
      const target = 2515;
      const start = performance.now() + 1300;

      stat.textContent = "£0";

      const step = (time) => {
        if (!alive) return;

        const progress = Math.min(
          1,
          Math.max(0, (time - start) / 1400)
        );

        const value = Math.round(
          target * (1 - Math.pow(1 - progress, 3))
        );

        stat.textContent = "£" + value.toLocaleString("en-GB");

        if (progress < 1) {
          animationFrame = requestAnimationFrame(step);
        }
      };

      animationFrame = requestAnimationFrame(step);
    }

    // Reminder message rotation
    const note = $(".ui--note")[0];

    if (note) {
      const small = note.querySelector(".note-label");
      const body = note.querySelector(".ui--note-message");

      const messages = [
        [small.textContent, body.textContent.trim()],
        [
          "Confirmation · straight away",
          "You're booked: Court hire, Wed 7, 13:30.",
        ],
        ["Follow-up · 2 hours after", "How did it go?"],
      ];

      let index = 0;

      const next = () => {
        if (!alive) return;

        note.classList.add("swap");

        timeout(() => {
          index = (index + 1) % messages.length;

          small.textContent = messages[index][0];
          body.textContent = " " + messages[index][1];

          note.classList.remove("swap");

          if (index !== 0) {
            timeout(next, 4200);
          }
        }, 450);
      };

      timeout(next, 5200);
    }

    // 3D tilt effect
    const handlePointerMove = (e) => {
      if (!main) return;

      const rect = main.getBoundingClientRect();

      main.style.setProperty(
        "--ry",
        (
          ((e.clientX - rect.left) / rect.width - 0.5) * 7
        ).toFixed(2) + "deg"
      );

      main.style.setProperty(
        "--rx",
        (
          -((e.clientY - rect.top) / rect.height - 0.5) * 5
        ).toFixed(2) + "deg"
      );
    };

    const handlePointerLeave = () => {
      if (!main) return;
      main.style.setProperty("--ry", "0deg");
      main.style.setProperty("--rx", "0deg");
    };

    const hover = window.matchMedia("(hover: hover)").matches;

    if (main && hover) {
      main.addEventListener("pointermove", handlePointerMove);
      main.addEventListener("pointerleave", handlePointerLeave);
    }

    // Parallax animation
    const parallaxItems = [
      [".ui--note", 0.09, ".hero__ui"],
      [".ui--stat", -0.07, ".hero__ui"],
      [".ui--tag", 0.05, ".hero__ui"],
      [".final", 0.1, null],
    ].flatMap(([selector, speed, parent]) =>
      $(selector).map((el) => ({
        el,
        speed,
        ref: parent ? el.closest(parent) : el,
        visible: false,
      }))
    );

    const pio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          parallaxItems.forEach((item) => {
            if (item.ref === entry.target) {
              item.visible = entry.isIntersecting;
            }
          });
        });
      },
      { rootMargin: "120px" }
    );

    [...new Set(parallaxItems.map((item) => item.ref))]
      .filter(Boolean)
      .forEach((el) => pio.observe(el));

    let ticking = false;

    const updateParallax = () => {
      ticking = false;

      parallaxItems.forEach((item) => {
        if (!item.visible) return;

        const rect = item.ref.getBoundingClientRect();

        const offset =
          (
            (rect.top + rect.height / 2 - window.innerHeight / 2) *
            item.speed
          ).toFixed(1) + "px";

        item.el.style.setProperty(
          item.el.classList.contains("fl")
            ? "--parallax-y"
            : "--py",
          offset
        );
      });
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateParallax();

    // Background color changes between sections
    const backgrounds = {
      ".hero": "",
      ".ind": "#f2f3fb",
      ".steps-sec": "#fbf6f8",
      ".growth": "#f4f5fb",
    };

    const bio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            bookings.style.setProperty(
              "--bgc",
              entry.target._bg || "var(--bg)"
            );
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    Object.entries(backgrounds).forEach(([selector, color]) => {
      $(selector).forEach((el) => {
        el._bg = color;
        bio.observe(el);
      });
    });

    // Cleanup
    return () => {
      alive = false;

      io.disconnect();
      pio.disconnect();
      bio.disconnect();

      window.removeEventListener("scroll", handleScroll);

      if (main && hover) {
        main.removeEventListener("pointermove", handlePointerMove);
        main.removeEventListener("pointerleave", handlePointerLeave);
      }

      cancelAnimationFrame(animationFrame);

      timers.forEach(clearTimeout);
      timers.clear();

      
    };
  }, []);

  return (
    <div className="bookings-page" ref={bookingsRef}>
      <main>

        {/* 1. Hero */}
        <section className="hero wrap">
          <div className="hero__copy">
            <p className="eyebrow">Wellcreator BOOKINGS</p>
            <h1 className="hero-title">
              Bookings that <span>run themselves.</span>
            </h1>
            <p className="lead">
              Customers book and pay online, day or night. Reminders,
              follow-ups, memberships and reports take care of themselves.
              Set up your services, staff and rooms once.
            </p>

            <div className="actions">
              <a className="btn btn--primary" href="https://bookings.Wellcreator.com/signup">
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
                  <i></i><i></i><i></i>
                </span>
                <b>Baseline Tennis Club</b>
                <em>Book online</em>
              </div>

              <div className="ui__row">
                <span>Court hire · 60 min · Court 2</span>
                <b>£18</b>
              </div>

              <div className="days">
                <span className="day-item">Mon<b>5</b></span>
                <span className="day-item">Tue<b>6</b></span>
                <span className="day-item on">Wed<b>7</b></span>
                <span className="day-item">Thu<b>8</b></span>
              </div>

              <div className="slots">
                <i className="slot-item">09:30</i>
                <i className="slot-item">11:00</i>
                <i className="slot-item on">13:30</i>
                <i className="slot-item">15:00</i>
                <i className="slot-item">16:30</i>
                <i className="slot-item">17:15</i>
              </div>

              <div className="cta-row">
                <span>Confirm booking</span>
                <small>£18.00 paid · card</small>
              </div>
            </div>

            <div className="ui ui--note fl">
              <small className="note-label">Reminder · WhatsApp</small>
              <span className="ui--note-message">Court 2 is yours at 15:00 tomorrow, Ada. Tap to move it.</span>
            </div>

            <div className="ui ui--stat fl">
              <small>This week</small>
              <b className="stat-value">£2,515</b>
              <em>+18%</em>
            </div>

            <div className="ui ui--tag fl">
              Club membership · 20% off
            </div>

            <p className="sample">Sample interface</p>
          </div>
        </section>

        {/* 2. Overview */}
        <section className="band">
          <div className="wrap split">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="section-heading">Describe your business once. It works out the rest.</h2>
              <p className="muted">
                Every free time and every price is worked out live from your
                set-up, so customers only see what is really available.
              </p>

              <ul className="inline-list">
                <li><b>Services</b> and booking types</li>
                <li><b>Staff</b> and their hours</li>
                <li><b>Rooms</b> and equipment</li>
                <li><b>Availability</b> with breaks and time off</li>
                <li><b>Appointments</b> on a team calendar</li>
                <li><b>Customer bookings</b> online or at the desk</li>
              </ul>
            </div>

            <div className="ui ui--sched" aria-label="Sample availability check">
              <div className="ui__bar">
                <b>Check-up · 30 min · Dr Lee</b>
                <em>Tue 6 Oct</em>
              </div>

              <div className="schedule-check"><span>Opening hours</span><i>9 to 5</i></div>
              <div className="schedule-check"><span>Dr Lee</span><i>lunch at 12</i></div>
              <div className="schedule-check"><span>Room 1</span><i>free all day</i></div>
              <div className="schedule-check"><span>Already booked</span><i>3 patients</i></div>
              <div className="schedule-check"><span>Your rules</span><i>15 min between</i></div>
              <div className="schedule-check chk--ok"><span>Free to book</span><i>6 times</i></div>

              <small className="muted">
                Checked again as it's booked, so two people can never take
                the same slot.
              </small>
            </div>
          </div>
        </section>

        {/* 3. Industries */}
        <section className="wrap ind">
          <div className="ind__head">
            <p className="eyebrow">Industries</p>
            <h2 className="section-heading">If it can be booked, it fits.</h2>
            <p className="muted">
              Ready-made set-ups for 174 kinds of business.
            </p>
          </div>

          <ul className="chips">
            <li className="chip-item"><span className="ico">+</span>Healthcare &amp; clinics</li>
            <li className="chip-item"><span className="ico">✦</span>Beauty &amp; wellness</li>
            <li className="chip-item"><span className="ico">●</span>Fitness &amp; sport</li>
            <li className="chip-item"><span className="ico">▲</span>Education &amp; training</li>
            <li className="chip-item"><span className="ico">◆</span>Rentals &amp; equipment hire</li>
            <li className="chip-item"><span className="ico">■</span>Events &amp; venues</li>
            <li className="chip-item"><span className="ico">★</span>Professional services</li>
          </ul>

          <p className="muted small">
            Also pets, food &amp; drink, home &amp; car repairs, tech &amp; IT,
            public &amp; community and more.
          </p>
        </section>

        {/* 4. Features */}
        <section className="band band--dark" id="features">
          <div className="wrap">
            <p className="eyebrow">Features</p>
            <h2 className="section-heading">Everything around the booking, handled.</h2>

            <ol className="feats">
              <li className="feature-item">
                <h3 className="booking-subheading">Smart Booking Management</h3>
                <p>
                  Services inherit rules from their booking type. Drag bookings
                  on the team calendar; clashes are refused.
                </p>
                <em>Free</em>
              </li>

              <li className="feature-item">
                <h3 className="booking-subheading">Online Booking Pages</h3>
                <p>
                  In your colours, with your prices and free times. Customers
                  can change or cancel their own bookings.
                </p>
                <em>Free</em>
              </li>

              <li className="feature-item">
                <h3 className="booking-subheading">Staff &amp; Resource Scheduling</h3>
                <p>
                  People, rooms, equipment and vehicles, with working hours,
                  breaks and holidays.
                </p>
                <em>Free</em>
              </li>

              <li className="feature-item">
                <h3 className="booking-subheading">Online Payments &amp; Deposits</h3>
                <p>
                  Full payment, deposits or pay on the day by card (Stripe)
                  or PayPal. Refund in a click or by policy.
                </p>
                <em>Free</em>
              </li>

              <li className="feature-item">
                <h3 className="booking-subheading">Reminders &amp; Notifications</h3>
                <p>
                  Email confirmations and reminders; SMS and WhatsApp on Pro.
                </p>
                <em>Free · Pro</em>
              </li>

              <li className="feature-item">
                <h3 className="booking-subheading">Classes &amp; Memberships</h3>
                <p>
                  Class timetables and recurring bookings on Free;
                  memberships, packages and credit packs on Pro.
                </p>
                <em>Free · Pro</em>
              </li>

              <li className="feature-item">
                <h3 className="booking-subheading">Customer Management</h3>
                <p>
                  Customer accounts, a two-way inbox for email, text and
                  WhatsApp, and intake forms with signatures.
                </p>
                <em>Pro</em>
              </li>

              <li className="feature-item">
                <h3 className="booking-subheading">Reports &amp; Analytics</h3>
                <p>
                  Fifteen reports from revenue to retention, filterable by
                  service, location or person.
                </p>
                <em>Free</em>
              </li>

              <li className="feature-item">
                <h3 className="booking-subheading">Multi-location</h3>
                <p>
                  Branches with their own staff and rooms; staff can work
                  at more than one.
                </p>
                <em>Pro</em>
              </li>

              <li className="feature-item">
                <h3 className="booking-subheading">White-label &amp; Custom Domain</h3>
                <p>
                  Your logo, colours and wording, then your own address
                  like book.yourcompany.com.
                </p>
                <em>Pro · Business</em>
              </li>
            </ol>
          </div>
        </section>

        {/* 5. Steps */}
        <section className="wrap steps-sec">
          <p className="eyebrow">Get started</p>
          <h2 className="section-heading">Open for bookings in three steps.</h2>

          <ol className="steps">
            <li className="step-item">
              <span>1</span>
              <h3 className="booking-subheading">Set up your business and services</h3>
              <p>Pick a starting point, then add services, prices and hours.</p>
            </li>

            <li className="step-item">
              <span>2</span>
              <h3 className="booking-subheading">Configure schedules, staff and rules</h3>
              <p>Lengths, gaps, notice, deposits and cancellation terms.</p>
            </li>

            <li className="step-item">
              <span>3</span>
              <h3 className="booking-subheading">Share your page and take bookings</h3>
              <p>Send your link and let it run.</p>
            </li>
          </ol>
        </section>

        {/* 6. Automation */}
        <section className="band">
          <div className="wrap split split--rev">
            <div className="timeline" aria-label="Sample message timeline">
              <div className="timeline-item">
                <small>Straight away</small>
                You're booked
              </div>
              <div className="timeline-item">
                <small>The day before</small>
                See you at 15:00
              </div>
              <div className="timeline-item">
                <small>2 hours after</small>
                How did it go?
              </div>
              <div className="timeline-item tl--pay">
                <small>Payment</small>
                £4.32 deposit paid · £10.08 on the day
              </div>
            </div>

            <div>
              <p className="eyebrow">Automation</p>
              <h2 className="section-heading">Less typing. Fewer no-shows.</h2>

              <ul className="inline-list">
                <li><b>Confirmations</b> sent at once</li>
                <li><b>Follow-ups</b> after the visit</li>
                <li><b>Payments</b> and refunds handled</li>
                <li><b>Staff scheduling</b> with self-service</li>
                <li><b>Reporting</b> sent on a schedule (Pro)</li>
                <li><b>Reminders</b> by email, SMS and WhatsApp</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 7. Growth */}
        <section className="wrap growth">
          <div>
            <p className="eyebrow">Growth</p>
            <h2 className="section-heading">Fill every place. Keep customers coming back.</h2>
          </div>

          <dl className="growth-list">
            <div className="growth-item">
              <dt>Multiple locations</dt>
              <dd>Grow from one site to many.</dd>
            </div>

            <div className="growth-item">
              <dt>Custom branding</dt>
              <dd>Your name on the door.</dd>
            </div>

            <div className="growth-item">
              <dt>Analytics</dt>
              <dd>See what's working, by service.</dd>
            </div>

            <div className="growth-item">
              <dt>Memberships &amp; packages</dt>
              <dd>Sell memberships, packages and class credits.</dd>
            </div>

            <div className="growth-item">
              <dt>Recurring bookings</dt>
              <dd>Weekly classes and regular appointments in one go.</dd>
            </div>

            <div className="growth-item">
              <dt>Retention</dt>
              <dd>Customer insights show who may be drifting away.</dd>
            </div>
          </dl>
        </section>

        {/* 8. Pricing */}
        <section className="band" id="pricing">
          <div className="wrap">
            <p className="eyebrow">Pricing</p>
            <h2 className="section-heading">Start free. Grow when you're ready.</h2>

            <p className="muted">
              Every new company gets 14 days of Pro free, no card needed.
              Every plan has unlimited customers and services.
            </p>

            <div className="plans">
              <article className="plan">
                <h3 className="booking-subheading">Free</h3>
                <p className="price">£0<small> for ever</small></p>

                <ul>
                  <li>2 bookable staff</li>
                  <li>1 location</li>
                  <li>50 bookings a month</li>
                  <li>Online booking page</li>
                </ul>

                <a className="btn btn--ghost" href="https://bookings.Wellcreator.com/signup">
                  Start free
                </a>
              </article>

              <article className="plan plan--hot">
                <span className="badge">Most popular</span>
                <h3 className="booking-subheading">Pro</h3>
                <p className="price">£9.99<small> / month</small></p>

                <ul>
                  <li>10 bookable staff</li>
                  <li>3 locations</li>
                  <li>Unlimited bookings</li>
                  <li>Text &amp; WhatsApp messages</li>
                  <li>Memberships &amp; packages</li>
                </ul>

                <a className="btn btn--primary" href="https://bookings.Wellcreator.com/signup">
                  Try Pro free for 14 days
                </a>
              </article>

              <article className="plan">
                <h3 className="booking-subheading">Business</h3>
                <p className="price">£24.99<small> / month</small></p>

                <ul>
                  <li>Unlimited staff &amp; locations</li>
                  <li>Your own domain</li>
                  <li>API &amp; webhooks</li>
                  <li>Single sign-on</li>
                </ul>

                <a className="btn btn--ghost" href="https://bookings.Wellcreator.com/signup">
                  Get started
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* 9. Final CTA */}
        <section className="final">
          <div className="wrap">
            <h2 className="section-heading final-title">
              Your business runs better when bookings run themselves.
            </h2>
            <p className="final-description">
              Pick a starting point, add your services and hours, and share
              your link.
            </p>
            <a className="btn btn--light" href="https://bookings.Wellcreator.com/signup">
              Get Started
            </a>
          </div>
        </section>

      </main>
    </div>
  );
};

export default Bookings;
