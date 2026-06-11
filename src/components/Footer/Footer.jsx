import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaInstagram, FaFacebookF, FaXTwitter, FaPinterestP } from 'react-icons/fa6';
import { HiArrowUp } from 'react-icons/hi';
import ScrollReveal from '../ui/ScrollReveal';
import './Footer.css';

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
  };

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    'Bridal Makeup',
    'Evening Glam',
    'Hair Styling',
    'Facial Treatment',
    'Body Contouring',
  ];

  const socialIcons = [
    { Icon: FaInstagram, label: 'Instagram' },
    { Icon: FaFacebookF, label: 'Facebook' },
    { Icon: FaXTwitter, label: 'Twitter' },
    { Icon: FaPinterestP, label: 'Pinterest' },
  ];

  return (
    <footer className="footer">
      {/* Gradient top border */}
      <div className="footer__gradient-border" />

      {/* Footer content */}
      <div className="footer__content">
        <div className="footer__grid">
          {/* Brand Column */}
          <ScrollReveal delay={0} direction="up">
            <div className="footer__brand">
              <div className="footer__brand-logo">GLAMOUR</div>
              <p className="footer__brand-description">
                Where artistry meets elegance. We transform your natural beauty
                into a stunning masterpiece for every occasion.
              </p>
              <div className="footer__social-row">
                {socialIcons.map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    className="footer__social-icon"
                    aria-label={label}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Quick Links */}
          <ScrollReveal delay={0.1} direction="up">
            <div className="footer__column">
              <h4 className="footer__column-title">Quick Links</h4>
              <nav className="footer__links">
                {quickLinks.map(({ label, href }) => (
                  <a key={label} href={href} className="footer__link">
                    {label}
                  </a>
                ))}
              </nav>
            </div>
          </ScrollReveal>

          {/* Services */}
          <ScrollReveal delay={0.2} direction="up">
            <div className="footer__column">
              <h4 className="footer__column-title">Our Services</h4>
              <nav className="footer__links">
                {services.map((service) => (
                  <a key={service} href="#services" className="footer__link">
                    {service}
                  </a>
                ))}
              </nav>
            </div>
          </ScrollReveal>

          {/* Newsletter */}
          <ScrollReveal delay={0.3} direction="up">
            <div className="footer__column">
              <h4 className="footer__column-title">Stay Beautiful</h4>
              <p className="footer__newsletter-description">
                Subscribe for beauty tips and exclusive offers
              </p>
              <form
                className="footer__newsletter-form"
                onSubmit={handleNewsletterSubmit}
              >
                <input
                  type="email"
                  className="footer__newsletter-input"
                  placeholder="Your email address"
                  required
                />
                <button type="submit" className="footer__newsletter-btn">
                  Subscribe
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <p className="footer__copyright">
          © 2024 GLAMOUR Beauty Studio. All rights reserved.
        </p>
        <div className="footer__bottom-links">
          <a href="#" className="footer__bottom-link">
            Privacy Policy
          </a>
          <a href="#" className="footer__bottom-link">
            Terms of Service
          </a>
        </div>
      </div>

      {/* Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            className="footer__back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
          >
            <HiArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
