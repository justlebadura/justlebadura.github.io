import { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { useVisitor } from '../context/VisitorContext';
import Footer from '../components/Footer';
import RollingText from '../components/RollingText';

function CheckIcon() {
  return (
    <svg width="11" height="9" viewBox="0 0 11 9" fill="none" aria-hidden="true">
      <path
        d="M1 4.5L4 7.5L10 1.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact() {
  const { profile, contact } = portfolioData;
  const { activeProfile } = useVisitor();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [services, setServices] = useState([]);
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error | mailto

  const toggleService = (service) => {
    setServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`New project inquiry from ${name || 'Portfolio'}`);
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      services.length ? `Project: ${services.join(', ')}` : null,
      budget ? `Budget: ${budget}` : null,
      '',
      details || '',
    ].filter((line) => line !== null);
    return `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    if (!contact.formEndpoint) {
      setStatus('mailto');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, services, budget, details }),
      });
      if (!response.ok) throw new Error('Request failed');
      setStatus('success');
      setName('');
      setEmail('');
      setServices([]);
      setBudget('');
      setDetails('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <main className="subpage">
        <section className="contact-layout">
          <div className="contact-left">
            <h1 className="contact-heading">{activeProfile.contactHeading || contact.heading}</h1>

            <div className="contact-direct-list">
              <div className="contact-direct-item">
                <span className="contact-direct-label">Phone</span>
                <a href={profile.phoneHref} className="contact-direct-value roll-trigger">
                  <RollingText>{profile.phone}</RollingText>
                </a>
              </div>

              <div className="contact-direct-item">
                <span className="contact-direct-label">Email</span>
                <a href={`mailto:${profile.email}`} className="contact-direct-value roll-trigger">
                  <RollingText>{profile.email}</RollingText>
                </a>
              </div>
            </div>
          </div>

          <div className="bento-card contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label className="form-label" htmlFor="full-name">
                  Full name
                </label>
                <input
                  id="full-name"
                  className="form-input"
                  type="text"
                  placeholder="ex. John Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  className="form-input"
                  type="email"
                  placeholder="hello@website.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-options-grid">
                <div className="form-field">
                  <span className="form-label">What&apos;s Your Project About?</span>
                  <div className="option-list">
                    {contact.services.map((service) => (
                      <label className="option-item" key={service}>
                        <input
                          type="checkbox"
                          checked={services.includes(service)}
                          onChange={() => toggleService(service)}
                        />
                        <span className="option-box">
                          {services.includes(service) && <CheckIcon />}
                        </span>
                        <span>{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-field">
                  <span className="form-label">Project Budget</span>
                  <div className="option-list">
                    {contact.budgets.map((option) => (
                      <label className="option-item" key={option}>
                        <input
                          type="radio"
                          name="budget"
                          value={option}
                          checked={budget === option}
                          onChange={() => setBudget(option)}
                        />
                        <span className="option-box is-radio" />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="details">
                  Share More Details
                </label>
                <textarea
                  id="details"
                  className="form-textarea"
                  placeholder="About your project..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending...' : 'Submit'}
                </button>

                <div className="availability-badge">
                  <span className="availability-dot" aria-hidden="true" />
                  <span>{activeProfile.availability || profile.availability}</span>
                </div>
              </div>

              {status === 'mailto' && (
                <div className="form-status" role="status">
                  <span>
                    Message ready. Connect a Formspree/Web3Forms endpoint in{' '}
                    <code>src/data/portfolio.js</code> to send directly, or open it in your email
                    app:
                  </span>
                  <a href={buildMailtoHref()} className="form-mailto-link">
                    Send via email app →
                  </a>
                </div>
              )}

              {status === 'success' && (
                <div className="form-status" role="status">
                  <span>Thanks! Your message has been sent. I&apos;ll get back to you soon.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="form-status" role="alert">
                  <span>Something went wrong sending the form. Try emailing directly:</span>
                  <a href={buildMailtoHref()} className="form-mailto-link">
                    Send via email app →
                  </a>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
