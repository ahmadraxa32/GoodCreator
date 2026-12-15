import { useRef, useState } from "react";
import PhoneInputModule from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./contact-us.scss";
const PhoneInput =
  typeof PhoneInputModule === "function"
    ? PhoneInputModule
    : PhoneInputModule?.default;
const DEFAULT_CONTACT_INFO = {
  email: 'info@wellcreator.com',
  offices: [
    {
      name: 'Head Office',
      country: 'Pakistan',
      address:
        'Office #1, G-Floor, Building #43, Street #9, Shama Road, Ichhra, Lahore, Punjab 54600',
      phones: [
        { label: 'Landline', value: '042-37583100', href: '+924237583100' },
        { label: 'Mobile', value: '0323-4022301', href: '+923234022301' },
      ],
    },
    {
      name: 'UK Office',
      country: 'United Kingdom',
      address: '93 Bennetts Castle Lane, Dagenham, England, RM8 3YB',
      phones: [
        { label: 'Phone', value: '+44 7354 473871', href: '+447354473871' },
      ],
    },
  ],
};

let nextId = 0;

function useStableId() {
  const idRef = useRef(null);

  if (!idRef.current) {
    nextId += 1;
    idRef.current = `wc-form-${nextId}`;
  }

  return idRef.current;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function ContactInfo({
  eyebrow,
  title,
  subtitle,
  description,
  titleId,
  contactInfo = {},
  socialLinks = [],
  responseTime = '',
  showDetails = true,
}) {
  const offices = contactInfo.offices || [];

  return (
    <div className="cs-info">
      <header className="cs-info__intro">
        {eyebrow && <p className="cs-eyebrow">{eyebrow}</p>}
        {title && <h2 className="cs-title" id={titleId}>{title}</h2>}
        {subtitle && <p className="cs-subtitle">{subtitle}</p>}
        {description && <p className="cs-description">{description}</p>}
      </header>

      {showDetails && (
        <>
          {(contactInfo.email || contactInfo.hours) && (
            <div className="cs-details">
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
            </div>
          )}

          {offices.length > 0 && (
            <h3 className="cs-offices-title">Our offices</h3>
          )}

          {offices.map((office) => (
            <section className="cs-box" key={office.name}>
              <h4 className="cs-office__name">{office.name}</h4>

              {office.country && (
                <p className="cs-office__country">{office.country}</p>
              )}

              {office.address && (
                <address className="cs-office__address">
                  {office.address}
                </address>
              )}

              {office.phones && office.phones.length > 0 && (
                <ul className="cs-office__phones">
                  {office.phones.map((phone) => (
                    <li key={phone.value}>
                      <small>{phone.label}</small>
                      <a href={`tel:${phone.href || phone.value}`}>
                        {phone.value}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {(responseTime || socialLinks.length > 0) && (
            <div className="cs-meta">
              {responseTime && (
                <p className="cs-response">{responseTime}</p>
              )}

              {socialLinks.length > 0 && (
                <ul className="cs-social" aria-label="Social media">
                  {socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                      >
                        {social.icon || social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function PageForm({
  fields = [],
  initialValues = {},
  formTitle = 'Send us a message',
  formSubtitle = 'Fields marked * are required.',
  submitText = 'Send message',
  successTitle = 'Message sent',
  successMessage = 'Thanks for reaching out. We will get back to you soon.',
  onSubmit,
  consentText =
    'I agree to the processing of my details so the team can respond to my enquiry.',
  privacyHref,
}) {
  const uid = useStableId();

  const [values, setValues] = useState(() => {
    const startingValues = {};

    fields.forEach((field) => {
      startingValues[field.name] =
        initialValues[field.name] !== undefined
          ? initialValues[field.name]
          : field.defaultValue !== undefined
            ? field.defaultValue
            : field.type === 'checkbox'
              ? false
              : '';
    });

    return startingValues;
  });

  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);

  const setValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const validateField = (field, value) => {
    if (
      field.required &&
      (value === '' ||
        value === null ||
        value === undefined ||
        value === false)
    ) {
      return `${field.label} is required.`;
    }

    if (!value) return '';

    if (field.type === 'phone' || field.type === 'tel') {
      const digits = String(value).replace(/\D/g, '');

      if (digits.length < 8 || digits.length > 15) {
        return 'Enter a valid phone number.';
      }
    }

    if (field.type === 'email' && !emailPattern.test(String(value).trim())) {
      return 'Enter a valid email address.';
    }

    if (field.type === 'url') {
      try {
        const url = /^https?:\/\//i.test(value) ? value : `https://${value}`;
        new URL(url);
      } catch (error) {
        return 'Enter a valid website address.';
      }
    }

    if (field.minLength && String(value).trim().length < field.minLength) {
      return `Enter at least ${field.minLength} characters.`;
    }

    if (field.maxLength && String(value).length > field.maxLength) {
      return `Use no more than ${field.maxLength} characters.`;
    }

    if (field.pattern) {
      try {
        if (!new RegExp(field.pattern).test(String(value))) {
          return (
            field.patternMessage ||
            `Enter a valid ${field.label.toLowerCase()}.`
          );
        }
      } catch (error) {
        return 'This field has an invalid validation pattern.';
      }
    }

    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    fields.forEach((field) => {
      const error = validateField(field, values[field.name]);
      if (error) nextErrors[field.name] = error;
    });

    if (fields.some((field) => field.required) && !consent) {
      nextErrors.consent = 'Please accept to continue.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    if (typeof onSubmit !== 'function') {
      setServerError('Add an onSubmit handler to connect this form.');
      return;
    }

    setBusy(true);
    setServerError('');

    try {
      const submittedValues = { ...values };

      fields.forEach((field) => {
        if (
          (field.type === 'phone' || field.type === 'tel') &&
          submittedValues[field.name]
        ) {
          submittedValues[field.name] =
            `+${String(submittedValues[field.name]).replace(/\D/g, '')}`;
        }
      });

      await onSubmit({ ...submittedValues, consent });
      setStatus('success');
    } catch (error) {
      setServerError(
        error && error.message
          ? error.message
          : 'We could not send your message. Please try again.',
      );
    } finally {
      setBusy(false);
    }
  };

  if (status === 'success') {
    return (
      <div className="cs-form-wrap">
        <div className="cs-done" role="status">
          <span className="cs-done__icon" aria-hidden="true">✓</span>
          <h3 className="cs-done__title">{successTitle}</h3>
          <p className="cs-done__text">{successMessage}</p>
          <button
            type="button"
            className="cs-btn cs-btn--ghost"
            onClick={() => setStatus('idle')}
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cs-form-wrap">
      <form
        className="cs-form"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={busy}
      >
        <header className="cs-form__head">
          <h3 className="cs-form__title">{formTitle}</h3>
          {formSubtitle && (
            <p className="cs-form__subtitle">{formSubtitle}</p>
          )}
        </header>

        <div className="cs-grid">
          {fields.map((field) => {
            const id = `${uid}-${field.name}`;
            const error = errors[field.name];
            const value =
              values[field.name] === undefined ||
              values[field.name] === null
                ? ''
                : values[field.name];

            const className = [
              'cs-field',
              error ? 'has-error' : '',
              field.fullWidth ? 'cs-span-2' : '',
            ]
              .filter(Boolean)
              .join(' ');

            const describedBy = error
              ? `${id}-err`
              : field.hint
                ? `${id}-hint`
                : undefined;

            const normalizedOptions = (field.options || []).map((option) =>
              typeof option === 'string'
                ? { value: option, label: option }
                : option,
            );

            return (
              <div className={className} key={field.name}>
                {field.type === 'checkbox' ? (
                  <label className="cs-label" htmlFor={id}>
                    <input
                      id={id}
                      name={field.name}
                      type="checkbox"
                      checked={Boolean(value)}
                      required={field.required}
                      disabled={busy || field.disabled}
                      aria-invalid={Boolean(error)}
                      aria-describedby={describedBy}
                      onBlur={() =>
                        setErrors((current) => ({
                          ...current,
                          [field.name]: validateField(field, values[field.name]),
                        }))
                      }
                      onChange={(event) =>
                        setValue(field.name, event.target.checked)
                      }
                    />
                    {field.label}
                    {field.required && (
                      <span className="cs-req" aria-hidden="true"> *</span>
                    )}
                  </label>
                ) : field.type === 'radio' ? (
                  <fieldset className="cs-choice">
                    <legend className="cs-label">
                      {field.label}
                      {field.required && (
                        <span className="cs-req" aria-hidden="true"> *</span>
                      )}
                    </legend>

                    <div className="cs-chips" role="radiogroup">
                      {normalizedOptions.map((option) => (
                        <label className="cs-chip" key={option.value}>
                          <input
                            type="radio"
                            name={field.name}
                            value={option.value}
                            checked={value === option.value}
                            disabled={busy || field.disabled}
                            onChange={() =>
                              setValue(field.name, option.value)
                            }
                          />
                          <span>{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ) : (
                  <>
                    <label className="cs-label" htmlFor={id}>
                      {field.label}
                      {field.required ? (
                        <span className="cs-req" aria-hidden="true"> *</span>
                      ) : (
                        <span className="cs-opt"> (optional)</span>
                      )}
                    </label>

                    {field.type === 'phone' || field.type === 'tel' ? (
                      <div className="cs-input cs-input--phone">
                        <PhoneInput
                          country={field.country || 'pk'}
                          value={String(value).replace(/\D/g, '')}
                          onChange={(phone) => setValue(field.name, phone)}
                          onBlur={() =>
                            setErrors((current) => ({
                              ...current,
                              [field.name]: validateField(field, values[field.name]),
                            }))
                          }
                          enableSearch
                          autoFormat
                          preferredCountries={
                            field.preferredCountries || [
                              'pk',
                              'ae',
                              'sa',
                              'gb',
                              'us',
                            ]
                          }
                          placeholder={
                            field.placeholder || 'Enter phone number'
                          }
                          disabled={busy || field.disabled}
                          containerClass="cs-phone"
                          inputClass="cs-phone__input"
                          buttonClass="cs-phone__button"
                          dropdownClass="cs-phone__dropdown"
                          inputProps={{
                            id,
                            name: field.name,
                            required: field.required,
                            autoComplete: field.autoComplete || 'tel',
                            'aria-invalid': Boolean(error),
                            'aria-describedby': describedBy,
                          }}
                        />
                      </div>
                    ) : field.type === 'textarea' ? (
                      <div className="cs-input cs-input--area">
                        <textarea
                          id={id}
                          name={field.name}
                          value={value}
                          required={field.required}
                          disabled={busy || field.disabled}
                          rows={field.rows || 4}
                          placeholder={field.placeholder || ''}
                          maxLength={field.maxLength}
                          aria-invalid={Boolean(error)}
                          aria-describedby={describedBy}
                          onBlur={() =>
                            setErrors((current) => ({
                              ...current,
                              [field.name]: validateField(
                                field,
                                values[field.name],
                              ),
                            }))
                          }
                          onChange={(event) =>
                            setValue(field.name, event.target.value)
                          }
                        />
                      </div>
                    ) : field.type === 'select' ? (
                      <div className="cs-input cs-input--select">
                        <select
                          id={id}
                          name={field.name}
                          value={value}
                          required={field.required}
                          disabled={busy || field.disabled}
                          aria-invalid={Boolean(error)}
                          aria-describedby={describedBy}
                          onBlur={() =>
                            setErrors((current) => ({
                              ...current,
                              [field.name]: validateField(
                                field,
                                values[field.name],
                              ),
                            }))
                          }
                          onChange={(event) =>
                            setValue(field.name, event.target.value)
                          }
                        >
                          <option value="">
                            {field.placeholder || 'Select an option'}
                          </option>
                          {normalizedOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div className="cs-input">
                        <input
                          id={id}
                          name={field.name}
                          type={field.type || 'text'}
                          value={field.type === 'file' ? undefined : value}
                          required={field.required}
                          disabled={busy || field.disabled}
                          placeholder={field.placeholder || ''}
                          autoComplete={field.autoComplete}
                          maxLength={field.maxLength}
                          min={field.min}
                          max={field.max}
                          accept={field.accept}
                          aria-invalid={Boolean(error)}
                          aria-describedby={describedBy}
                          onBlur={() =>
                            setErrors((current) => ({
                              ...current,
                              [field.name]: validateField(
                                field,
                                values[field.name],
                              ),
                            }))
                          }
                          onChange={(event) => {
                            const newValue =
                              field.type === 'file'
                                ? event.target.files &&
                                  event.target.files[0]
                                  ? event.target.files[0]
                                  : null
                                : event.target.value;

                            setValue(field.name, newValue);
                          }}
                        />
                      </div>
                    )}
                  </>
                )}

                {field.hint && !error && (
                  <p className="cs-hint" id={`${id}-hint`}>
                    {field.hint}
                  </p>
                )}

                {error && (
                  <p className="cs-error" id={`${id}-err`}>
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className={`cs-consent ${errors.consent ? 'has-error' : ''}`}>
          <label>
            <input
              type="checkbox"
              checked={consent}
              disabled={busy}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={
                errors.consent ? `${uid}-consent-error` : undefined
              }
              onChange={(event) => {
                setConsent(event.target.checked);
                setErrors((current) => ({ ...current, consent: '' }));
              }}
            />
            <span>
              {consentText}
              {privacyHref && (
                <>
                  {' '}
                  <a
                    href={privacyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read the privacy policy
                  </a>
                  .
                </>
              )}
            </span>
          </label>

          {errors.consent && (
            <p className="cs-error" id={`${uid}-consent-error`}>
              {errors.consent}
            </p>
          )}
        </div>

        {serverError && (
          <p className="cs-summary cs-summary--server" role="alert">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          className={`cs-btn cs-btn--primary ${busy ? 'is-loading' : ''}`}
          disabled={busy}
          aria-busy={busy}
        >
          {busy ? 'Sending…' : submitText}
        </button>
      </form>
    </div>
  );
}

export default function ReusableContactSection({
  fields,
  initialValues,
  onSubmit,
  layout = 'split',
  theme = 'light',
  className = '',
  showInfo = true,
  eyebrow,
  title,
  subtitle,
  description,
  contactInfo = DEFAULT_CONTACT_INFO,
  socialLinks = [],
  responseTime = '',
  ...formProps
}) {
  const titleId = useStableId();

  return (
    <section
      className={`wc-contact-section wc-contact-section--${layout} wc-contact-section--${theme} ${className}`.trim()}
      aria-labelledby={titleId}
    >
<div className="cs-inner">
  {showInfo && (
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
  )}

  <PageForm
    fields={fields}
    initialValues={initialValues}
    onSubmit={onSubmit}
    {...formProps}
  />
</div>
    </section>
  );
}