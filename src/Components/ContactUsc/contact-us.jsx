import { useEffect, useId, useMemo, useRef, useState } from "react";
import * as PhoneInputModule from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./contact-us.scss";

// Some bundlers (Vite's CommonJS interop) expose the component as default.default, so resolve it defensively.
const PhoneInput =
  PhoneInputModule.default?.default ||
  PhoneInputModule.default ||
  PhoneInputModule;

/* ---------- Default configuration ---------- */
// Default configuration for ContactSection. Every value can be overridden through props.
// Contact details (email, phone, address, hours, social links) are intentionally NOT defaulted here:
// pass your real details from each page, or from one shared config file in your project.

const DEFAULT_CONTENT = {
  eyebrow: "LET'S TALK",
  title: "Have a project in mind? Let's make it happen.",
  subtitle: "",
  description:
    "Share a few details about what you want to build and our team will get back to you with next steps.",
  formTitle: "Send us a message",
  formSubtitle: "Fields marked * are required.",
  submitText: "Send message",
  successTitle: "Message sent",
  successMessage:
    "Thanks for reaching out. Our team will review your message and get back to you.",
  demoMessage:
    "Demo mode: no endpoint is configured, so nothing was sent. Connect an endpoint or onSubmit handler to deliver messages.",
  consentText:
    "I agree to the processing of my details so the team can respond to my enquiry.",
};

const DEFAULT_SERVICES = [
  "Website Development",
  "Mobile App Development",
  "Custom Software",
  "SaaS Development",
  "eCommerce",
  "UI/UX Design",
  "SEO & Digital Marketing",
];

// Currency is an assumption (USD). Pass `budgets` to use your own ranges.
const BUDGET_OPTIONS = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
];

const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Flexible",
];

const CONTACT_METHODS = ["Email", "Phone", "WhatsApp"];

const ALLOWED_FILE_TYPES = [
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "png",
  "jpg",
  "jpeg",
  "txt",
];

// Fields that must be filled. The privacy consent checkbox is always required.
const DEFAULT_REQUIRED = ["fullName", "email", "phone", "service", "message"];

// Wellcreator contact details. Override with the contactInfo prop, or pass contactInfo={{}} to hide them.
const DEFAULT_CONTACT_INFO = {
  email: "info@wellcreator.com",
  offices: [
    {
      name: "Head Office",
      country: "Pakistan",
      address:
        "Office #1, G-Floor, Building #43, Street #9, Shama Road, Ichhra, Lahore, Punjab 54600",
      phones: [
        { label: "Landline", value: "042-37583100", href: "+924237583100" },
        { label: "Mobile", value: "0323-4022301", href: "+923234022301" },
      ],
    },
    {
      name: "UK Office",
      country: "United Kingdom",
      address: "93 Bennetts Castle Lane, Dagenham, England, RM8 3YB",
      phones: [
        { label: "Phone", value: "+44 7354 473871", href: "+447354473871" },
      ],
    },
  ],
};

/* Shape of the contactInfo prop (all optional):
   { email, hours, offices: [{ name, country, address, phones: [{ label, value, href }] }] }
   Shape of socialLinks: [{ label: 'LinkedIn', href: 'https://...', icon?: ReactNode }] */

/* ---------- Field components (inputs, phone, chips, upload, consent) ---------- */
const ICONS = {
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  pin: "M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 6v6l4 2",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
  building:
    "M4 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17M14 9h5a1 1 0 0 1 1 1v11M2 21h20M8 7h2M8 11h2M8 15h2",
  globe:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
  check: "M20 6 9 17l-5-5",
  send: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
  alert:
    "M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  info: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 16v-4M12 8h.01",
  upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6",
  close: "M18 6 6 18M6 6l12 12",
  code: "m16 18 6-6-6-6M8 6l-6 6 6 6",
  mobile:
    "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z",
};

const Icon = ({ name, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d={ICONS[name] || ICONS.info} />
  </svg>
);

const normalizeOptions = (list = []) =>
  list.map((o) => (typeof o === "string" ? { value: o, label: o } : o));

const formatBytes = (n) =>
  n < 1024 * 1024
    ? `${Math.max(1, Math.round(n / 1024))} KB`
    : `${(n / 1024 / 1024).toFixed(1)} MB`;

const describe = (id, error, hint, extra) =>
  [error ? `${id}-err` : null, !error && hint ? `${id}-hint` : null, extra]
    .filter(Boolean)
    .join(" ") || undefined;

/** Shared wrapper: label, optional/required marker, hint and error message. */
const Field = ({
  id,
  label,
  required,
  error,
  hint,
  className = "",
  children,
}) => (
  <div className={`cs-field ${error ? "has-error" : ""} ${className}`.trim()}>
    <label className="cs-label" htmlFor={id}>
      {label}
      {required ? (
        <span className="cs-req" aria-hidden="true">
          {" "}
          *
        </span>
      ) : (
        <span className="cs-opt"> (optional)</span>
      )}
    </label>
    {children}
    {hint && !error && (
      <p className="cs-hint" id={`${id}-hint`}>
        {hint}
      </p>
    )}
    {error && (
      <p className="cs-error" id={`${id}-err`}>
        <Icon name="alert" size={14} />
        {error}
      </p>
    )}
  </div>
);

const TextField = ({
  id,
  label,
  required,
  error,
  hint,
  icon,
  className,
  ...input
}) => (
  <Field
    id={id}
    label={label}
    required={required}
    error={error}
    hint={hint}
    className={className}
  >
    <div className={`cs-input ${icon ? "has-icon" : ""}`}>
      {icon && (
        <span className="cs-input__icon">
          <Icon name={icon} size={17} />
        </span>
      )}
      <input
        id={id}
        aria-invalid={!!error}
        aria-required={required || undefined}
        aria-describedby={describe(id, error, hint)}
        {...input}
      />
    </div>
  </Field>
);

const SelectField = ({
  id,
  label,
  required,
  error,
  hint,
  options,
  placeholder = "Select an option",
  className,
  ...select
}) => (
  <Field
    id={id}
    label={label}
    required={required}
    error={error}
    hint={hint}
    className={className}
  >
    <div className="cs-input cs-input--select">
      <select
        id={id}
        aria-invalid={!!error}
        aria-required={required || undefined}
        aria-describedby={describe(id, error, hint)}
        {...select}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  </Field>
);

const TextAreaField = ({
  id,
  label,
  required,
  error,
  hint,
  className,
  value,
  maxLength,
  ...area
}) => (
  <Field
    id={id}
    label={label}
    required={required}
    error={error}
    hint={hint}
    className={className}
  >
    <div className="cs-input cs-input--area">
      <textarea
        id={id}
        value={value}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-required={required || undefined}
        aria-describedby={describe(id, error, hint, `${id}-count`)}
        {...area}
      />
      <span className="cs-count" id={`${id}-count`}>
        {value.length}/{maxLength}
      </span>
    </div>
  </Field>
);

/**
 * International phone field. react-phone-input-2 owns country detection: typing a dial code such as
 * +92, +971, +44 or +966 updates the flag, and the dropdown lets users pick a country manually.
 * `countryCodeEditable` is left at its default (true) because that is what lets a typed dial code change the flag.
 */
const PhoneField = ({
  id,
  label,
  required,
  error,
  hint,
  value,
  onChange,
  onBlur,
  defaultCountry,
  preferredCountries,
  disabled,
  className,
}) => (
  <Field
    id={id}
    label={label}
    required={required}
    error={error}
    hint={hint}
    className={className}
  >
    <div className="cs-input cs-input--phone">
      <PhoneInput
        country={defaultCountry}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        enableSearch
        autoFormat
        preferredCountries={preferredCountries}
        placeholder="Enter phone number"
        searchPlaceholder="Search country or code"
        searchNotFound="No country found"
        specialLabel=""
        containerClass="cs-phone"
        inputClass="cs-phone__input"
        buttonClass="cs-phone__button"
        dropdownClass="cs-phone__list"
        inputProps={{
          id,
          name: "phone",
          autoComplete: "tel",
          "aria-invalid": !!error,
          "aria-required": required || undefined,
          "aria-describedby": describe(id, error, hint),
        }}
      />
    </div>
  </Field>
);

/** Single-choice radio chips (used for the preferred contact method). */
const ChoiceChips = ({
  id,
  legend,
  options,
  value,
  onChange,
  disabled,
  className = "",
}) => (
  <fieldset className={`cs-field cs-choice ${className}`.trim()}>
    <legend className="cs-label">{legend}</legend>
    <div className="cs-chips" role="radiogroup">
      {options.map((o) => (
        <label key={o.value} className="cs-chip">
          <input
            type="radio"
            name={id}
            value={o.value}
            checked={value === o.value}
            disabled={disabled}
            onChange={() => onChange(o.value)}
          />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  </fieldset>
);

/** File picker with drag and drop, a visible file name, size and a remove button. Works with touch (native picker). */
const FileField = ({
  id,
  label,
  file,
  error,
  hint,
  accept,
  disabled,
  onSelect,
  onRemove,
  className,
}) => {
  const [drag, setDrag] = useState(false);
  const pick = (files) => {
    if (files && files[0]) onSelect(files[0]);
  };
  return (
    <Field
      id={id}
      label={label}
      error={error}
      hint={hint}
      className={className}
    >
      {file ? (
        <div className="cs-file">
          <span className="cs-file__icon">
            <Icon name="file" size={18} />
          </span>
          <span className="cs-file__meta">
            <strong title={file.name}>{file.name}</strong>
            <small>{formatBytes(file.size)}</small>
          </span>
          <button
            type="button"
            className="cs-file__remove"
            onClick={onRemove}
            disabled={disabled}
            aria-label={`Remove ${file.name}`}
          >
            <Icon name="close" size={16} />
          </button>
        </div>
      ) : (
        <label
          className={`cs-drop ${drag ? "is-drag" : ""}`}
          htmlFor={id}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            if (!disabled) pick(e.dataTransfer.files);
          }}
        >
          <input
            id={id}
            type="file"
            accept={accept}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={describe(id, error, hint)}
            onChange={(e) => {
              pick(e.target.files);
              e.target.value = "";
            }}
          />
          <span className="cs-drop__icon">
            <Icon name="upload" size={18} />
          </span>
          <span className="cs-drop__text">
            <strong>Choose a file</strong> or drag it here
          </span>
        </label>
      )}
    </Field>
  );
};

const ConsentField = ({
  id,
  checked,
  onChange,
  error,
  disabled,
  text,
  privacyHref,
}) => (
  <div className={`cs-consent ${error ? "has-error" : ""}`}>
    <label>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>
        {text}
        {privacyHref && (
          <>
            {" "}
            <a href={privacyHref} target="_blank" rel="noopener noreferrer">
              Read the privacy policy
            </a>
            .
          </>
        )}
      </span>
    </label>
    {error && (
      <p className="cs-error" id={`${id}-err`}>
        <Icon name="alert" size={14} />
        {error}
      </p>
    )}
  </div>
);

/* ---------- Left side: intro and contact details ---------- */
const telHref = (p) =>
  `tel:${String(p.href || p.value).replace(/[^\d+]/g, "")}`;

const ContactInfo = ({
  eyebrow,
  title,
  subtitle,
  description,
  contactInfo = {},
  socialLinks = [],
  responseTime = "",
  showDetails = true,
  titleId,
}) => {
  const offices = contactInfo.offices || [];
  const hasDetails =
    contactInfo.email || contactInfo.hours || offices.length > 0;
  return (
    <div className="cs-info">
      <header className="cs-info__intro">
        {eyebrow && <p className="cs-eyebrow">{eyebrow}</p>}
        <h2 className="cs-title" id={titleId}>
          {title}
        </h2>
        {subtitle && <p className="cs-subtitle">{subtitle}</p>}
        {description && <p className="cs-description">{description}</p>}
      </header>

      {showDetails && hasDetails && (
        <div className="cs-details">
          {(contactInfo.email || contactInfo.hours) && (
            <div className="cs-box">
              {contactInfo.email && (
                <p>
                  <small>Email</small>
                  <a href={`mailto:${contactInfo.email}`}>
                    {contactInfo.email}
                  </a>
                </p>
              )}
              {contactInfo.hours && (
                <p>
                  <small>Business hours</small>
                  <span>{contactInfo.hours}</span>
                </p>
              )}
            </div>
          )}
          {offices.length > 0 && (
            <h3 className="cs-offices-title">Our offices</h3>
          )}
          {offices.map((o) => (
            <section className="cs-box" key={o.name}>
              <h4 className="cs-office__name">{o.name}</h4>
              {o.country && <p className="cs-office__country">{o.country}</p>}
              {o.address && (
                <address className="cs-office__address">{o.address}</address>
              )}
              {o.phones && o.phones.length > 0 && (
                <ul className="cs-office__phones">
                  {o.phones.map((p) => (
                    <li key={p.value}>
                      <small>{p.label}</small>
                      <a href={telHref(p)}>{p.value}</a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}

      {showDetails && (responseTime || socialLinks.length > 0) && (
        <div className="cs-meta">
          {responseTime && (
            <p className="cs-response">
              <Icon name="clock" size={15} />
              {responseTime}
            </p>
          )}
          {socialLinks.length > 0 && (
            <ul className="cs-social" aria-label="Social media">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                  >
                    {s.icon || (
                      <span aria-hidden="true">{s.label.slice(0, 2)}</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

/* ---------- Form logic: validation, upload, submit ---------- */
const LABELS = {
  fullName: "Full name",
  email: "Work email",
  phone: "Phone number",
  service: "Service",
  message: "Project description",
};
const ORDER = [
  "fullName",
  "email",
  "phone",
  "company",
  "website",
  "service",
  "budget",
  "timeline",
  "contactMethod",
  "message",
  "attachment",
  "consent",
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const makeId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const normalizeUrl = (v) =>
  /^https?:\/\//i.test(v.trim()) ? v.trim() : `https://${v.trim()}`;

const FORMAT = {
  fullName: (v) => (v.trim().length < 2 ? "Please enter your full name." : ""),
  email: (v) =>
    EMAIL_RE.test(v.trim())
      ? ""
      : "Enter a valid email address, like name@company.com.",
  website: (v) => {
    try {
      return new URL(normalizeUrl(v)).hostname.includes(".")
        ? ""
        : "Enter a valid website address.";
    } catch (e) {
      return "Enter a valid website address.";
    }
  },
  message: (v, min) =>
    v.trim().length < min
      ? `Please describe your project in at least ${min} characters.`
      : "",
};

/**
 * Phone validation uses the country data that react-phone-input-2 passes to onChange:
 * `dialCode` and `format` (for example "+.. ... .......", where each dot is one digit).
 * An empty value (only the dial code) counts as blank. Pass `validatePhone` to override.
 */
const checkPhone = (value, country, required) => {
  const digits = (value || "").replace(/\D/g, "");
  const dial = (country && country.dialCode) || "";
  if (digits.length - dial.length <= 0)
    return required ? `${LABELS.phone} is required.` : "";
  const expected =
    country && country.format ? (country.format.match(/\./g) || []).length : 0;
  if (expected)
    return digits.length === expected
      ? ""
      : "Enter a complete phone number for the selected country.";
  return digits.length >= 8 && digits.length <= 15
    ? ""
    : "Enter a valid phone number.";
};

const ContactForm = ({
  services = [],
  budgets = [],
  timelines = [],
  contactMethods = CONTACT_METHODS,
  flags = {},
  requiredFields = DEFAULT_REQUIRED,
  formTitle,
  formSubtitle,
  submitText,
  successTitle,
  successMessage,
  demoMessage,
  consentText,
  privacyHref,
  endpoint,
  headers,
  submitFormat = "auto",
  timeoutMs = 20000,
  onSubmit,
  onSuccess,
  onError,
  buildPayload,
  validatePhone,
  source = "contact",
  defaultValues = {},
  defaultCountry = "pk",
  preferredCountries = ["pk", "ae", "sa", "gb", "us"],
  messageMaxLength = 1000,
  minMessageLength = 20,
  maxFileSizeMB = 5,
  acceptedFileTypes = ALLOWED_FILE_TYPES,
  showDemoBadge = true,
}) => {
  const uid = useId();
  const id = (k) => `${uid}-${k}`;
  const demo = !endpoint && !onSubmit;

  const serviceOpts = useMemo(() => normalizeOptions(services), [services]);
  const budgetOpts = useMemo(() => normalizeOptions(budgets), [budgets]);
  const timelineOpts = useMemo(() => normalizeOptions(timelines), [timelines]);
  const methodOpts = useMemo(
    () => normalizeOptions(contactMethods),
    [contactMethods],
  );
  const required = useMemo(() => new Set(requiredFields), [requiredFields]);

  const blank = () => ({
    fullName: "",
    email: "",
    company: "",
    website: "",
    service: "",
    budget: "",
    timeline: "",
    contactMethod: (methodOpts[0] && methodOpts[0].value) || "",
    message: "",
    ...defaultValues,
  });
  const [values, setValues] = useState(blank);
  const [phone, setPhone] = useState("");
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | demo | error
  const [serverError, setServerError] = useState("");
  const phoneMeta = useRef({});
  const lock = useRef(false);
  const submissionId = useRef(makeId());
  const doneRef = useRef(null);

  const visible = ORDER.filter(
    (k) =>
      ({
        company: flags.showCompany,
        website: flags.showWebsite,
        service: flags.showService,
        budget: flags.showBudget,
        timeline: flags.showTimeline,
        contactMethod: flags.showContactMethod,
        attachment: flags.showAttachment,
      })[k] ?? true,
  );

  const phoneError = (v, c) =>
    validatePhone
      ? validatePhone(v, c) || ""
      : checkPhone(v, c, required.has("phone"));
  const validateField = (key, val) => {
    if (key === "phone") return phoneError(phone, phoneMeta.current);
    const v = String(val ?? "");
    if (!v.trim())
      return required.has(key)
        ? `${LABELS[key] || "This field"} is required.`
        : "";
    return FORMAT[key] ? FORMAT[key](v, minMessageLength) : "";
  };

  const setValue = (key, val) => {
    setValues((s) => ({ ...s, [key]: val }));
    if (touched[key])
      setErrors((e) => ({ ...e, [key]: validateField(key, val) }));
    if (status === "error") setStatus("idle");
  };
  const touch = (key) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((e) => ({ ...e, [key]: validateField(key, values[key]) }));
  };

  const onPhone = (val, country) => {
    phoneMeta.current = country || {};
    setPhone(val);
    if (touched.phone)
      setErrors((e) => ({ ...e, phone: phoneError(val, country) }));
  };

  const onFile = (f) => {
    const ext = f.name.split(".").pop().toLowerCase();
    if (!acceptedFileTypes.includes(ext)) {
      setFile(null);
      setFileError(
        `Unsupported file type. Allowed: ${acceptedFileTypes.join(", ")}.`,
      );
      return;
    }
    if (f.size > maxFileSizeMB * 1024 * 1024) {
      setFile(null);
      setFileError(
        `File is too large. The maximum size is ${maxFileSizeMB} MB.`,
      );
      return;
    }
    setFile(f);
    setFileError("");
  };

  const phoneFilled =
    phone.replace(/\D/g, "").length >
    ((phoneMeta.current && phoneMeta.current.dialCode) || "").length;

  const validateAll = () => {
    const next = {};
    visible.forEach((k) => {
      if (!["contactMethod", "attachment", "consent"].includes(k))
        next[k] = validateField(k, values[k]);
    });
    if (fileError) next.attachment = fileError;
    if (!consent) next.consent = "Please accept to continue.";
    return Object.fromEntries(Object.entries(next).filter(([, v]) => v));
  };

  const send = async (payload) => {
    const body = buildPayload ? buildPayload(payload) : payload;
    const multipart =
      submitFormat === "formdata" || (submitFormat === "auto" && file);
    let data;
    let hdrs = { ...headers };
    if (multipart) {
      data = new FormData();
      Object.entries(body).forEach(([k, v]) => {
        if (v !== "" && v != null) data.append(k, v);
      });
      if (file) data.append("attachment", file, file.name);
    } else {
      data = JSON.stringify(body);
      hdrs = { "Content-Type": "application/json", ...hdrs };
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: hdrs,
        body: data,
        signal: controller.signal,
      });
      if (!res.ok) {
        let userMessage;
        try {
          const j = await res.json();
          userMessage = j.message || j.error;
        } catch (e) {
          /* non-JSON error body */
        }
        throw Object.assign(new Error(`Request failed (${res.status})`), {
          userMessage,
        });
      }
    } finally {
      clearTimeout(timer);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (lock.current || status === "submitting") return; // prevents duplicate submissions
    setAttempted(true);
    const errs = validateAll();
    setErrors(errs);
    setTouched(Object.fromEntries(ORDER.map((k) => [k, true])));
    const first = ORDER.find((k) => errs[k]);
    if (first) {
      const el = document.getElementById(id(first));
      if (el) el.focus();
      return;
    }

    lock.current = true;
    setStatus("submitting");
    setServerError("");
    const digits = phone.replace(/\D/g, "");
    const optional = {
      company: flags.showCompany,
      website: flags.showWebsite,
      service: flags.showService,
      budget: flags.showBudget,
      timeline: flags.showTimeline,
      contactMethod: flags.showContactMethod,
    };
    const payload = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: `+${digits}`,
      phoneCountry: phoneMeta.current.countryCode || defaultCountry,
      ...Object.fromEntries(
        Object.entries(optional)
          .filter(([, on]) => on)
          .map(([k]) => [
            k,
            k === "website" && values.website.trim()
              ? normalizeUrl(values.website)
              : values[k],
          ]),
      ),
      message: values.message.trim(),
      attachmentName: file ? file.name : "",
      source,
      page: typeof window !== "undefined" ? window.location.pathname : "",
      submissionId: submissionId.current,
      submittedAt: new Date().toISOString(),
    };
    try {
      if (onSubmit) {
        await onSubmit(payload, file);
        setStatus("success");
        if (onSuccess) onSuccess(payload);
      } else if (endpoint) {
        await send(payload);
        setStatus("success");
        if (onSuccess) onSuccess(payload);
      } else {
        // eslint-disable-next-line no-console
        console.warn(
          "[ContactSection] Demo mode: no endpoint or onSubmit provided. Nothing was sent.",
        );
        setStatus("demo");
      }
    } catch (err) {
      lock.current = false;
      setServerError(
        err.name === "AbortError"
          ? "The request timed out. Please try again."
          : err.userMessage ||
              "We could not send your message. Please try again in a moment.",
      );
      setStatus("error");
      if (onError) onError(err);
    }
  };

  const reset = () => {
    lock.current = false;
    submissionId.current = makeId();
    phoneMeta.current = {};
    setValues(blank());
    setPhone("");
    setFile(null);
    setFileError("");
    setConsent(false);
    setErrors({});
    setTouched({});
    setAttempted(false);
    setServerError("");
    setStatus("idle");
  };

  useEffect(() => {
    if ((status === "success" || status === "demo") && doneRef.current)
      doneRef.current.focus();
  }, [status]);

  const busy = status === "submitting";
  const errorCount = Object.values(errors).filter(Boolean).length;

  if (status === "success" || status === "demo") {
    const isDemo = status === "demo";
    return (
      <div className="cs-form-wrap">
        <div className={`cs-done ${isDemo ? "is-demo" : ""}`} role="status">
          <span className="cs-done__icon" aria-hidden="true">
            {isDemo ? (
              <Icon name="info" size={30} />
            ) : (
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            )}
          </span>
          <h3 className="cs-done__title" tabIndex={-1} ref={doneRef}>
            {isDemo ? "Demo mode: nothing was sent" : successTitle}
          </h3>
          <p className="cs-done__text">
            {isDemo ? demoMessage : successMessage}
          </p>
          <button
            type="button"
            className="cs-btn cs-btn--ghost"
            onClick={reset}
          >
            {isDemo ? "Back to form" : "Send another message"}
          </button>
        </div>
      </div>
    );
  }

  const show = (k) => visible.includes(k);
  const hasProject = ["service", "budget", "timeline", "contactMethod"].some(
    show,
  );

  return (
    <div className="cs-form-wrap">
      <form
        className="cs-form"
        onSubmit={submit}
        noValidate
        aria-busy={busy}
        aria-labelledby={id("title")}
      >
        <header className="cs-form__head">
          {demo && showDemoBadge && (
            <p className="cs-demo">
              Demo mode: no endpoint is configured, so nothing will be sent.
            </p>
          )}
          <h3 className="cs-form__title" id={id("title")}>
            {formTitle}
          </h3>
          {formSubtitle && <p className="cs-form__subtitle">{formSubtitle}</p>}
        </header>

        <div className="cs-grid">
          <TextField
            id={id("fullName")}
            name="fullName"
            label="Full name"
            required={required.has("fullName")}
            error={errors.fullName}
            value={values.fullName}
            autoComplete="name"
            placeholder="Your full name"
            maxLength={100}
            disabled={busy}
            onChange={(e) => setValue("fullName", e.target.value)}
            onBlur={() => touch("fullName")}
          />
          <TextField
            id={id("email")}
            name="email"
            type="email"
            label="Work email"
            required={required.has("email")}
            error={errors.email}
            value={values.email}
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            maxLength={254}
            disabled={busy}
            onChange={(e) => setValue("email", e.target.value)}
            onBlur={() => touch("email")}
          />
          <PhoneField
            id={id("phone")}
            label="Phone number"
            required={required.has("phone")}
            error={errors.phone}
            value={phone}
            onChange={onPhone}
            onBlur={() => touch("phone")}
            defaultCountry={defaultCountry}
            preferredCountries={preferredCountries}
            disabled={busy}
            hint="Type a country code such as +92, or pick a country."
          />
          {show("company") && (
            <TextField
              id={id("company")}
              name="company"
              label="Company name"
              error={errors.company}
              value={values.company}
              autoComplete="organization"
              placeholder="Company name"
              maxLength={120}
              disabled={busy}
              onChange={(e) => setValue("company", e.target.value)}
              onBlur={() => touch("company")}
            />
          )}
          {show("website") && (
            <TextField
              id={id("website")}
              name="website"
              label="Website URL"
              className="cs-span-2"
              error={errors.website}
              value={values.website}
              autoComplete="url"
              inputMode="url"
              placeholder="https://yourcompany.com"
              maxLength={200}
              disabled={busy}
              onChange={(e) => setValue("website", e.target.value)}
              onBlur={() => touch("website")}
            />
          )}
          {hasProject && (
            <>
              {show("service") && (
                <SelectField
                  id={id("service")}
                  name="service"
                  label="Service required"
                  required={required.has("service")}
                  error={errors.service}
                  options={serviceOpts}
                  value={values.service}
                  disabled={busy}
                  onChange={(e) => setValue("service", e.target.value)}
                  onBlur={() => touch("service")}
                />
              )}
              {show("budget") && (
                <SelectField
                  id={id("budget")}
                  name="budget"
                  label="Project budget"
                  options={budgetOpts}
                  value={values.budget}
                  placeholder="Select a range"
                  disabled={busy}
                  onChange={(e) => setValue("budget", e.target.value)}
                />
              )}
              {show("timeline") && (
                <SelectField
                  id={id("timeline")}
                  name="timeline"
                  label="Project timeline"
                  options={timelineOpts}
                  value={values.timeline}
                  placeholder="Select a timeline"
                  disabled={busy}
                  onChange={(e) => setValue("timeline", e.target.value)}
                />
              )}
              {show("contactMethod") && (
                <ChoiceChips
                  id={id("contactMethod")}
                  legend="Preferred contact method"
                  options={methodOpts}
                  value={values.contactMethod}
                  disabled={busy}
                  className="cs-span-2"
                  onChange={(v) => setValue("contactMethod", v)}
                />
              )}
            </>
          )}
          <TextAreaField
            id={id("message")}
            name="message"
            label="Project description"
            required={required.has("message")}
            error={errors.message}
            className="cs-span-2"
            value={values.message}
            rows={5}
            maxLength={messageMaxLength}
            disabled={busy}
            placeholder="What are you building, and what would a great result look like?"
            onChange={(e) => setValue("message", e.target.value)}
            onBlur={() => touch("message")}
          />
          {show("attachment") && (
            <FileField
              id={id("attachment")}
              label="Attachment"
              className="cs-span-2"
              file={file}
              error={errors.attachment || fileError}
              disabled={busy}
              accept={acceptedFileTypes.map((t) => `.${t}`).join(",")}
              hint={`Optional. ${acceptedFileTypes.join(", ")} up to ${maxFileSizeMB} MB.`}
              onSelect={onFile}
              onRemove={() => {
                setFile(null);
                setFileError("");
              }}
            />
          )}
        </div>

        <ConsentField
          id={id("consent")}
          checked={consent}
          error={errors.consent}
          disabled={busy}
          text={consentText}
          privacyHref={privacyHref}
          onChange={(v) => {
            setConsent(v);
            if (touched.consent || attempted)
              setErrors((x) => ({
                ...x,
                consent: v ? "" : "Please accept to continue.",
              }));
          }}
        />

        {attempted && errorCount > 0 && (
          <p className="cs-summary" role="alert">
            <Icon name="alert" size={16} />
            Please fix{" "}
            {errorCount === 1
              ? "the highlighted field"
              : `the ${errorCount} highlighted fields`}{" "}
            and try again.
          </p>
        )}
        {status === "error" && (
          <p className="cs-summary cs-summary--server" role="alert">
            <Icon name="alert" size={16} />
            {serverError}
          </p>
        )}

        <button
          type="submit"
          className={`cs-btn cs-btn--primary ${busy ? "is-loading" : ""}`}
          disabled={busy}
          aria-busy={busy}
        >
          {busy ? (
            <>
              <span className="cs-spinner" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              {submitText}
              <Icon name="send" size={16} />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

/* ---------- Main component ---------- */
/**
 * Universal contact section.
 *
 * Content:   eyebrow, title, subtitle, description, formTitle, formSubtitle, submitText, successTitle, successMessage,
 *            consentText, privacyHref
 * Contact:   contactInfo { email, hours, offices: [{ name, country, address, phones: [{ label, value, href }] }] }
 *            (defaults to the Wellcreator details; pass contactInfo={{}} or showInfo={false} to hide), socialLinks, responseTime
 * Layout:    layout 'split' | 'centered' | 'compact', theme 'light' | 'dark', className, showInfo
 * Fields:    services, budgets, timelines, contactMethods (arrays of strings or { value, label })
 *            showService, showCompany, showWebsite, showBudget, showTimeline, showContactMethod, showAttachment
 *            (optional fields default to on, and off in the compact layout), requiredFields, defaultValues
 * Phone:     defaultCountry ('pk'), preferredCountries
 * Upload:    maxFileSizeMB, acceptedFileTypes
 * Sending:   endpoint, headers, submitFormat 'auto' | 'json' | 'formdata', timeoutMs, onSubmit(payload, file),
 *            onSuccess, onError, buildPayload(payload), validatePhone(value, country), source
 *
 * With neither endpoint nor onSubmit the form runs in demo mode: it validates, then clearly says nothing was sent.
 */
const ContactSection = ({
  eyebrow = DEFAULT_CONTENT.eyebrow,
  title = DEFAULT_CONTENT.title,
  subtitle = DEFAULT_CONTENT.subtitle,
  description = DEFAULT_CONTENT.description,
  formTitle = DEFAULT_CONTENT.formTitle,
  formSubtitle = DEFAULT_CONTENT.formSubtitle,
  submitText = DEFAULT_CONTENT.submitText,
  successTitle = DEFAULT_CONTENT.successTitle,
  successMessage = DEFAULT_CONTENT.successMessage,
  consentText = DEFAULT_CONTENT.consentText,
  privacyHref,
  contactInfo = DEFAULT_CONTACT_INFO,
  socialLinks,
  responseTime,
  layout = "split",
  theme = "light",
  className = "",
  showInfo = true,
  services = DEFAULT_SERVICES,
  budgets = BUDGET_OPTIONS,
  timelines = TIMELINE_OPTIONS,
  contactMethods = CONTACT_METHODS,
  showService = true,
  showCompany,
  showWebsite,
  showBudget,
  showTimeline,
  showContactMethod,
  showAttachment,
  ...formProps
}) => {
  const titleId = useId();

  const compact = layout === "compact";
  const flags = {
    showService,
    showCompany: showCompany ?? !compact,
    showWebsite: showWebsite ?? !compact,
    showBudget: showBudget ?? !compact,
    showTimeline: showTimeline ?? !compact,
    showContactMethod: showContactMethod ?? !compact,
    showAttachment: showAttachment ?? !compact,
  };

  const rootClass = [
    "wc-contact-section",
    `wc-contact-section--${layout}`,
    `wc-contact-section--${theme}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={rootClass} aria-labelledby={titleId}>
      <div className="cs-inner">
        <ContactInfo
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          description={description}
          titleId={titleId}
          contactInfo={contactInfo}
          socialLinks={socialLinks}
          responseTime={responseTime}
          showDetails={showInfo}
        />
        <ContactForm
          services={services}
          budgets={budgets}
          timelines={timelines}
          contactMethods={contactMethods}
          flags={flags}
          formTitle={formTitle}
          formSubtitle={formSubtitle}
          submitText={submitText}
          successTitle={successTitle}
          successMessage={successMessage}
          consentText={consentText}
          privacyHref={privacyHref}
          demoMessage={DEFAULT_CONTENT.demoMessage}
          {...formProps}
        />
      </div>
    </section>
  );
};

export {
  DEFAULT_CONTACT_INFO,
  DEFAULT_SERVICES,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
  CONTACT_METHODS,
  ALLOWED_FILE_TYPES,
  ContactForm,
  ContactInfo,
};
export default ContactSection;
