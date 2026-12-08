
import React, { useEffect, useRef } from "react";
import "./HireDevelopers.scss";

const HireDevelopers = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    document.documentElement.classList.add("js");

    const $ = (selector, context = root) =>
      context.querySelector(selector);

    const $$ = (selector, context = root) =>
      Array.from(context.querySelectorAll(selector));

    let chosenRoles = [];
    let activeLabel = "Individual developer";
    let revealObserver;
    const timeouts = [];

    const setSelect = (select, value) => {
      if (
        select &&
        value &&
        Array.from(select.options).some((option) => option.value === value)
      ) {
        select.value = value;
      }
    };

    const activePicks = () =>
      $$('[role="tabpanel"]:not([hidden]) input:checked').map(
        (input) => input.value
      );

    // =====================================
    // HIRING MODEL TABS
    // =====================================

    const tabs = $$(".mtab");
    const panels = $$('[role="tabpanel"]');

    const countEl = $("#pick-count");
    const summary = $("#selected-summary");

    const updateCount = () => {
      const count = activePicks().length;

      if (countEl) {
        countEl.textContent = count
          ? `${count} role${count > 1 ? "s" : ""} selected`
          : "Nothing selected yet";
      }
    };

    const selectTab = (tab) => {
      tabs.forEach((item) => {
        const selected = item === tab;

        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
      });

      panels.forEach((panel) => {
        panel.hidden = panel.id !== tab.getAttribute("aria-controls");

        if (!panel.hidden) {
          activeLabel = panel.dataset.label;
        }
      });

      updateCount();
    };

    const tabHandlers = [];

    tabs.forEach((tab, index) => {
      const handleClick = () => selectTab(tab);

      const handleKeydown = (event) => {
        if (
          !["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(
            event.key
          )
        ) {
          return;
        }

        event.preventDefault();

        const direction = ["ArrowRight", "ArrowDown"].includes(event.key)
          ? 1
          : -1;

        const nextIndex =
          (index + direction + tabs.length) % tabs.length;

        const nextTab = tabs[nextIndex];

        nextTab.focus();
        selectTab(nextTab);
      };

      tab.addEventListener("click", handleClick);
      tab.addEventListener("keydown", handleKeydown);

      tabHandlers.push({ tab, handleClick, handleKeydown });
    });

    // =====================================
    // ROLE SELECTION
    // =====================================

    const picks = $$(".picks input");

    const pickHandlers = [];

    picks.forEach((pick) => {
      const handleChange = () => updateCount();

      pick.addEventListener("change", handleChange);

      pickHandlers.push({ pick, handleChange });
    });

    updateCount();

    // =====================================
    // CTA PRESETS
    // =====================================

    const fType = $("#f-type");
    const fEng = $("#f-eng");
    const fDetails = $("#f-details");

    const setSummary = () => {
      if (!summary) return;

      summary.textContent = chosenRoles.length
        ? "Roles: " + chosenRoles.join(", ")
        : "";
    };

    const presetElements = $$("[data-preset], #model-cta");

    const presetHandlers = [];

    presetElements.forEach((element) => {
      const handlePreset = () => {
        if (element.id === "model-cta") {
          chosenRoles = activePicks();
          setSelect(fType, activeLabel);
        } else {
          chosenRoles = element.dataset.role
            ? [element.dataset.role]
            : [];

          const value = element.dataset.preset;

          if (
            value === "Hourly" ||
            value === "Part-time" ||
            value === "Full-time"
          ) {
            setSelect(fEng, value);
          } else {
            setSelect(fType, value);
          }
        }

        setSummary();

        const timer = window.setTimeout(() => {
          const nameInput = $('input[name="name"]');
          nameInput?.focus({ preventScroll: true });
        }, 600);

        timeouts.push(timer);
      };

      element.addEventListener("click", handlePreset);

      presetHandlers.push({ element, handlePreset });
    });

    // =====================================
    // HIRING FORM
    // =====================================

    const form = $("#hire-form");
    const formMessage = $("#form-msg");

    const handleFormSubmit = (event) => {
      event.preventDefault();

      if (!form) return;

      const nameInput = $('input[name="name"]', form);
      const emailInput = $('input[name="email"]', form);
      const typeInput = $('select[name="type"]', form);
      const engagementInput = $('select[name="engagement"]', form);
      const detailsInput = $('[name="details"]', form);

      const name = nameInput?.value.trim() || "";
      const email = emailInput?.value.trim() || "";
      const hiringType = typeInput?.value || "";

      const emailIsValid =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      const invalidFields = [];

      if (!name) invalidFields.push(nameInput);
      if (!emailIsValid) invalidFields.push(emailInput);
      if (!hiringType) invalidFields.push(typeInput);

      $$("input, select", form).forEach((input) => {
        input.classList.toggle(
          "invalid",
          invalidFields.includes(input)
        );
      });

      if (invalidFields.length) {
        if (formMessage) {
          formMessage.textContent =
            "Please complete your name, a valid email, and what you want to hire.";
        }

        invalidFields[0]?.focus();
        return;
      }

      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Hiring: ${hiringType}`,
        `Engagement: ${
          engagementInput?.value || "Not sure yet"
        }`,
        chosenRoles.length
          ? `Roles: ${chosenRoles.join(", ")}`
          : "",
        `Details: ${detailsInput?.value.trim() || "-"}`,
      ]
        .filter(Boolean)
        .join("\n");

      const mailto =
        `mailto:hello@Wellcreator.com` +
        `?subject=${encodeURIComponent(
          "Hiring request: " + hiringType
        )}` +
        `&body=${encodeURIComponent(body)}`;

      window.location.href = mailto;

      if (formMessage) {
        formMessage.textContent =
          "Thanks! Your email app should open with your request ready to send.";
      }
    };

    form?.addEventListener("submit", handleFormSubmit);

    // =====================================
    // ENTRANCE REVEAL ANIMATIONS
    // =====================================

    const targets = $$( 
      ".sec-head, .model, .tech, .engage, .why, .steps, .talent, .cta-grid"
    );

    targets.forEach((element) => {
      element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      targets.forEach((element) => {
        revealObserver.observe(element);
      });
    } else {
      targets.forEach((element) => {
        element.classList.add("in");
      });
    }

    // =====================================
    // CLEANUP
    // =====================================

    return () => {
      tabHandlers.forEach(({ tab, handleClick, handleKeydown }) => {
        tab.removeEventListener("click", handleClick);
        tab.removeEventListener("keydown", handleKeydown);
      });

      pickHandlers.forEach(({ pick, handleChange }) => {
        pick.removeEventListener("change", handleChange);
      });

      presetHandlers.forEach(({ element, handlePreset }) => {
        element.removeEventListener("click", handlePreset);
      });

      form?.removeEventListener("submit", handleFormSubmit);

      revealObserver?.disconnect();

      timeouts.forEach((timer) => window.clearTimeout(timer));

      document.documentElement.classList.remove("js");
    };
  }, []);

  return (
    <div className="hire-developers-page">

    <div ref={pageRef}>
      {/* SVG ICONS */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <symbol id="i-check" viewBox="0 0 24 24">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </symbol>

        <symbol id="i-clock" viewBox="0 0 24 24">
          <circle
            cx="12"
            cy="12"
            r="8.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M12 7.5V12l3 2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </symbol>

        <symbol id="i-half" viewBox="0 0 24 24">
          <circle
            cx="12"
            cy="12"
            r="8.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M12 3.5a8.5 8.5 0 010 17z"
            fill="currentColor"
          />
        </symbol>

        <symbol id="i-full" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.5" fill="currentColor" />
        </symbol>

        <symbol id="i-spark" viewBox="0 0 24 24">
          <path
            d="M12 3l2.2 6.3L20.5 12l-6.3 2.7L12 21l-2.2-6.3L3.5 12l6.3-2.7z"
            fill="currentColor"
          />
        </symbol>
      </svg>

      <main>
        {/* HERO */}
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>
                Hire the Right Software Talent. Build Without Limits.
              </h1>

              <p>
                From a single experienced developer to a complete software
                development team, Wellcreator helps you find the right
                technical talent to bring your ideas to life.
              </p>

              <div className="actions">
                <a
                  href="#hire"
                  className="btn"
                  data-preset="Individual developer"
                >
                  Hire a Developer
                </a>

                <a
                  href="#hire"
                  className="btn btn-ghost"
                  data-preset="Dedicated team"
                >
                  Hire a Dedicated Team
                </a>
              </div>
            </div>

            <div className="code-win" aria-label="Example team setup">
              <div className="code-top">
                <i></i>
                <i></i>
                <i></i>
                <span>your-team.config</span>
              </div>

              <pre>
                <code>
                  <span className="k">team</span> = {"{"}
                  {"\n "}
                  <span className="p">frontend</span>: [
                  <span className="s">"React"</span>,{" "}
                  <span className="s">"Angular"</span>],
                  {"\n "}
                  <span className="p">backend</span>: [
                  <span className="s">"Node.js"</span>,{" "}
                  <span className="s">".NET"</span>],
                  {"\n "}
                  <span className="p">mobile</span>: [
                  <span className="s">"Flutter"</span>],
                  {"\n "}
                  <span className="p">design</span>: [
                  <span className="s">"UI/UX"</span>],
                  {"\n "}
                  <span className="p">quality</span>: [
                  <span className="s">"QA"</span>],
                  {"\n "}
                  <span className="p">model</span>:{" "}
                  <span className="s">"full-time"</span>
                  {"\n}"}
                  <span className="cursor"></span>
                </code>
              </pre>
            </div>
          </div>

          <div className="wrap stack-strip" aria-label="Technologies we work with">
            <span>React</span>
            <span>Node.js</span>
            <span>Python</span>
            <span>.NET</span>
            <span>Flutter</span>
            <span>AWS</span>
            <span>Docker</span>
          </div>
        </section>

        {/* HIRING MODEL */}
        <section className="sec" id="model">
          <div className="wrap">
            <div className="sec-head">
              <h2>Choose your hiring model</h2>
              <p>
                Pick what you need. Selected roles are added to your request.
              </p>
            </div>

            <div className="model" data-model>
              <div
                className="model-tabs"
                role="tablist"
                aria-label="Hiring model"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-ind"
                  aria-selected="true"
                  aria-controls="panel-ind"
                  className="mtab"
                >
                  <strong>Individual developers</strong>
                  <small>Add one specialist to your team</small>
                </button>

                <button
                  type="button"
                  role="tab"
                  id="tab-team"
                  aria-selected="false"
                  aria-controls="panel-team"
                  className="mtab"
                  tabIndex="-1"
                >
                  <strong>Dedicated team</strong>
                  <small>A full squad that works as yours</small>
                </button>
              </div>

              <div className="model-panel">
                <div
                  role="tabpanel"
                  id="panel-ind"
                  aria-labelledby="tab-ind"
                  data-label="Individual developer"
                >
                  <ul className="picks">
                    <li><label><input type="checkbox" value="Frontend Developer" /><span>Frontend Developers</span></label></li>
                    <li><label><input type="checkbox" value="Backend Developer" /><span>Backend Developers</span></label></li>
                    <li><label><input type="checkbox" value="Full-Stack Developer" /><span>Full-Stack Developers</span></label></li>
                    <li><label><input type="checkbox" value="React Developer" /><span>React Developers</span></label></li>
                    <li><label><input type="checkbox" value="Node.js Developer" /><span>Node.js Developers</span></label></li>
                    <li><label><input type="checkbox" value=".NET Developer" /><span>.NET Developers</span></label></li>
                    <li><label><input type="checkbox" value="Mobile App Developer" /><span>Mobile App Developers</span></label></li>
                    <li><label><input type="checkbox" value="UI/UX Designer" /><span>UI/UX Designers</span></label></li>
                  </ul>
                </div>

                <div
                  role="tabpanel"
                  id="panel-team"
                  aria-labelledby="tab-team"
                  data-label="Dedicated team"
                  hidden
                >
                  <ul className="picks">
                    <li><label><input type="checkbox" value="Frontend and Backend Developers" /><span>Frontend and Backend Developers</span></label></li>
                    <li><label><input type="checkbox" value="UI/UX Designers" /><span>UI/UX Designers</span></label></li>
                    <li><label><input type="checkbox" value="QA Engineers" /><span>QA Engineers</span></label></li>
                    <li><label><input type="checkbox" value="Project Managers" /><span>Project Managers</span></label></li>
                    <li><label><input type="checkbox" value="DevOps Engineers" /><span>DevOps Engineers</span></label></li>
                    <li><label><input type="checkbox" value="Complete Product Development Team" /><span>Complete Product Development Teams</span></label></li>
                  </ul>
                </div>

                <div className="model-foot">
                  <span id="pick-count">Nothing selected yet</span>
                  <a href="#hire" className="btn btn-sm" id="model-cta">
                    Continue with selection
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNOLOGIES */}
        <section className="sec sec-light" id="tech">
          <div className="wrap">
            <div className="sec-head">
              <h2>Technologies and expertise</h2>
            </div>

            <dl className="tech">
              <div>
                <dt>Frontend</dt>
                <dd>
                  <span>React</span>
                  <span>Angular</span>
                  <span>Vue.js</span>
                </dd>
              </div>

              <div>
                <dt>Backend</dt>
                <dd>
                  <span>Node.js</span>
                  <span>Python</span>
                  <span>.NET</span>
                  <span>PHP</span>
                  <span>Laravel</span>
                </dd>
              </div>

              <div>
                <dt>Mobile</dt>
                <dd>
                  <span>Flutter</span>
                  <span>React Native</span>
                </dd>
              </div>

              <div>
                <dt>Cloud and DevOps</dt>
                <dd>
                  <span>AWS</span>
                  <span>Azure</span>
                  <span>Docker</span>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ENGAGEMENT */}
        <section className="sec" id="engage">
          <div className="wrap">
            <div className="sec-head">
              <h2>Flexible hiring models</h2>
            </div>

            <div className="engage">
              <article>
                <svg className="ico"><use href="#i-clock" /></svg>
                <h3>Hourly</h3>
                <p>Flexible support for specific tasks.</p>
                <a href="#hire" data-preset="Hourly">Hire hourly</a>
              </article>

              <article>
                <svg className="ico"><use href="#i-half" /></svg>
                <h3>Part-Time</h3>
                <p>Dedicated expertise for ongoing requirements.</p>
                <a href="#hire" data-preset="Part-time">Hire part-time</a>
              </article>

              <article>
                <svg className="ico"><use href="#i-full" /></svg>
                <h3>Full-Time</h3>
                <p>A dedicated developer working with your business.</p>
                <a href="#hire" data-preset="Full-time">Hire full-time</a>
              </article>
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="sec sec-dark" id="why">
          <div className="wrap why">
            <div className="why-title">
              <h2>Why choose Wellcreator?</h2>
              <p>What you get when a developer or team joins your project.</p>
            </div>

            <ul className="why-list">
              <li><svg className="ico"><use href="#i-check" /></svg>Experienced Developers</li>
              <li><svg className="ico"><use href="#i-check" /></svg>Flexible Engagement Models</li>
              <li><svg className="ico"><use href="#i-check" /></svg>Transparent Communication</li>
              <li><svg className="ico"><use href="#i-check" /></svg>Scalable Development Teams</li>
              <li><svg className="ico"><use href="#i-check" /></svg>Quality-Focused Delivery</li>
              <li><svg className="ico"><use href="#i-check" /></svg>Ongoing Technical Support</li>
            </ul>
          </div>
        </section>

        {/* PROCESS */}
        <section className="sec" id="process">
          <div className="wrap">
            <div className="sec-head">
              <h2>Simple hiring process</h2>
            </div>

            <ol className="steps">
              <li><b>1</b><h3>Share Your Requirements</h3></li>
              <li><b>2</b><h3>Review Developer Profiles</h3></li>
              <li><b>3</b><h3>Interview and Select</h3></li>
              <li><b>4</b><h3>Start Your Project</h3></li>
            </ol>
          </div>
        </section>

        {/* FEATURED TALENT */}
        <section className="sec sec-light" id="talent">
          <div className="wrap">
            <div className="sec-head">
              <h2>Featured developers and teams</h2>
              <p>
                Sample profiles that show the kind of information you receive.
                Real profiles are shared after you send your requirements.
              </p>
            </div>

            <div className="talent">
              <div className="profiles">
                <article className="profile">
                  <div className="avatar">FE</div>

                  <div className="p-main">
                    <h3>Senior Frontend Developer</h3>
                    <p className="meta">6+ years experience</p>

                    <div className="tags">
                      <span>React</span>
                      <span>TypeScript</span>
                      <span>Vue.js</span>
                    </div>
                  </div>

                  <div className="p-side">
                    <span className="avail on">Available now</span>
                    <a
                      href="#hire"
                      className="btn btn-sm"
                      data-preset="Individual developer"
                      data-role="Senior Frontend Developer"
                    >
                      Hire Now
                    </a>
                  </div>
                </article>

                <article className="profile">
                  <div className="avatar">BE</div>

                  <div className="p-main">
                    <h3>Backend Developer</h3>
                    <p className="meta">4+ years experience</p>

                    <div className="tags">
                      <span>Node.js</span>
                      <span>Python</span>
                      <span>AWS</span>
                    </div>
                  </div>

                  <div className="p-side">
                    <span className="avail on">Available now</span>
                    <a
                      href="#hire"
                      className="btn btn-sm"
                      data-preset="Individual developer"
                      data-role="Backend Developer"
                    >
                      Hire Now
                    </a>
                  </div>
                </article>

                <article className="profile">
                  <div className="avatar">MB</div>

                  <div className="p-main">
                    <h3>Mobile App Developer</h3>
                    <p className="meta">3+ years experience</p>

                    <div className="tags">
                      <span>Flutter</span>
                      <span>React Native</span>
                    </div>
                  </div>

                  <div className="p-side">
                    <span className="avail soon">Available in 2 weeks</span>
                    <a
                      href="#hire"
                      className="btn btn-sm"
                      data-preset="Individual developer"
                      data-role="Mobile App Developer"
                    >
                      Hire Now
                    </a>
                  </div>
                </article>
              </div>

              <aside className="team-card">
                <h3>Sample product team</h3>

                <ul>
                  <li><span>Frontend Developer</span><em>React</em></li>
                  <li><span>Backend Developer</span><em>.NET</em></li>
                  <li><span>UI/UX Designer</span><em>Product design</em></li>
                  <li><span>QA Engineer</span><em>Test automation</em></li>
                  <li><span>DevOps Engineer</span><em>Docker, AWS</em></li>
                  <li><span>Project Manager</span><em>Delivery</em></li>
                </ul>

                <a
                  href="#hire"
                  className="btn btn-sm"
                  data-preset="Dedicated team"
                >
                  Hire This Team
                </a>
              </aside>
            </div>
          </div>
        </section>

        {/* CTA AND HIRING FORM */}
        <section className="cta" id="hire">
          <div className="wrap cta-grid">
            <div>
              <h2>Let's Build Something Great Together.</h2>

              <p>
                Tell us what you are building. We'll help you find the right
                developer or team for your project.
              </p>

              <p
                className="selected"
                id="selected-summary"
                aria-live="polite"
              ></p>
            </div>

            {/* Added this form because the original HTML was missing
                the form elements referenced by your JavaScript. */}
            <form className="hire-form" id="hire-form" noValidate>
              <div className="hire-field">
                <label htmlFor="hire-name">Your Name</label>
                <input
                  id="hire-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="hire-field">
                <label htmlFor="hire-email">Email Address</label>
                <input
                  id="hire-email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="hire-field">
                <label htmlFor="f-type">What do you want to hire?</label>
                <select id="f-type" name="type" defaultValue="">
                  <option value="">Select hiring model</option>
                  <option value="Individual developer">Individual developer</option>
                  <option value="Dedicated team">Dedicated team</option>
                </select>
              </div>

              <div className="hire-field">
                <label htmlFor="f-eng">Engagement Type</label>
                <select id="f-eng" name="engagement" defaultValue="">
                  <option value="">Select engagement type</option>
                  <option value="Hourly">Hourly</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Full-time">Full-time</option>
                </select>
              </div>

              <div className="hire-field hire-field-full">
                <label htmlFor="f-details">Project Details</label>
                <textarea
                  id="f-details"
                  name="details"
                  rows="4"
                  placeholder="Tell us about your project and requirements..."
                ></textarea>
              </div>

              <div className="hire-field hire-field-full">
                <button type="submit" className="btn">
                  Send Hiring Request
                </button>

                <p
                  id="form-msg"
                  className="form-msg"
                  role="status"
                  aria-live="polite"
                ></p>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
    /</div>
  );
};

export default HireDevelopers;
