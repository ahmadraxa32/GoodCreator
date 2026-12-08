import { memo, useCallback, useId, useMemo, useRef, useState } from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { ArrowUpRight, MessageCircle, Search, SearchX, X } from 'lucide-react';
import './FAQ.scss';

/* ---------- Sample data (replace with your real content; same shape) ---------- */
// Sample content. Replace the copy with your real answers; the shape stays the same.
// { id, category, question, answer, searchText? }
// `answer` can be a string or React content. For JSX answers, define the dataset in a .jsx file.
// `searchText` is optional and lets the search match answers that are React content.

export const faqData = [
  { id: 1, category: 'General', question: 'What services does WellCreator provide?', answer: 'WellCreator provides web development, software development, SaaS solutions, and more.' },
  { id: 2, category: 'Pricing', question: 'How much does a project cost?', answer: 'Project pricing depends on requirements, complexity, and delivery timelines.' },
  { id: 3, category: 'Process', question: 'How does a project start?', answer: 'You share your goals through the contact form. Our team reviews them, follows up with questions, and proposes the next steps.' },
  { id: 4, category: 'Process', question: 'Can I request changes during the project?', answer: 'Yes. Changes are discussed with the team, and any impact on scope or timeline is confirmed before work continues.' },
  { id: 5, category: 'Support', question: 'Do you offer support after launch?', answer: 'Support options are agreed with you for each project, so the level of help matches what your product needs.' },
  { id: 6, category: 'General', question: 'Can I speak to someone before committing?', answer: 'Yes. Reach out through the contact page and a member of the team will get back to you.' },
];

export const saasFaqData = [
  { id: 'saas-1', category: 'Product', question: 'What is a SaaS product and how does it work?', answer: 'SaaS (software as a service) is software you use online through your browser, without installing or maintaining it yourself.' },
  { id: 'saas-2', category: 'Product', question: 'Can the product be tailored to my business?', answer: 'Configuration and customisation options depend on the product and your requirements. Tell us what you need and we will confirm what is possible.' },
  { id: 'saas-3', category: 'Pricing', question: 'How is pricing structured?', answer: 'Pricing depends on the plan, the number of users, and any extra services you choose. We confirm everything before you commit.' },
  { id: 'saas-4', category: 'Security', question: 'How is my data handled?', answer: 'Your data is used only to provide the service. Details about storage and access are shared during onboarding.' },
  { id: 'saas-5', category: 'Support', question: 'What support is available?', answer: 'Our team supports you through onboarding and day-to-day use. Specific support terms are confirmed in your agreement.' },
];

export const referralFaqData = [
  { id: 'ref-1', category: 'Getting started', question: 'Do I need sales experience?', answer: 'Previous experience is useful, but applicants with a strong network and communication skills may also apply.' },
  { id: 'ref-2', category: 'Getting started', question: 'Is there a joining fee?', answer: 'Any applicable program conditions will be confirmed before onboarding.' },
  { id: 'ref-3', category: 'Earnings', question: 'How much can I earn?', answer: 'Commission depends on the service, approved partner terms and eligible client payments. There is no guaranteed income.' },
  { id: 'ref-4', category: 'Earnings', question: 'When will I be paid?', answer: 'The payout schedule and eligibility rules will be shared during onboarding.' },
  { id: 'ref-5', category: 'Tracking', question: 'Can I track my referrals?', answer: 'Approved partners will receive access to the partner workflow once the HRM integration is available.' },
  { id: 'ref-6', category: 'Getting started', question: 'Is this a salaried job?', answer: 'No. This is an independent referral opportunity, not a salaried job.' },
];

/**
 * Reusable WellCreator FAQ component.
 *
 * Content:   eyebrow, title, subtitle (pass '' to hide), children (optional supporting content),
 *            faqs [{ id, category, question, answer, searchText? }]
 * Look:      variant 'default' | 'minimal' | 'card' | 'dark', layout 'stacked' | 'split', className
 * Behaviour: allowMultiple, defaultOpen (index, array of indexes, or null), showSearch,
 *            showCategories, showNumbers, onToggle({ id, index, question, open })
 * Support:   showContactCTA, contactText, contactLabel, contactLink
 */

const EMPTY = [];
const ALL = 'All';

const keyOf = (faq, index) => String(faq.id ?? index);
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const initialOpen = (faqs, defaultOpen, multiple) => {
  const list = Array.isArray(defaultOpen) ? defaultOpen : defaultOpen == null ? [] : [defaultOpen];
  const ids = list.filter((i) => faqs[i]).map((i) => keyOf(faqs[i], i));
  return multiple ? ids : ids.slice(0, 1);
};

// Wraps matches of the search query in <mark>. Only used for plain-text content.
const Highlight = ({ text, query }) => {
  if (!query) return text;
  const parts = text.split(new RegExp(`(${escapeRe(query)})`, 'gi'));
  return parts.map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
};

const FAQItem = memo(({ faq, id, number, showNumber, query }) => (
  <Accordion.Item value={id} className="wc-faq__item" data-faq-id={id} style={{ '--i': Math.min(number, 8) }}>
    <Accordion.Header className="wc-faq__header">
      <Accordion.Trigger className="wc-faq__trigger">
        {showNumber && <span className="wc-faq__num" aria-hidden="true">{String(number).padStart(2, '0')}</span>}
        <span className="wc-faq__question"><Highlight text={faq.question} query={query} /></span>
        <span className="wc-faq__icon" aria-hidden="true"><i /><i /></span>
      </Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Content className="wc-faq__content">
      <div className="wc-faq__answer">
        {typeof faq.answer === 'string'
          ? <p><Highlight text={faq.answer} query={query} /></p>
          : faq.answer}
      </div>
    </Accordion.Content>
  </Accordion.Item>
));
FAQItem.displayName = 'FAQItem';

const FAQ = ({
  title = 'Frequently Asked Questions',
  subtitle = 'Quick answers to the questions we hear most.',
  eyebrow = 'FAQs',
  faqs = faqData,
  variant = 'default',
  layout = 'stacked',
  allowMultiple = false,
  defaultOpen = 0,
  showSearch = false,
  showCategories = false,
  showNumbers = false,
  showContactCTA = false,
  contactText = 'Still have questions? Our team is happy to help.',
  contactLabel = 'Contact support',
  contactLink = '/contact',
  className = '',
  onToggle,
  children,
}) => {
  const list = faqs || EMPTY;
  const searchId = useId();
  const searchRef = useRef(null);
  const [openIds, setOpenIds] = useState(() => initialOpen(list, defaultOpen, allowMultiple));
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL);

  const entries = useMemo(() => list.map((faq, index) => ({ faq, index, id: keyOf(faq, index) })), [list]);
  const byId = useMemo(() => new Map(entries.map((e) => [e.id, e])), [entries]);

  const categories = useMemo(() => {
    const counts = new Map();
    list.forEach((f) => { if (f.category) counts.set(f.category, (counts.get(f.category) || 0) + 1); });
    return [...counts.entries()];
  }, [list]);

  const q = query.trim();
  const visible = useMemo(() => {
    const needle = q.toLowerCase();
    return entries.filter(({ faq }) => {
      if (category !== ALL && faq.category !== category) return false;
      if (!needle) return true;
      const haystack = `${faq.question} ${typeof faq.answer === 'string' ? faq.answer : ''} ${faq.searchText || ''}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [entries, q, category]);

  // Single place that updates open state and reports changes to onToggle.
  const commit = useCallback((next) => {
    const prev = openIds;
    setOpenIds(next);
    if (!onToggle) return;
    const emit = (id, open) => {
      const e = byId.get(id);
      if (e) onToggle({ id: e.faq.id ?? e.index, index: e.index, question: e.faq.question, open });
    };
    next.filter((id) => !prev.includes(id)).forEach((id) => emit(id, true));
    prev.filter((id) => !next.includes(id)).forEach((id) => emit(id, false));
  }, [openIds, onToggle, byId]);

  // Escape closes the question that currently has focus. Arrow keys, Home, End, Enter and Space come from Radix.
  const onKeyDown = (e) => {
    if (e.key !== 'Escape') return;
    const item = e.target.closest && e.target.closest('[data-faq-id]');
    if (!item) return;
    const id = item.getAttribute('data-faq-id');
    if (openIds.includes(id)) {
      commit(openIds.filter((x) => x !== id));
      const trigger = item.querySelector('button');
      if (trigger) trigger.focus();
    }
  };

  const clearSearch = () => { setQuery(''); if (searchRef.current) searchRef.current.focus(); };
  const resetAll = () => { setQuery(''); setCategory(ALL); };

  const rootProps = allowMultiple
    ? { type: 'multiple', value: openIds, onValueChange: commit }
    : { type: 'single', collapsible: true, value: openIds[0] ?? '', onValueChange: (v) => commit(v ? [v] : []) };

  const filtering = Boolean(q) || category !== ALL;
  const hasHead = eyebrow || title || subtitle || children;
  const external = /^https?:/i.test(contactLink);
  const rootClass = ['wc-faq', `wc-faq--${variant}`, `wc-faq--${layout}`, showNumbers && 'wc-faq--has-numbers', className].filter(Boolean).join(' ');

  return (
    <section className={rootClass} aria-label={title || 'Frequently asked questions'}>
      <div className="wc-faq__inner">
        <div className="wc-faq__layout">
          {hasHead && (
            <header className="wc-faq__head">
              {eyebrow && <p className="wc-faq__eyebrow">{eyebrow}</p>}
              {title && <h2 className="wc-faq__title">{title}</h2>}
              {subtitle && <p className="wc-faq__subtitle">{subtitle}</p>}
              {children && <div className="wc-faq__extra">{children}</div>}
            </header>
          )}

          <div className="wc-faq__main">
            {(showSearch || (showCategories && categories.length > 1)) && (
              <div className="wc-faq__tools">
                {showSearch && (
                  <div className="wc-faq__search">
                    <Search className="wc-faq__search-icon" size={18} aria-hidden="true" />
                    <label className="wc-faq__sr" htmlFor={searchId}>Search questions</label>
                    <input id={searchId} ref={searchRef} type="search" value={query} placeholder="Search questions"
                      autoComplete="off" onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Escape' && query) { e.stopPropagation(); setQuery(''); } }} />
                    {query && (
                      <button type="button" className="wc-faq__clear" onClick={clearSearch} aria-label="Clear search"><X size={16} aria-hidden="true" /></button>
                    )}
                  </div>
                )}
                {showCategories && categories.length > 1 && (
                  <div className="wc-faq__cats" role="group" aria-label="Filter by category">
                    {[[ALL, list.length], ...categories].map(([name, count]) => (
                      <button key={name} type="button" className={`wc-faq__cat ${category === name ? 'is-active' : ''}`}
                        aria-pressed={category === name} onClick={() => setCategory(name)}>
                        {name}<span>{count}</span>
                      </button>
                    ))}
                  </div>
                )}
                <p className="wc-faq__status" role="status" aria-live="polite">
                  {filtering ? `${visible.length} of ${entries.length} questions` : ''}
                </p>
              </div>
            )}

            {visible.length > 0 ? (
              <Accordion.Root key={allowMultiple ? 'multi' : 'single'} className="wc-faq__list" onKeyDown={onKeyDown} {...rootProps}>
                {visible.map(({ faq, id }, position) => (
                  <FAQItem key={id} faq={faq} id={id} query={q} number={position + 1} showNumber={showNumbers} />
                ))}
              </Accordion.Root>
            ) : (
              <div className="wc-faq__empty">
                <SearchX size={28} aria-hidden="true" />
                <p>{list.length === 0 ? 'No questions available yet.' : q ? <>No questions match “{q}”.</> : 'No questions in this category.'}</p>
                {filtering && <button type="button" onClick={resetAll}>Clear filters</button>}
              </div>
            )}
          </div>

          {showContactCTA && (
            <aside className="wc-faq__cta" aria-label="Contact support">
              <span className="wc-faq__cta-icon" aria-hidden="true"><MessageCircle size={20} /></span>
              <p>{contactText}</p>
              <a className="wc-faq__cta-btn" href={contactLink} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {contactLabel}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
};

export default FAQ;