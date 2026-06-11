import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';
import { FaInstagram, FaFacebookF, FaXTwitter, FaPinterestP } from 'react-icons/fa6';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import './Contact.css';

const contactInfo = [
  { icon: FiPhone, label: 'Phone', value: '+1 (555) 123-4567' },
  { icon: FiMail, label: 'Email', value: 'hello@glamourstudio.com' },
  { icon: FiMapPin, label: 'Address', value: '123 Beauty Lane, New York, NY 10001' },
  { icon: FiClock, label: 'Hours', value: 'Mon-Sat: 9AM - 7PM' },
];

const socialLinks = [
  { icon: FaInstagram, label: 'Instagram', href: '#' },
  { icon: FaFacebookF, label: 'Facebook', href: '#' },
  { icon: FaXTwitter, label: 'Twitter', href: '#' },
  { icon: FaPinterestP, label: 'Pinterest', href: '#' },
];

const serviceOptions = [
  'Bridal Makeup',
  'Evening Glam',
  'Natural Beauty',
  'Hair Styling',
  'Facial Treatment',
  'Other',
];

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [focused, setFocused] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFocus = (field) => {
    setFocused((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setFocused((prev) => ({ ...prev, [field]: false }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setForm({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const isActive = (field) => focused[field] || form[field];

  const inputUnderline = (field) => ({
    scaleX: focused[field] ? 1 : 0,
  });

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <SectionHeading
          subtitle="Get in Touch"
          title="Book Your Session"
          description="Ready to look and feel your absolute best? Reach out to schedule a consultation or ask any questions."
        />

        <div className="contact__wrapper">
          {/* ===== FORM COLUMN ===== */}
          <ScrollReveal direction="left" delay={0.2}>
            <form className="contact__form" onSubmit={handleSubmit}>
              {/* Name */}
              <div className={`form-group ${isActive('name') ? 'active' : ''}`}>
                <input
                  type="text"
                  name="name"
                  id="contact-name"
                  className="form-group__input"
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => handleFocus('name')}
                  onBlur={() => handleBlur('name')}
                  required
                />
                <label htmlFor="contact-name" className="form-group__label">Name</label>
                <motion.span
                  className="form-group__underline"
                  animate={inputUnderline('name')}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              {/* Email */}
              <div className={`form-group ${isActive('email') ? 'active' : ''}`}>
                <input
                  type="email"
                  name="email"
                  id="contact-email"
                  className="form-group__input"
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => handleFocus('email')}
                  onBlur={() => handleBlur('email')}
                  required
                />
                <label htmlFor="contact-email" className="form-group__label">Email</label>
                <motion.span
                  className="form-group__underline"
                  animate={inputUnderline('email')}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              {/* Phone */}
              <div className={`form-group ${isActive('phone') ? 'active' : ''}`}>
                <input
                  type="tel"
                  name="phone"
                  id="contact-phone"
                  className="form-group__input"
                  value={form.phone}
                  onChange={handleChange}
                  onFocus={() => handleFocus('phone')}
                  onBlur={() => handleBlur('phone')}
                />
                <label htmlFor="contact-phone" className="form-group__label">Phone</label>
                <motion.span
                  className="form-group__underline"
                  animate={inputUnderline('phone')}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              {/* Service Select */}
              <div className={`form-group ${isActive('service') ? 'active' : ''}`}>
                <select
                  name="service"
                  id="contact-service"
                  className="form-group__input form-group__select"
                  value={form.service}
                  onChange={handleChange}
                  onFocus={() => handleFocus('service')}
                  onBlur={() => handleBlur('service')}
                  required
                >
                  <option value="" disabled hidden />
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <label htmlFor="contact-service" className="form-group__label">Service</label>
                <motion.span
                  className="form-group__underline"
                  animate={inputUnderline('service')}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              {/* Message */}
              <div className={`form-group form-group--textarea ${isActive('message') ? 'active' : ''}`}>
                <textarea
                  name="message"
                  id="contact-message"
                  className="form-group__input form-group__textarea"
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={() => handleBlur('message')}
                  rows={5}
                  required
                />
                <label htmlFor="contact-message" className="form-group__label">Message</label>
                <motion.span
                  className="form-group__underline"
                  animate={inputUnderline('message')}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              <button type="submit" className="btn btn-primary contact__submit">
                Send Message
              </button>
            </form>
          </ScrollReveal>

          {/* ===== INFO COLUMN ===== */}
          <div className="contact__info-col">
            <div className="contact__info-cards">
              {contactInfo.map(({ icon: Icon, label, value }, i) => (
                <ScrollReveal key={label} direction="right" delay={0.15 + i * 0.1}>
                  <div className="contact__info-card">
                    <div className="contact__info-icon">
                      <Icon />
                    </div>
                    <div className="contact__info-text">
                      <span className="contact__info-label">{label}</span>
                      <span className="contact__info-value">{value}</span>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.5}>
              <div className="contact__socials">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="contact__social-link"
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
