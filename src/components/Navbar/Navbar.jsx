import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const SCROLL_THRESHOLD = 50;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  /* ---------- scroll listener: glass bg + active section ---------- */
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > SCROLL_THRESHOLD);

    // Determine which section is currently in view
    const sections = NAV_LINKS.map((l) => l.href.slice(1));
    let current = sections[0];

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        // Section is "active" when its top is above the midpoint of the viewport
        if (rect.top <= window.innerHeight / 3) {
          current = id;
        }
      }
    }

    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial run
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  /* ---------- lock body scroll when drawer is open ---------- */
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  /* ---------- smooth scroll handler ---------- */
  const scrollTo = (href) => {
    setDrawerOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  /* ---------- motion variants ---------- */
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const drawerVariants = {
    hidden: { x: '100%' },
    visible: {
      x: 0,
      transition: { type: 'spring', damping: 28, stiffness: 300 },
    },
    exit: {
      x: '100%',
      transition: { type: 'spring', damping: 32, stiffness: 350 },
    },
  };

  const linkStagger = {
    visible: {
      transition: { staggerChildren: 0.06, delayChildren: 0.12 },
    },
  };

  const linkItem = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', damping: 22, stiffness: 260 },
    },
  };

  return (
    <>
      {/* ---------- Navbar Bar ---------- */}
      <motion.nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--transparent'}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 24, stiffness: 220, delay: 0.1 }}
      >
        <div className="navbar__inner">
          {/* Logo */}
          <a
            className="navbar__logo"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#home');
            }}
          >
            GLAMOUR
          </a>

          {/* Desktop Links */}
          <ul className="navbar__links">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  className={`navbar__link ${
                    activeSection === href.slice(1) ? 'navbar__link--active' : ''
                  }`}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(href);
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger ${
              drawerOpen ? 'navbar__hamburger--open' : ''
            }`}
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
          >
            <span className="navbar__hamburger-line" />
            <span className="navbar__hamburger-line" />
            <span className="navbar__hamburger-line" />
          </button>
        </div>
      </motion.nav>

      {/* ---------- Mobile Drawer + Overlay ---------- */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="navbar__overlay"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.3 }}
              onClick={() => setDrawerOpen(false)}
            />

            {/* Drawer */}
            <motion.aside
              className="navbar__drawer"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.ul
                className="navbar__drawer-links"
                variants={linkStagger}
                initial="hidden"
                animate="visible"
              >
                {NAV_LINKS.map(({ label, href }) => (
                  <motion.li key={href} variants={linkItem}>
                    <a
                      className={`navbar__drawer-link ${
                        activeSection === href.slice(1)
                          ? 'navbar__drawer-link--active'
                          : ''
                      }`}
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(href);
                      }}
                    >
                      {label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              <div className="navbar__drawer-divider" />

              <motion.a
                className="navbar__drawer-cta"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
              >
                Book Appointment
              </motion.a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
