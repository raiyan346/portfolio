import { useState } from 'react';
import { FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin, FiMail, FiMapPin, FiTerminal, FiTwitter } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';
import './Contact.css';

const socials = [
  { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: FiTwitter, href: personalInfo.twitter, label: 'Twitter' },
  { icon: FiInstagram, href: personalInfo.instagram, label: 'Instagram' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [draftReady, setDraftReady] = useState(false);

  const handleChange = ({ target }) => {
    const { name, value } = target;
    setForm(previous => ({ ...previous, [name]: value }));
    setDraftReady(false);
  };

  const handleSubmit = event => {
    event.preventDefault();
    const subject = encodeURIComponent(form.subject || 'Portfolio Contact');
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
    setDraftReady(true);
  };

  return (
    <section id="contact" className="section-pad" aria-labelledby="contact-title">
      <div className="section-container">
        <div className="contact-console">
          <div className="contact-details">
            <div className="contact-intro">
              <span className="contact-kicker">Contact</span>
              <h2 id="contact-title">Get in <span>touch</span></h2>
              <p>Have a project in mind, an opportunity to share, or just want to say hi?</p>
            </div>

            <div className="contact-signal" aria-hidden="true">
              <span className="contact-signal-grid" />
              <span className="contact-signal-track" />
            </div>

            <address className="contact-routes">
              <a className="contact-route contact-route--link" href={`mailto:${personalInfo.email}`}>
                <FiMail className="contact-route-icon" aria-hidden="true" />
                <span>
                  <span className="contact-route-label">Email</span>
                  <span className="contact-route-value">{personalInfo.email}</span>
                </span>
                <FiArrowUpRight className="contact-route-arrow" aria-hidden="true" />
              </a>
              <div className="contact-route">
                <FiMapPin className="contact-route-icon" aria-hidden="true" />
                <span>
                  <span className="contact-route-label">Location</span>
                  <span className="contact-route-value">{personalInfo.location}</span>
                </span>
              </div>
            </address>

            <nav className="contact-socials" aria-label="Find Raiyan on social media">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>

          <form className="contact-compose" onSubmit={handleSubmit} aria-labelledby="contact-compose-title">
            <div className="contact-compose-header">
              <span className="contact-compose-icon"><FiTerminal aria-hidden="true" /></span>
              <h3 id="contact-compose-title">Compose a message</h3>
            </div>

            <div className="contact-fields">
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Name</label>
                  <input type="text" id="contact-name" name="name" autoComplete="name" placeholder="Your name"
                    value={form.name} onChange={handleChange} required className="form-input" />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email</label>
                  <input type="email" id="contact-email" name="email" autoComplete="email" placeholder="you@example.com"
                    value={form.email} onChange={handleChange} required className="form-input" />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input type="text" id="contact-subject" name="subject" placeholder="Project collaboration"
                  value={form.subject} onChange={handleChange} className="form-input" />
              </div>

              <div className="contact-field contact-field--message">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" placeholder="Tell me about your project…" rows={5}
                  value={form.message} onChange={handleChange} required className="form-input" />
              </div>
            </div>

            <div className="contact-compose-footer">
              <p className="contact-delivery" role="status">
                {draftReady ? 'Draft prepared. Send it from your email app.' : 'Opens a draft in your email app.'}
              </p>
              <button type="submit" className="contact-draft-button">
                Open email draft <FiArrowUpRight aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
