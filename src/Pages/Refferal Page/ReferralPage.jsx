import React, { useEffect, useRef, useState } from 'react';
import './ReferralPage.scss';
import ContactForm from '../../Components/ContactUsc/contact-us';

/* ---------- Content (same copy as the original page) ---------- */
const NAV_LINKS = [
  { id: 'ref-how', label: 'How it works' },
  { id: 'ref-services', label: 'Services' },
  { id: 'ref-faq', label: 'FAQs' },
];

// Illustrative only. These are not live numbers.
const JOURNEY = [
  { title: 'Business referred', note: 'Lead submitted' },
  { title: 'Project confirmed', note: 'Client accepts proposal' },
  { title: 'Payment verified', note: 'Commission review' },
];

const STEPS = [
  { title: 'Apply to join', text: 'Tell us about yourself and how you plan to bring clients.' },
  { title: 'Get approved', text: 'Our team reviews your application and shares onboarding instructions.' },
  { title: 'Refer a business', text: 'Introduce qualified businesses that need our digital services.' },
  { title: 'Earn commission', text: 'Eligible commissions are approved after verified client payments, under the partner terms.' },
];

const SERVICES = [
  { icon: "cart", label: "Website & E-commerce Development" },
  { icon: "phone", label: "Mobile App Development" },
  { icon: "phone", label: "Web Application Development" },
  { icon: "auto", label: "Custom Software Development" },
  { icon: "auto", label: "SaaS Application Development" },
  { icon: "trend", label: "SEO & Digital Marketing" },
];
const BENEFITS = [
  'Flexible, independent referral work',
  'Technical and proposal support',
  'Clear referral and commission status once onboarded',
  'Commission based on approved program terms',
];

const NEXT_STAGES = ['Application received', 'Team review', 'Approval or follow-up', 'Onboarding'];

const EXPERIENCE = [
  ['none', 'No experience'], ['under_1', 'Less than 1 year'], ['1_3', '1–3 years'], ['3_plus', '3+ years'],
];
const SOURCES = [
  ['social', 'Social media'], ['network', 'Personal network'], ['search', 'Search engine'], ['other', 'Other'],
];

const FAQS = [
  { q: 'Do I need sales experience?', a: 'Previous experience is useful, but applicants with a strong network and communication skills may also apply.' },
  { q: 'Is there a joining fee?', a: 'Any applicable program conditions will be confirmed before onboarding.' },
  { q: 'How much can I earn?', a: 'Commission depends on the service, approved partner terms and eligible client payments. There is no guaranteed income.' },
  { q: 'When will I be paid?', a: 'The payout schedule and eligibility rules will be shared during onboarding.' },
  { q: 'Can I track my referrals?', a: 'Approved partners will receive access to the partner workflow once the HRM integration is available.' },
  { q: 'Is this a salaried job?', a: 'No. This is an independent referral opportunity, not a salaried job.' },
];

const MAX_MESSAGE = 1000;
const REQUIRED = ['full_name', 'email', 'phone', 'country'];

/* ---------- Helpers ---------- */
const reducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const useInView = (threshold = 0.2) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) { setSeen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
};

const Reveal = ({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) => {
  const [ref, seen] = useInView(0.12);
  return (
    <Tag ref={ref} className={`wc-reveal ${seen ? 'is-in' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>
  );
};

const jump = (e, id) => {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
};

const PATHS = {
  check: 'M20 6 9 17l-5-5',
  chevron: 'm6 9 6 6 6-6',
  out: 'M7 17 17 7M8 7h9v9',
  cart: 'M6 6h15l-1.5 9h-12zM6 6 5 3H2M9 20.5h.01M18 20.5h.01',
  phone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2',
  trend: 'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',
  auto: 'M21 12a9 9 0 0 0-15-6.7L3 8M3 3v5h5M3 12a9 9 0 0 0 15 6.7l3-2.7M21 21v-5h-5',
};
const Icon = ({ name, size = 18, className = '' }) => (
  <svg className={`rp-icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={PATHS[name]} />
  </svg>
);

/* ---------- Nav ---------- */

/* ---------- Hero ---------- */
// The active stage fills over a few seconds, then the next one starts.
// Hovering or focusing pauses it. With reduced motion it stays on the stage you pick.
const JourneyCard = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setActive((a) => (a + 1) % JOURNEY.length);

  return (
    <aside className={`rp-visual ${paused ? 'is-paused' : ''}`} aria-label="Illustrative referral progress"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="rp-visual-head">
        <div>
          <p className="rp-kicker">PARTNER JOURNEY</p>
          <h2>One introduction.<br />More possibilities.</h2>
        </div>
        <span className="rp-orb" aria-hidden="true"><Icon name="out" size={24} /></span>
      </div>
      <ol className="rp-journey">
        {JOURNEY.map((j, i) => (
          <li key={j.title} className={i <= active ? 'is-reached' : ''}>
            <button type="button" className={`rp-progress ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}
              onClick={() => setActive(i)} aria-current={i === active ? 'step' : undefined}>
              <span className="rp-progress__badge">{i < active ? <Icon name="check" size={16} /> : i + 1}</span>
              <span className="rp-progress__text"><strong>{j.title}</strong><small>{j.note}</small></span>
              <b aria-hidden="true">→</b>
              {i === active && <i className="rp-progress__bar" onAnimationEnd={next} />}
            </button>
          </li>
        ))}
      </ol>
      <div className="rp-visual-foot">Illustrative journey · not a live dashboard</div>
    </aside>
  );
};

const ReferralHero = () => (
  <section className="rp-hero" aria-labelledby="ref-hero-title">
    <div className="rp-wrap rp-hero-grid">
      <div>
        <p className="rp-kicker">WELLCREATOR • REFERRAL PARTNER PROGRAM</p>
        <h1 id="ref-hero-title">Turn your network into <em>new opportunities.</em></h1>
        <p className="rp-intro">Connect businesses with wellcreator's digital services. Earn commission on eligible successful referrals and build a flexible partnership.</p>
        <div className="rp-actions">
          <a className="rp-button rp-white" href="#ref-apply" onClick={(e) => jump(e, 'ref-apply')}>Become a partner</a>
          <a className="rp-button rp-outline" href="#ref-how" onClick={(e) => jump(e, 'ref-how')}>How it works</a>
        </div>
        <p className="rp-small">Independent partnership · No guaranteed earnings · Approval required</p>
      </div>
      <JourneyCard />
    </div>
  </section>
);

/* ---------- Process ---------- */
const ProcessTimeline = () => {
  const [ref, seen] = useInView(0.3);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!seen) return undefined;
    if (reducedMotion()) { setActive(STEPS.length - 1); return undefined; }
    const timers = STEPS.map((_, i) => setTimeout(() => setActive((a) => Math.max(a, i)), 350 + i * 600));
    return () => timers.forEach(clearTimeout);
  }, [seen]);

  return (
    <ol className="rp-four rp-timeline" ref={ref} style={{ '--p': active < 0 ? 0 : active / (STEPS.length - 1) }}>
      {STEPS.map((s, i) => (
        <li key={s.title} className={`rp-step ${i <= active ? 'is-active' : ''}`}>
          <div className="rp-step__node">
            <button type="button" className="rp-number" onClick={() => setActive(i)} aria-label={`Step ${i + 1}: ${s.title}`}>
              {String(i + 1).padStart(2, '0')}
            </button>
          </div>
          <article className="rp-card">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        </li>
      ))}
    </ol>
  );
};

/* ---------- Services + Benefits ---------- */
const ServicesBenefits = () => (
  <Reveal className="rp-wrap rp-section rp-two">
    {/* Services */}
    <div>
      <p className="rp-kicker">WHAT YOU CAN REFER</p>
      <h2 id="ref-services-title">Help businesses move forward.</h2>
      <p className="rp-muted">
        You introduce the opportunity; our team handles the technical
        discussion, proposal and delivery.
      </p>

      <ul className="rp-services">
        {SERVICES.map((s) => (
          <li key={s.label}>
            <span className="rp-services__icon">
              <Icon name={s.icon} size={20} />
            </span>
            <span className="rp-services__label">{s.label}</span>
            <span className="rp-services__go" aria-hidden="true">
              <Icon name="out" size={18} />
            </span>
          </li>
        ))}
      </ul>
    </div>

    {/* Benefits */}
    <div className="rp-benefits">
      <p className="rp-kicker">WHY PARTNER WITH US</p>
      <h2>Built around your network.</h2>

      <ul className="rp-checks">
        {BENEFITS.map((b, i) => (
          <li key={b} style={{ '--i': i }}>
            <svg
              className="rp-tick"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  </Reveal>
);

/* ---------- Apply: what happens next + form ---------- */
const NextStages = () => {
  const [ref, seen] = useInView(0.4);
  const [lit, setLit] = useState(0);
  useEffect(() => {
    if (!seen) return undefined;
    if (reducedMotion()) { setLit(NEXT_STAGES.length); return undefined; }
    const timers = NEXT_STAGES.map((_, i) => setTimeout(() => setLit(i + 1), 300 + i * 450));
    return () => timers.forEach(clearTimeout);
  }, [seen]);

  return (
    <div className="rp-info" ref={ref}>
      <strong>What happens next?</strong>
      <ol className="rp-next" aria-label="Application received, team review, approval or follow-up, onboarding">
        {NEXT_STAGES.map((s, i) => (
          <li key={s} className={i < lit ? 'is-lit' : ''}><span className="rp-next__dot">{i + 1}</span><span>{s}</span></li>
        ))}
      </ol>
      <p>Submitting a form does not guarantee acceptance or earnings.</p>
    </div>
  );
};

const INITIAL = { full_name: '', email: '', phone: '', country: '', experience: '', referral_source: '', message: '' };

const ApplyForm = () => {
  const [values, setValues] = useState(INITIAL);
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (e) => { setSubmitted(false); setValues((v) => ({ ...v, [e.target.name]: e.target.value })); };
  const done = REQUIRED.filter((k) => values[k].trim()).length + (consent ? 1 : 0);
  const total = REQUIRED.length + 1;

  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <Reveal as="form" className="rp-form" onSubmit={onSubmit}>
      <p className="rp-form__preview">Design preview only — no information will be sent.</p>
      <h3>Partner application</h3>
      <p className="rp-muted">Fields marked * are required.</p>
      <div className="rp-form__progress">
        <div className="rp-meter" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}
          aria-label="Required fields completed"><span style={{ width: `${(done / total) * 100}%` }} /></div>
        <small>{done} of {total} required items complete</small>
      </div>
      <div className="rp-fields">
        <label>Full name *<input name="full_name" value={values.full_name} onChange={set} autoComplete="name" required maxLength={100} /></label>
        <label>Email address *<input name="email" type="email" value={values.email} onChange={set} autoComplete="email" required maxLength={254} /></label>
        <label>Phone / country code *<input name="phone" type="tel" value={values.phone} onChange={set} autoComplete="tel" required maxLength={30} placeholder="+92 ..." /></label>
        <label>Country *<input name="country" value={values.country} onChange={set} autoComplete="country-name" required maxLength={80} /></label>
        <label>Sales experience
          <select name="experience" value={values.experience} onChange={set}>
            <option value="">Select (optional)</option>
            {EXPERIENCE.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label>How did you hear about us?
          <select name="referral_source" value={values.referral_source} onChange={set}>
            <option value="">Select (optional)</option>
            {SOURCES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      </div>
      <label>Tell us about your network (optional)
        <textarea name="message" rows={3} maxLength={MAX_MESSAGE} value={values.message} onChange={set} />
        <small className="rp-count" aria-hidden="true">{values.message.length}/{MAX_MESSAGE}</small>
      </label>
      <label className="rp-check">
        <input name="consent" type="checkbox" required checked={consent} onChange={(e) => { setSubmitted(false); setConsent(e.target.checked); }} />
        <span>I agree to the partner terms and privacy notice and consent to being contacted about this application.</span>
      </label>
      <button type="submit" className="rp-button rp-primary rp-submit">Submit application</button>
      <div role="status" aria-live="polite">
        {submitted && <p className="rp-notice success">Preview only. No application was submitted.</p>}
      </div>
    </Reveal>
  );
};

/* ---------- FAQ ---------- */
const ReferralFAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <div className="rp-wrap rp-section rp-faq">
      <Reveal>
        <p className="rp-kicker">FAQS</p>
        <h2 id="ref-faq-title">Frequently asked questions.</h2>
      </Reveal>
      {FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`rp-faq-item ${isOpen ? 'is-open' : ''}`}>
            <h3>
              <button type="button" id={`ref-faq-btn-${i}`} aria-expanded={isOpen} aria-controls={`ref-faq-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}>
                <span>{f.q}</span><Icon name="chevron" size={20} />
              </button>
            </h3>
            <div className="rp-faq-panel" id={`ref-faq-panel-${i}`} role="region" aria-labelledby={`ref-faq-btn-${i}`}>
              <div><p>{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- Page ---------- */
const ReferralPage = () => (
  <div className="wc-referral-page" id="ref-top">
    <main>
      <ReferralHero />

      <section className="rp-wrap rp-section" id="ref-how" aria-labelledby="ref-how-title">
        <Reveal>
          <p className="rp-kicker">THE PROCESS</p>
          <h2 id="ref-how-title">Four simple steps.</h2>
          <p className="rp-muted">From your first application to your first eligible commission.</p>
        </Reveal>
        <ProcessTimeline />
      </section>

      <section className="rp-tint" id="ref-services" aria-labelledby="ref-services-title">
        <ServicesBenefits />
      </section>
      <section className="rp-wrap rp-section rp-two rp-apply" id="ref-apply" aria-labelledby="ref-apply-title">
        <div>
          <Reveal>
            <p className="rp-kicker">JOIN THE PROGRAM</p>
            <h2 id="ref-apply-title">Let's work together.</h2>
            <p className="rp-muted">Complete the application. Our team will review your details and contact you about the next steps.</p>
          </Reveal>
          <NextStages />
        </div>
        <ApplyForm />
      </section>

      <section className="rp-tint" id="ref-faq" aria-labelledby="ref-faq-title">
        <ReferralFAQ />
      </section>

      <section className="rp-bottom">
        <div className="rp-wrap rp-bottom-inner">
          <div>
            <h2>Ready to make your first connection?</h2>
            <p>Start with your partner application.</p>
          </div>
          <a className="rp-button rp-white rp-pulse" href="#ref-apply" onClick={(e) => jump(e, 'ref-apply')}>Apply now </a>
        </div>
      </section>
    </main>

    <footer className="rp-wrap rp-footer">
      <a className="rp-logo" href="/">wellcreator<span>.</span></a>
      <span>Referral Partner Program</span>
      <div><a href="#ref-top" onClick={(e) => jump(e, 'ref-top')}>Back to top ↑</a></div>
    </footer>
  </div>
);

export default ReferralPage;