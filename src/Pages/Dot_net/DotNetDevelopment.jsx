
import React, { useEffect, useRef } from "react";
import "./DotNetDevlopment.scss"

const DotNetDevelopment = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Smooth in-page links
    const smoothLinks = root.querySelectorAll('a[href^="#"]');

    const handleSmoothLink = (e) => {
      const target = root.querySelector(
        e.currentTarget.getAttribute("href")
      );

      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    };

    smoothLinks.forEach((link) =>
      link.addEventListener("click", handleSmoothLink)
    );

    // Count-up statistics
    const counters = root.querySelectorAll("[data-count]");
    const animationFrames = new Set();

    const runCounter = (element) => {
      const end = Number(element.dataset.count);

      if (reduceMotion) {
        element.textContent = end;
        return;
      }

      let start = null;
      const duration = 1600;

      element.textContent = "0";

      const step = (timestamp) => {
        if (start === null) start = timestamp;

        const progress = Math.min(
          (timestamp - start) / duration,
          1
        );

        element.textContent = Math.round(
          end * (1 - Math.pow(1 - progress, 3))
        );

        if (progress < 1) {
          const frame = requestAnimationFrame(step);
          animationFrames.add(frame);
        }
      };

      const frame = requestAnimationFrame(step);
      animationFrames.add(frame);
    };

    let counterObserver;

    if ("IntersectionObserver" in window) {
      counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );

      counters.forEach((counter) =>
        counterObserver.observe(counter)
      );
    } else {
      counters.forEach((counter) => {
        counter.textContent = counter.dataset.count;
      });
    }

    // Carousel
    const track = root.querySelector("#track");
    const prev = root.querySelector("#prev");
    const next = root.querySelector("#next");
    const status = root.querySelector("#status");
    const car = track?.parentElement;

    let index = 0;
    let touchStartX = 0;

    const slides = track ? Array.from(track.children) : [];

    const perView = () => {
      return window.innerWidth < 768
        ? 1
        : window.innerWidth < 1024
        ? 2
        : 3;
    };

    const updateCarousel = () => {
      if (!track || !prev || !next || !status || !slides.length) {
        return;
      }

      const visible = perView();
      const max = Math.max(slides.length - visible, 0);

      index = Math.min(Math.max(index, 0), max);

      track.style.setProperty("--pv", visible);

      const slideWidth = slides[0].getBoundingClientRect().width;
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap) || 24;
      const step = slideWidth + gap;

      track.style.transform = `translateX(${-index * step}px)`;

      prev.disabled = index === 0;
      next.disabled = index === max;

      status.textContent =
        `Showing ${index + 1}–${Math.min(
          index + visible,
          slides.length
        )} of ${slides.length}`;
    };

    const handlePrev = () => {
      index--;
      updateCarousel();
    };

    const handleNext = () => {
      index++;
      updateCarousel();
    };

    const handleCarouselKeydown = (e) => {
      if (e.key === "ArrowLeft") {
        index--;
        updateCarousel();
      }

      if (e.key === "ArrowRight") {
        index++;
        updateCarousel();
      }
    };

    const handleTouchStart = (e) => {
      touchStartX = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
      const distance = e.changedTouches[0].clientX - touchStartX;

      if (Math.abs(distance) > 40) {
        index += distance < 0 ? 1 : -1;
        updateCarousel();
      }
    };

    prev?.addEventListener("click", handlePrev);
    next?.addEventListener("click", handleNext);
    car?.addEventListener("keydown", handleCarouselKeydown);
    car?.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    car?.addEventListener("touchend", handleTouchEnd);

    window.addEventListener("resize", updateCarousel);

    updateCarousel();

    // Form validation
    const form = root.querySelector("#form");
    const successMessage = root.querySelector("#ok");

    const rules = {
      name: (value) =>
        value.trim().length < 2
          ? "Enter your name (at least 2 characters)."
          : "",

      company: () => "",

      phone: (value) => {
        const digits = value.replace(/[\s\-().]/g, "");

        return /^\d{6,14}$/.test(digits)
          ? ""
          : "Enter a phone number with 6 to 14 digits.";
      },

      email: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
          ? ""
          : "Enter a valid email address, like name@company.com.",

      website: (value) => {
        if (!value.trim()) return "";

        try {
          const url = new URL(value.trim());

          return /^https?:$/.test(url.protocol)
            ? ""
            : "Start the address with http:// or https://.";
        } catch {
          return "Enter a full address, like https://example.com.";
        }
      },

      msg: (value) =>
        value.trim().length < 10
          ? "Tell us a little more (at least 10 characters)."
          : "",
    };

    const checkField = (id) => {
      const input = root.querySelector(`#${id}`);
      if (!input) return true;

      const message = rules[id](input.value);
      const field = input.closest(".f");
      const error = root.querySelector(`#${id}-e`);

      if (!field || !error) return !message;

      error.textContent = message;

      field.classList.toggle("bad", Boolean(message));
      field.classList.toggle(
        "good",
        !message && Boolean(input.value.trim())
      );

      input.setAttribute(
        "aria-invalid",
        message ? "true" : "false"
      );

      if (message) {
        input.setAttribute("aria-describedby", `${id}-e`);
      } else {
        input.removeAttribute("aria-describedby");
      }

      return !message;
    };

    const fieldIds = Object.keys(rules);

    const handleFieldBlur = (e) => {
      checkField(e.currentTarget.id);
    };

    const handleFieldInput = (e) => {
      const field = e.currentTarget.closest(".f");

      if (field?.classList.contains("bad")) {
        checkField(e.currentTarget.id);
      }
    };

    fieldIds.forEach((id) => {
      const input = root.querySelector(`#${id}`);

      input?.addEventListener("blur", handleFieldBlur);
      input?.addEventListener("input", handleFieldInput);
    });

    const handleFormSubmit = (e) => {
      e.preventDefault();

      if (successMessage) {
        successMessage.hidden = true;
      }

      let firstInvalid = null;

      fieldIds.forEach((id) => {
        if (!checkField(id) && !firstInvalid) {
          firstInvalid = root.querySelector(`#${id}`);
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // Connect this form to your backend/API to actually send messages.
      if (successMessage) {
        successMessage.hidden = false;
      }

      form.reset();

      form.querySelectorAll(".good, .bad").forEach((element) => {
        element.classList.remove("good", "bad");
      });

      fieldIds.forEach((id) => {
        const input = root.querySelector(`#${id}`);
        const error = root.querySelector(`#${id}-e`);

        input?.removeAttribute("aria-invalid");
        input?.removeAttribute("aria-describedby");

        if (error) error.textContent = "";
      });
    };

    form?.addEventListener("submit", handleFormSubmit);

    // Cleanup
    return () => {
      smoothLinks.forEach((link) =>
        link.removeEventListener("click", handleSmoothLink)
      );

      counterObserver?.disconnect();

      animationFrames.forEach((frame) =>
        cancelAnimationFrame(frame)
      );

      prev?.removeEventListener("click", handlePrev);
      next?.removeEventListener("click", handleNext);
      car?.removeEventListener("keydown", handleCarouselKeydown);
      car?.removeEventListener("touchstart", handleTouchStart);
      car?.removeEventListener("touchend", handleTouchEnd);

      window.removeEventListener("resize", updateCarousel);

      fieldIds.forEach((id) => {
        const input = root.querySelector(`#${id}`);

        input?.removeEventListener("blur", handleFieldBlur);
        input?.removeEventListener("input", handleFieldInput);
      });

      form?.removeEventListener("submit", handleFormSubmit);
    };
  }, []);

  return (
        <div className="dotnet-page">

    <div ref={pageRef}>
      {/* SVG ICON SPRITE */}
      <svg
        className="sprite"
        width="0"
        height="0"
        aria-hidden="true"
      >
        <symbol id="i-users" viewBox="0 0 24 24">
          <path d="M16 11a3 3 0 1 0 0-6M8 11a3 3 0 1 0 0-6m0 8c-3 0-5 1.5-5 4h10c0-2.5-2-4-5-4zm8 0c3 0 5 1.5 5 4h-3" />
        </symbol>

        <symbol id="i-plug" viewBox="0 0 24 24">
          <path d="M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0zm6 9v4" />
        </symbol>

        <symbol id="i-chart" viewBox="0 0 24 24">
          <path d="M4 20V10m6 10V4m6 16v-7m5 7H3" />
        </symbol>

        <symbol id="i-box" viewBox="0 0 24 24">
          <path d="M12 3l9 5v8l-9 5-9-5V8zm0 8l9-3m-9 3L3 8m9 3v10" />
        </symbol>

        <symbol id="i-file" viewBox="0 0 24 24">
          <path d="M6 3h8l4 4v14H6zm8 0v4h4M9 12h6m-6 4h6" />
        </symbol>

        <symbol id="i-globe" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
        </symbol>

        <symbol id="i-shield" viewBox="0 0 24 24">
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zm-3 9l2 2 4-4" />
        </symbol>

        <symbol id="i-cloud" viewBox="0 0 24 24">
          <path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z" />
        </symbol>

        <symbol id="i-cpu" viewBox="0 0 24 24">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" />
        </symbol>

        <symbol id="i-code" viewBox="0 0 24 24">
          <path d="M8 7l-5 5 5 5m8-10l5 5-5 5M14 4l-4 16" />
        </symbol>

        <symbol id="i-phone" viewBox="0 0 24 24">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </symbol>

        <symbol id="i-mail" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </symbol>

        <symbol id="i-pin" viewBox="0 0 24 24">
          <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </symbol>

        <symbol id="i-check" viewBox="0 0 24 24">
          <path d="M5 12l5 5 9-10" />
        </symbol>

        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M5 12h14m-6-6l6 6-6 6" />
        </symbol>
      </svg>

      <main id="main">
        {/* 1. Hero */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <nav className="crumbs" aria-label="Breadcrumb">
                <ol>
                  <li><a href="/">Home</a></li>
                  <li><a href="/services">Services</a></li>
                  <li aria-current="page">.NET Development</li>
                </ol>
              </nav>

              <h1 id="hero-title">Top .NET Development Services</h1>

              <p className="lead">
                We design, build and maintain secure, scalable software on
                the Microsoft .NET platform, from customer portals and APIs
                to ERP systems and cloud-native services.
              </p>

              <div className="hero__actions">
                <a className="btn" href="#contact">
                  Start your project
                  <svg className="ic"><use href="#i-arrow" /></svg>
                </a>

                <a className="btn btn--ghost" href="#services">
                  Explore services
                </a>
              </div>
            </div>

            <div className="hero__art" aria-hidden="true">
              <div className="code">
                <div className="code__bar">
                  <i></i><i></i><i></i>
                  <span>OrdersController.cs</span>
                </div>

                <pre>
                  <code>
                    <b className="k">public class</b>{" "}
                    <b className="t">OrdersController</b>
                    {"\n{\n "}
                    <b className="k">[HttpGet]</b>
                    {"\n "}
                    <b className="k">public async</b>{" "}
                    Task&lt;IActionResult&gt; Get()
                    {"\n {\n   "}
                    <b className="k">var</b> data ={" "}
                    <b className="k">await</b> _svc.LoadAsync();
                    {"\n   "}
                    <b className="k">return</b> Ok(data);{" "}
                    <b className="c">// fast, secure, tested</b>
                    {"\n }\n}"}
                  </code>
                </pre>
              </div>

              <div className="chip chip--a">
                <svg className="ic"><use href="#i-cloud" /></svg>
                Azure ready
              </div>

              <div className="chip chip--b">
                <svg className="ic"><use href="#i-shield" /></svg>
                Secure by design
              </div>

              <span className="orb orb--1"></span>
              <span className="orb orb--2"></span>
            </div>
          </div>
        </section>

        {/* 2. Overview */}
        <section className="sec" aria-labelledby="ov-title">
          <div className="wrap">
            <div className="sec__head">
              <h2 id="ov-title">
                Create High-Performance Solutions with .NET Development Service
              </h2>
              <p>
                Whether you need a new product or a better version of an
                existing one, we guide your .NET project through three
                connected stages.
              </p>
            </div>

            <ol className="flow">
              <li>
                <span className="flow__n">1</span>
                <h3>Development</h3>
                <p>
                  We turn requirements into clean, maintainable C# code
                  with an architecture that grows with your business.
                </p>
              </li>

              <li>
                <span className="flow__n">2</span>
                <h3>Deployment</h3>
                <p>
                  Automated pipelines release your application to Azure,
                  on-premises or hybrid environments with minimal downtime.
                </p>
              </li>

              <li>
                <span className="flow__n">3</span>
                <h3>Improvement</h3>
                <p>
                  We monitor, optimize and extend the product so it keeps
                  pace with your users and your goals.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* 3. Capabilities */}
        <section className="sec sec--tint" aria-labelledby="cap-title">
          <div className="wrap">
            <div className="sec__head">
              <h2 id="cap-title">.NET Development Capabilities</h2>
              <p>Nine solution types our team delivers regularly.</p>
            </div>

            <ul className="caps">
              <li>
                <svg className="ic"><use href="#i-users" /></svg>
                <h3>B2C and B2B Portals</h3>
                <p>Customer and partner portals with secure accounts, ordering and self-service.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-plug" /></svg>
                <h3>API and Web Services</h3>
                <p>REST and SOAP services that connect your systems reliably.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-users" /></svg>
                <h3>CRM Development</h3>
                <p>Customer relationship tools shaped around your sales and support process.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-chart" /></svg>
                <h3>ERP Development</h3>
                <p>Unified systems for finance, inventory, HR and operations.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-globe" /></svg>
                <h3>Content Management and Distribution</h3>
                <p>Publish and distribute content across channels from one place.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-shield" /></svg>
                <h3>Extranet and Intranet Solutions</h3>
                <p>Private networks for employees, partners and clients.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-file" /></svg>
                <h3>Document and Process Management</h3>
                <p>Digital workflows, approvals and document storage.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-box" /></svg>
                <h3>Company Sites and Portals</h3>
                <p>Fast, maintainable corporate websites and portals.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-code" /></svg>
                <h3>Line-of-Business Applications</h3>
                <p>Custom applications for the tasks your business depends on.</p>
              </li>
            </ul>
          </div>
        </section>

        {/* 4. Services */}
        <section className="sec" id="services" aria-labelledby="srv-title">
          <div className="wrap">
            <div className="sec__head">
              <h2 id="srv-title">.NET Development Services</h2>
              <p>End-to-end services for every stage of your software lifecycle.</p>
            </div>

            <div className="services">
              <article>
                <h3>Custom .NET Web Application Development</h3>
                <p>Responsive, high-performance web applications built with ASP.NET Core.</p>
                <ul>
                  <li>ASP.NET Core and Blazor</li>
                  <li>Secure, scalable architecture</li>
                  <li>Third-party integrations</li>
                </ul>
              </article>

              <article>
                <h3>.NET Integration &amp; Migration</h3>
                <p>Connect systems and move legacy software to current .NET versions safely.</p>
                <ul>
                  <li>Legacy to .NET migration</li>
                  <li>Data and API integration</li>
                  <li>Zero-surprise cutover plans</li>
                </ul>
              </article>

              <article>
                <h3>.NET App Modernization</h3>
                <p>Refresh aging applications for better speed, security and maintainability.</p>
                <ul>
                  <li>Code refactoring</li>
                  <li>Cloud and microservice readiness</li>
                  <li>UI and UX upgrades</li>
                </ul>
              </article>

              <article>
                <h3>.NET Consultation &amp; Project Analysis</h3>
                <p>Expert review of your idea, codebase or architecture before you invest.</p>
                <ul>
                  <li>Technical audits</li>
                  <li>Estimates and roadmaps</li>
                  <li>Technology recommendations</li>
                </ul>
              </article>

              <article>
                <h3>Custom .NET Desktop Application Development</h3>
                <p>Powerful Windows applications for internal and customer-facing use.</p>
                <ul>
                  <li>WPF and WinForms</li>
                  <li>Offline-capable apps</li>
                  <li>Hardware and device support</li>
                </ul>
              </article>

              <article>
                <h3>Custom .NET Mobile Application Development</h3>
                <p>Cross-platform iOS and Android apps from a single codebase.</p>
                <ul>
                  <li>.NET MAUI and Xamarin</li>
                  <li>Native device features</li>
                  <li>App store release support</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 5. Stats */}
        <section className="stats" aria-label="Company statistics">
          <div className="wrap">
            <dl>
              <div>
                <dt>Years of Expertise</dt>
                <dd><span data-count="11">11</span>+</dd>
              </div>

              <div>
                <dt>Projects Delivered</dt>
                <dd><span data-count="91">91</span>+</dd>
              </div>

              <div>
                <dt>.NET Developers</dt>
                <dd><span data-count="10">10</span>+</dd>
              </div>

              <div>
                <dt>Senior or Middle-Level Developers</dt>
                <dd><span data-count="85">85</span>%</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 6. Why Choose Us */}
        <section className="sec" aria-labelledby="why-title">
          <div className="wrap why">
            <div className="sec__head">
              <h2 id="why-title">Why Choose Wellcreator</h2>
              <p>
                A delivery partner that is open about process, careful
                about quality and around after launch.
              </p>
            </div>

            <ul className="why__list">
              <li className="why__big">
                <svg className="ic"><use href="#i-code" /></svg>
                <h3>.NET Development Consulting</h3>
                <p>
                  Senior engineers help you choose the right architecture,
                  tools and roadmap before a line of code is written.
                </p>
              </li>

              <li>
                <svg className="ic"><use href="#i-users" /></svg>
                <h3>Staff Augmentation</h3>
                <p>Add experienced .NET developers to your team quickly.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-chart" /></svg>
                <h3>Agile Development Methodologies</h3>
                <p>Short sprints, regular demos and room to change direction.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-check" /></svg>
                <h3>Quality-Centric Approach</h3>
                <p>Code reviews and automated and manual testing at every stage.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-shield" /></svg>
                <h3>Support &amp; Maintenance</h3>
                <p>Updates, monitoring and fixes after release.</p>
              </li>

              <li>
                <svg className="ic"><use href="#i-globe" /></svg>
                <h3>Transparent Procedure</h3>
                <p>Clear scope, pricing and progress reports throughout.</p>
              </li>
            </ul>
          </div>
        </section>

        {/* 7. Solutions Carousel */}
        <section className="sec sec--navy" aria-labelledby="sol-title">
          <div className="wrap">
            <div className="sec__head sec__head--row">
              <div>
                <h2 id="sol-title">.NET Development Solutions</h2>
                <p>Modern architectures built on the .NET ecosystem.</p>
              </div>

              <div className="car__ctl">
                <button
                  className="car__btn"
                  id="prev"
                  type="button"
                  aria-label="Previous solution"
                >
                  <svg className="ic flip"><use href="#i-arrow" /></svg>
                </button>

                <button
                  className="car__btn"
                  id="next"
                  type="button"
                  aria-label="Next solution"
                >
                  <svg className="ic"><use href="#i-arrow" /></svg>
                </button>
              </div>
            </div>

            <div
              className="car"
              role="region"
              aria-roledescription="carousel"
              aria-label=".NET solutions"
              tabIndex="0"
            >
              <ul className="car__track" id="track" aria-live="polite">
                <li>
                  <svg className="ic"><use href="#i-box" /></svg>
                  <h3>.NET Microservice Development</h3>
                  <p>Independent, resilient services that scale and deploy separately.</p>
                </li>

                <li>
                  <svg className="ic"><use href="#i-cloud" /></svg>
                  <h3>.NET Cloud Development</h3>
                  <p>Cloud-native applications for Azure and other major platforms.</p>
                </li>

                <li>
                  <svg className="ic"><use href="#i-cpu" /></svg>
                  <h3>.NET Machine Learning App Development</h3>
                  <p>Apps that predict, classify and automate using ML.NET and AI services.</p>
                </li>

                <li>
                  <svg className="ic"><use href="#i-plug" /></svg>
                  <h3>.NET Internet of Things App Development</h3>
                  <p>Connected device software with real-time data and dashboards.</p>
                </li>
              </ul>
            </div>

            <p className="car__status" id="status" aria-hidden="true"></p>
          </div>
        </section>

        {/* 8. Highlight */}
        <section className="sec" aria-labelledby="hl-title">
          <div className="wrap hl">
            <div>
              <h2 id="hl-title">Need a Mobile App Built on .NET?</h2>
              <p>
                Reach users on iOS and Android with one shared codebase.
                Our team plans, designs, builds and launches mobile
                applications that feel native and integrate with your
                existing .NET systems.
              </p>

              <a className="btn" href="#contact">
                Discuss your app
                <svg className="ic"><use href="#i-arrow" /></svg>
              </a>
            </div>

            <div className="hl__art" aria-hidden="true">
              <div className="phone">
                <span></span>
                <i></i><i></i><i></i>
                <b></b>
              </div>

              <div className="phone phone--b">
                <span></span>
                <i></i><i></i>
                <b></b>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
};

export default DotNetDevelopment;
