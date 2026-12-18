import { useState } from 'react';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Copy,
  Send,
  Info,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import ScrollReveal from '../components/ScrollReveal';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact({ onCopy, onPlaceholderLink }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotice(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // If a real email service/backend endpoint is configured, submit via POST honestly.
    if (PERSONAL_INFO.contactFormEndpoint) {
      setSubmitting(true);
      try {
        const response = await fetch(PERSONAL_INFO.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        setNotice({
          type: 'success',
          text: 'Your message was sent successfully. Thank you for reaching out!',
        });
        setForm(INITIAL_FORM);
      } catch {
        setNotice({
          type: 'error',
          text: `Could not send through the configured endpoint. Please email me directly at ${PERSONAL_INFO.email}.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // No backend endpoint configured yet: open the visitor's real email client pre-filled
    // instead of displaying a fake "Message sent!" confirmation.
    const mailSubject = encodeURIComponent(form.subject.trim());
    const mailBody = encodeURIComponent(
      `Hi Lokeswari,\n\n${form.message.trim()}\n\nBest regards,\n${form.fullName.trim()}\n${form.email.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailSubject}&body=${mailBody}`;

    setNotice({
      type: 'info',
      text: `Your default email app was opened with a pre-filled draft to ${PERSONAL_INFO.email}. Click send there to deliver your message (no backend form service is configured yet).`,
    });
  };

  const copyFormattedMessage = () => {
    const text = `To: ${PERSONAL_INFO.email}\nSubject: ${form.subject || '(No subject)'}\nFrom: ${form.fullName || '(Name)'} <${form.email || ''}>\n\n${form.message}`;
    onCopy(text, 'Draft message copied to clipboard.');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Contact Me"
            title="Let's connect for software engineering opportunities"
            subtitle="Open to fresher Software Engineer and Python Developer roles, internships, and technical conversations."
          />
        </ScrollReveal>

        <div className="contact__grid">
          <ScrollReveal>
            <div className="glass-card contact__info">
              <div>
                <h3 className="contact__info-title">Direct Contact Details</h3>
                <p className="contact__info-desc">
                  Feel free to reach out via email, phone, or GitHub. I respond promptly to recruiters and hiring teams.
                </p>
              </div>

              <div className="contact__items">
                <div className="contact-item">
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="contact-item__main">
                    <span className="contact-item__icon">
                      <Mail size={18} aria-hidden="true" />
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <span className="contact-item__label">Email</span>
                      <span className="contact-item__value">{PERSONAL_INFO.email}</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    className="icon-btn icon-btn--sm"
                    onClick={() => onCopy(PERSONAL_INFO.email, 'Email address copied to clipboard.')}
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    <Copy size={15} aria-hidden="true" />
                  </button>
                </div>

                <div className="contact-item">
                  <a href={`tel:${PERSONAL_INFO.phoneHref}`} className="contact-item__main">
                    <span className="contact-item__icon">
                      <Phone size={18} aria-hidden="true" />
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <span className="contact-item__label">Phone</span>
                      <span className="contact-item__value">{PERSONAL_INFO.phone}</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    className="icon-btn icon-btn--sm"
                    onClick={() => onCopy(PERSONAL_INFO.phone, 'Phone number copied to clipboard.')}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                  >
                    <Copy size={15} aria-hidden="true" />
                  </button>
                </div>

                <div className="contact-item">
                  <a
                    href={PERSONAL_INFO.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-item__main"
                  >
                    <span className="contact-item__icon">
                      <Github size={18} aria-hidden="true" />
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <span className="contact-item__label">GitHub</span>
                      <span className="contact-item__value">github.com/lokeswarigorle</span>
                    </span>
                  </a>
                  <a
                    href={PERSONAL_INFO.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn icon-btn--sm"
                    aria-label="Open GitHub profile"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>

                <div className="contact-item">
                  {PERSONAL_INFO.social.linkedin ? (
                    <>
                      <a
                        href={PERSONAL_INFO.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-item__main"
                      >
                        <span className="contact-item__icon">
                          <Linkedin size={18} aria-hidden="true" />
                        </span>
                        <span style={{ minWidth: 0 }}>
                          <span className="contact-item__label">LinkedIn</span>
                          <span className="contact-item__value">View Profile</span>
                        </span>
                      </a>
                      <a
                        href={PERSONAL_INFO.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-btn icon-btn--sm"
                        aria-label="Open LinkedIn profile"
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => onPlaceholderLink('LinkedIn')}
                        className="contact-item__main"
                        style={{ background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', flex: 1 }}
                      >
                        <span className="contact-item__icon">
                          <Linkedin size={18} aria-hidden="true" />
                        </span>
                        <span style={{ minWidth: 0 }}>
                          <span className="contact-item__label">LinkedIn</span>
                          <span className="contact-item__value" style={{ color: 'var(--text-muted)' }}>
                            Editable placeholder (Add URL)
                          </span>
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={90}>
            <form className="glass-card contact-form" onSubmit={handleSubmit} noValidate>
              <div>
                <h3 className="contact__info-title">Send a Message</h3>
                <p className="contact__info-desc">
                  Compose your inquiry below to prepare an email draft directly to {PERSONAL_INFO.email}.
                </p>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="fullName" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
                    placeholder="Your name"
                    value={form.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                  placeholder="Opportunity / Technical Discussion"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className={`form-input form-textarea ${errors.message ? 'form-input--error' : ''}`}
                  placeholder="Write your message here…"
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              {notice && (
                <div className={`form-notice form-notice--${notice.type}`} role="status">
                  {notice.type === 'success' ? (
                    <CheckCircle2 size={18} style={{ color: 'var(--status-success)', flexShrink: 0 }} aria-hidden="true" />
                  ) : notice.type === 'error' ? (
                    <AlertCircle size={18} style={{ color: 'var(--status-error)', flexShrink: 0 }} aria-hidden="true" />
                  ) : (
                    <Info size={18} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} aria-hidden="true" />
                  )}
                  <span>{notice.text}</span>
                </div>
              )}

              <div className="form-actions">
                <button type="submit" className="btn btn--primary" disabled={submitting}>
                  <Send size={16} aria-hidden="true" />
                  {submitting
                    ? 'Sending…'
                    : PERSONAL_INFO.contactFormEndpoint
                      ? 'Send Message'
                      : 'Send via Email Client'}
                </button>

                {!PERSONAL_INFO.contactFormEndpoint && (form.subject || form.message) && (
                  <button type="button" className="btn btn--ghost btn--sm" onClick={copyFormattedMessage}>
                    <Copy size={14} aria-hidden="true" />
                    Copy Draft
                  </button>
                )}
              </div>

              {!PERSONAL_INFO.contactFormEndpoint && (
                <p className="form-footnote">
                  Note: Direct server-side form submission is intentionally disabled until an email service endpoint is configured in <code>src/data/portfolioData.js</code>. Submitting opens your email client with a ready-to-send draft.
                </p>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
