import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { HiChevronDown } from 'react-icons/hi';
import heroMain from '../../assets/images/hero_main.png';
import heroSide1 from '../../assets/images/hero_side1.png';
import heroSide2 from '../../assets/images/hero_side2.png';
import './Hero.css';

/* ── animation variants ── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const wordVariants = {
  hidden: { y: '110%', opacity: 0, rotateX: 40 },
  visible: {
    y: '0%',
    opacity: 1,
    rotateX: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: d },
  }),
};

const imageReveal = {
  hidden: { opacity: 0, scale: 0.92, y: 40 },
  visible: (d = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: d },
  }),
};

/* ── heading text split ── */
const headingLines = [
  ['Unleash', 'Your'],
  ['Inner', '*Beauty*'],   // * marks the accent word
];

function Hero() {
  const sectionRef = useRef(null);

  /* ── mouse tracking for cursor glow ── */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 30, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 30, mass: 0.5 });

  useEffect(() => {
    const handleMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [mouseX, mouseY]);

  /* ── scroll-based parallax ── */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const yMain   = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const ySide1  = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const ySide2  = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const yContent = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);

  return (
    <section className="hero" id="home" ref={sectionRef}>
      {/* ── background layers ── */}
      <div className="hero__bg-noise" />
      <motion.div
        className="hero__cursor-glow"
        style={{ left: smoothX, top: smoothY }}
      />

      {/* ── gradient orbs ── */}
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      {/* ── main grid ── */}
      <div className="hero__inner">
        {/* ---- Content ---- */}
        <motion.div
          className="hero__content"
          style={{ y: yContent }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* badge */}
          <motion.div className="hero__badge" variants={fadeUp} custom={0}>
            <span className="hero__badge-dot" />
            <span className="hero__badge-text">Premium Beauty Studio</span>
          </motion.div>

          {/* heading */}
          <h1 className="hero__heading">
            {headingLines.map((line, li) => (
              <span className="hero__heading-line" key={li}>
                {line.map((word, wi) => {
                  const isAccent = word.startsWith('*') && word.endsWith('*');
                  const clean = isAccent ? word.slice(1, -1) : word;
                  return (
                    <motion.span
                      className={`hero__heading-word${isAccent ? ' accent-word' : ''}`}
                      key={wi}
                      variants={wordVariants}
                    >
                      {clean}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>

          {/* subtitle */}
          <motion.p className="hero__subtitle" variants={fadeUp} custom={0.2}>
            Premium Makeup Artistry &amp; Beauty Studio — where every brushstroke
            is a masterpiece crafted just for you.
          </motion.p>

          {/* CTAs */}
          <motion.div className="hero__cta-group" variants={fadeUp} custom={0.35}>
            <a href="#booking" className="btn btn-primary">Book Appointment</a>
            <a href="#portfolio" className="btn btn-outline">View Portfolio</a>
          </motion.div>

          {/* mini stats */}
          <motion.div className="hero__stats" variants={fadeUp} custom={0.5}>
            <div>
              <div className="hero__stat-number">12+</div>
              <div className="hero__stat-label">Years Exp</div>
            </div>
            <div>
              <div className="hero__stat-number">3k+</div>
              <div className="hero__stat-label">Clients</div>
            </div>
            <div>
              <div className="hero__stat-number">98%</div>
              <div className="hero__stat-label">Satisfaction</div>
            </div>
          </motion.div>
        </motion.div>

        {/* ---- Collage ---- */}
        <div className="hero__collage">
          {/* decorative frames */}
          <div className="hero__collage-accent hero__collage-accent--1" />
          <div className="hero__collage-accent hero__collage-accent--2" />

          {/* side left */}
          <motion.div
            className="hero__image-wrapper hero__image--side-left"
            style={{ y: ySide1 }}
            variants={imageReveal}
            initial="hidden"
            animate="visible"
            custom={0.15}
          >
            <img src={heroSide1} alt="Beauty look – side" loading="eager" />
          </motion.div>

          {/* main center */}
          <motion.div
            className="hero__image-wrapper hero__image--main"
            style={{ y: yMain }}
            variants={imageReveal}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <img src={heroMain} alt="Featured beauty look" loading="eager" />
          </motion.div>

          {/* side right */}
          <motion.div
            className="hero__image-wrapper hero__image--side-right"
            style={{ y: ySide2 }}
            variants={imageReveal}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            <img src={heroSide2} alt="Beauty look – side" loading="eager" />
          </motion.div>
        </div>
      </div>

      {/* ── scroll indicator ── */}
      <motion.a
        href="#about"
        className="hero__scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        aria-label="Scroll down"
      >
        <span className="hero__scroll-text">Scroll</span>
        <HiChevronDown className="hero__scroll-icon" />
      </motion.a>

      {/* ── bottom divider line ── */}
      <div className="hero__divider-bottom" />
    </section>
  );
}

export default Hero;
