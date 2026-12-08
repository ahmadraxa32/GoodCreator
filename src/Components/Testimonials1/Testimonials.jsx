import { useCallback, useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
} from "lucide-react";
import "./Testimonials.scss";

/**
 * Default content (placeholder: replace with real client feedback).
 *  - project:   name of the delivered product
 *  - service:   what Wellcreator built
 *  - delivered: month/year the project went live
 *  - results:   2-3 short outcomes { value, label }
 *  - image:     optional avatar URL (initials are shown if empty)
 */
const DEFAULT_ITEMS = [
  {
    id: 1,
    project: "Booking & dispatch platform",
    service: "Web app development",
    delivered: "Oct 2025",
    quote:
      "We came with a rough spec and a tight deadline. Wellcreator tightened the scope, shipped in stages, and the platform has run without major issues since launch day.",
    results: [
      { value: "11 weeks", label: "Idea to launch" },
      { value: "-60%", label: "Manual dispatch work" },
    ],
    name: "Sarah Mitchell",
    role: "Operations Director, Northpeak Logistics",
    rating: 5,
    image: "",
  },
  {
    id: 2,
    project: "Patient appointment app",
    service: "Mobile app (iOS & Android)",
    delivered: "Aug 2025",
    quote:
      "We always knew what was being built and what came next. The app went through App Store review on the first try, and the handover docs meant our own team could take over.",
    results: [
      { value: "4.7★", label: "App Store rating" },
      { value: "9,000+", label: "Bookings in 3 months" },
    ],
    name: "Daniel Okafor",
    role: "Founder, Brightleaf Health",
    rating: 5,
    image: "",
  },
  {
    id: 3,
    project: "Internal reporting dashboard",
    service: "Custom software & integrations",
    delivered: "Jun 2025",
    quote:
      "Our monthly reports used to take a full day in spreadsheets. Now the numbers are ready when the month closes, and the team still answers quickly when we need a change.",
    results: [
      { value: "6 hrs → 5 min", label: "Report generation" },
      { value: "0", label: "Critical bugs post-launch" },
    ],
    name: "Priya Raman",
    role: "Product Manager, Ledgerline",
    rating: 5,
    image: "",
  },
];

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

// Cards visible at once: 3 desktop, 2 tablet, 1 mobile
const getPerView = () => {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
};

const Testimonials = ({
  label = "Client Testimonials",
  title = "What Our Clients Say",
  description = "Feedback from teams whose projects we have designed, built and shipped.",
  items = DEFAULT_ITEMS,
  autoPlay = 6000, // ms between slides, 0 to turn off
  className = "",
}) => {
  const count = items.length;
  const [active, setActive] = useState(0);
  const [perView, setPerView] = useState(getPerView);
  const [paused, setPaused] = useState(false);
  const prevOffsets = useRef([]);
  const touchX = useRef(null);

  // Responsive cards-per-view
  useEffect(() => {
    const onResize = () => setPerView(getPerView());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const goTo = useCallback(
    (i) => setActive(((i % count) + count) % count),
    [count],
  );
  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Optional autoplay (pauses on hover/focus, off for reduced motion)
  useEffect(() => {
    if (!autoPlay || paused || count < 2) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % count), autoPlay);
    return () => clearInterval(id);
  }, [autoPlay, paused, count]);

  // Circular offset of each card relative to the active one
  const half = Math.floor(count / 2);
  const start = perView === 3 ? -1 : 0; // active card sits in the middle on desktop
  const offsets = items.map(
    (_, i) => ((((i - active + half) % count) + count) % count) - half,
  );

  // Cards that wrap around the loop snap instead of flying across the row
  const wraps = offsets.map(
    (o, i) =>
      prevOffsets.current[i] !== undefined &&
      Math.abs(o - prevOffsets.current[i]) > 1,
  );
  useEffect(() => {
    prevOffsets.current = offsets;
  });

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
  };

  return (
    <section
      className={`wc-testimonials ${className}`.trim()}
      aria-labelledby="wc-testimonials-title"
      onKeyDown={onKeyDown}
    >
      <div className="wc-testimonials__container">
        <header className="wc-testimonials__header">
          <span className="wc-testimonials__label">{label}</span>
          <h2 id="wc-testimonials-title" className="wc-testimonials__title">
            {title}
          </h2>
          <p className="wc-testimonials__description">{description}</p>
        </header>

        <div
          className="wc-testimonials__viewport"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={onTouchEnd}
        >
          <ul
            className="wc-testimonials__track"
            style={{ "--per": perView, "--start": start }}
            aria-live={autoPlay && !paused ? "off" : "polite"}
          >
            {items.map((item, i) => {
              const offset = offsets[i];
              const visible = offset >= start && offset < start + perView;
              const isActive = offset === 0;
              return (
                <li
                  key={item.id ?? item.name}
                  className={[
                    "wc-testimonials__item",
                    isActive && "is-active",
                    !visible && "is-hidden",
                    wraps[i] && "is-wrap",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={{ "--o": offset }}
                  aria-hidden={!visible}
                  aria-label={`Testimonial ${i + 1} of ${count}`}
                  onClick={() => visible && !isActive && goTo(i)}
                >
                  <figure className="wc-testimonials__card">
                    {/* Project header */}
                    <div className="wc-testimonials__project">
                      <div className="wc-testimonials__project-top">
                        <span className="wc-testimonials__badge">
                          <BadgeCheck size={14} aria-hidden="true" />
                          Delivered
                        </span>
                        {item.delivered && (
                          <span className="wc-testimonials__date">
                            {item.delivered}
                          </span>
                        )}
                      </div>
                      <h3 className="wc-testimonials__project-name">
                        {item.project}
                      </h3>
                      <p className="wc-testimonials__service">{item.service}</p>
                    </div>

                    {/* Rating + quote */}
                    <div className="wc-testimonials__body">
                      <div className="wc-testimonials__rating">
                        <div
                          className="wc-testimonials__stars"
                          role="img"
                          aria-label={`Rated ${item.rating} out of 5`}
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              size={15}
                              aria-hidden="true"
                              className={
                                n <= item.rating
                                  ? "wc-testimonials__star is-filled"
                                  : "wc-testimonials__star"
                              }
                            />
                          ))}
                        </div>
                        <Quote
                          className="wc-testimonials__quote-icon"
                          size={22}
                          aria-hidden="true"
                        />
                      </div>
                      <blockquote className="wc-testimonials__text">
                        {item.quote}
                      </blockquote>
                    </div>

                    {/* Results */}
                    {item.results?.length > 0 && (
                      <dl className="wc-testimonials__results">
                        {item.results.map((r) => (
                          <div
                            key={r.label}
                            className="wc-testimonials__result"
                          >
                            <dt className="wc-testimonials__result-label">
                              {r.label}
                            </dt>
                            <dd className="wc-testimonials__result-value">
                              {r.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {/* Author */}
                    <figcaption className="wc-testimonials__author">
                      {item.image ? (
                        <img
                          className="wc-testimonials__avatar"
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          width="40"
                          height="40"
                        />
                      ) : (
                        <span
                          className="wc-testimonials__avatar wc-testimonials__avatar--initials"
                          aria-hidden="true"
                        >
                          {getInitials(item.name)}
                        </span>
                      )}
                      <span className="wc-testimonials__meta">
                        <span className="wc-testimonials__name">
                          {item.name}
                        </span>
                        <span className="wc-testimonials__role">
                          {item.role}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Controls: one button per testimonial, all in a single line */}
        {count > 1 && (
          <div className="wc-testimonials__controls">
            <div className="wc-testimonials__dots">
              {items.map((item, i) => (
                <button
                  key={item.id ?? item.name}
                  type="button"
                  className={`wc-testimonials__dot${
                    i === active ? " is-active" : ""
                  }`}
                  onClick={() => goTo(i)}
                  aria-label={`Show testimonial ${i + 1} of ${count}`}
                  aria-current={i === active ? "true" : undefined}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
