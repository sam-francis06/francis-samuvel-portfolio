import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { primaryEmail } from '../data/socials';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactValidationErrors,
} from '../utils/contactValidation';
import { MOTION_EASE } from '../animations/motionConfig';

const contactDetails = [
  {
    label: 'Email',
    value: primaryEmail,
    href: `mailto:${primaryEmail}`,
    Icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/francis-samuvel',
    href: 'https://www.linkedin.com/in/francis-samuvel/',
    Icon: Linkedin,
  },
  {
    label: 'Location',
    value: 'Puducherry, India',
    Icon: MapPin,
  },
];

export default function Contact() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const name = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');

    if (!firstName.trim() || !lastName.trim()) {
      setErrors({ name: 'Please enter your first and last name.' });
      return;
    }

    const result = validateContactForm({
      name,
      email,
      subject,
      message,
      honeypot,
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmittedPayload(result.sanitized);
    setFirstName('');
    setLastName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(primaryEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const clearNameError = () => {
    if (errors.name) setErrors((previous) => ({ ...previous, name: undefined }));
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="contact-reference-section relative">
      <div className="contact-reference-container mx-auto px-5 sm:px-8 lg:px-10">
        <div className="contact-reference-layout">
          <div className="contact-reference-intro">
            <span className="contact-reference-chip">
              <Mail aria-hidden="true" />
              <span>Contact</span>
            </span>

            <h2 id="contact-heading" className="contact-reference-title">
              How can I help you today?
            </h2>
            <p className="contact-reference-description">
              Open to cybersecurity internships, security tooling collaborations, and web projects.
              Send me a note and tell me what you&apos;re building.
            </p>

            <div className="contact-reference-details" role="list" aria-label="Contact details">
              {contactDetails.map(({ label, value, href, Icon }) => (
                <div className="contact-reference-detail" role="listitem" key={label}>
                  <span className="contact-reference-detail-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <div className="contact-reference-detail-copy">
                    <span className="contact-reference-detail-label">{label}</span>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('https') ? '_blank' : undefined}
                        rel={href.startsWith('https') ? 'noopener noreferrer' : undefined}
                        className="contact-reference-detail-value"
                      >
                        <span>{value}</span>
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="contact-reference-detail-value">{value}</span>
                    )}
                  </div>
                  {label === 'Email' && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copiedEmail ? 'Email address copied' : 'Copy email address'}
                      className="contact-reference-copy"
                    >
                      {copiedEmail ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="contact-reference-panel">
            {submittedPayload ? (
              <motion.div
                key="contact-success"
                data-testid="contact-success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: MOTION_EASE }}
                className="contact-reference-success"
                role="status"
              >
                <div className="contact-reference-success-mark">
                  <Check aria-hidden="true" />
                </div>
                <h3>Message ready for Francis Samuvel.</h3>
                <p>
                  Thank you, <strong>{submittedPayload.name}</strong>. Your inquiry about{' '}
                  <strong>&ldquo;{submittedPayload.subject}&rdquo;</strong> is validated and ready to
                  send.
                </p>
                <div className="contact-reference-success-actions">
                  <a href={buildMailtoHref(primaryEmail, submittedPayload)} className="contact-reference-submit">
                    <span>Open in email client</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedPayload(null)}
                    className="contact-reference-secondary"
                  >
                    Write another
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="contact-reference-form">
                {errors.form && (
                  <div role="alert" className="contact-reference-error">
                    {errors.form}
                  </div>
                )}

                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                  />
                </div>

                <div className="contact-reference-identity-grid">
                  <div className="contact-reference-field">
                    <label htmlFor="contact-first-name">First name*</label>
                    <input
                      id="contact-first-name"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      required
                      aria-invalid={Boolean(errors.name && !firstName.trim())}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      value={firstName}
                      onChange={(event) => {
                        setFirstName(event.target.value);
                        clearNameError();
                      }}
                      placeholder="Your first name"
                      className="contact-reference-control"
                    />
                  </div>
                  <div className="contact-reference-field">
                    <label htmlFor="contact-last-name">Last name*</label>
                    <input
                      id="contact-last-name"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      required
                      aria-invalid={Boolean(errors.name && !lastName.trim())}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      value={lastName}
                      onChange={(event) => {
                        setLastName(event.target.value);
                        clearNameError();
                      }}
                      placeholder="Your last name"
                      className="contact-reference-control"
                    />
                  </div>
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="contact-reference-field-error contact-reference-name-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="contact-reference-field">
                  <label htmlFor="contact-email">Work email*</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) setErrors((previous) => ({ ...previous, email: undefined }));
                    }}
                    placeholder="you@domain.com"
                    className="contact-reference-control"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="contact-reference-field-error">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="contact-reference-field">
                  <label htmlFor="contact-subject">Subject*</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    value={subject}
                    onChange={(event) => {
                      setSubject(event.target.value);
                      if (errors.subject) setErrors((previous) => ({ ...previous, subject: undefined }));
                    }}
                    placeholder="Internship, security research, or project"
                    className="contact-reference-control"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" role="alert" className="contact-reference-field-error">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="contact-reference-field">
                  <label htmlFor="contact-message">Message*</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      if (errors.message) setErrors((previous) => ({ ...previous, message: undefined }));
                    }}
                    placeholder="Tell me about your project, question, or timeline."
                    className="contact-reference-control contact-reference-message"
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="contact-reference-field-error">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="contact-reference-submit-row">
                  <button type="submit" className="contact-reference-submit">
                    <span>Send message</span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
