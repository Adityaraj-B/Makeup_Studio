import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import AnimatedCounter from '../ui/AnimatedCounter';
import aboutImg from '../../assets/images/about_artist.png';
import './About.css';

const features = [
  'Personalized beauty consultations tailored to your unique style',
  'Premium, cruelty-free products from world-renowned brands',
  'Techniques refined through years of editorial & bridal artistry',
];

const stats = [
  { target: 500, suffix: '+', label: 'Happy Clients' },
  { target: 10, suffix: '+', label: 'Years Experience' },
  { target: 50, suffix: '+', label: 'Beauty Awards' },
  { target: 15, suffix: '', label: 'Expert Artists' },
];

const About = () => {
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="about" className="about section">
      <div className="container">
        {/* Main two-column layout */}
        <div className="about__content-wrapper">
          {/* ---- Image Column ---- */}
          <ScrollReveal direction="left" delay={0.1}>
            <div className="about__image-col" ref={imageRef}>
              <div className="about__image-frame">
                {/* Decorative corners */}
                <span className="corner corner--tl" />
                <span className="corner corner--tr" />
                <span className="corner corner--bl" />
                <span className="corner corner--br" />

                <motion.img
                  src={aboutImg}
                  alt="Professional makeup artist at work"
                  className="about__image"
                  style={{ y: imageY }}
                />
              </div>
              <div className="about__image-glow" />
            </div>
          </ScrollReveal>

          {/* ---- Content Column ---- */}
          <div className="about__text-col">
            <SectionHeading
              subtitle="About Us"
              title="Where Beauty Meets Artistry"
              align="left"
            />

            <ScrollReveal delay={0.2}>
              <p className="about__description">
                At our studio, every brushstroke is an act of artistry. We believe makeup
                is more than coverage — it&apos;s confidence, self-expression, and
                transformation. Our team of passionate artists blends precision with
                creativity to reveal the most radiant version of you.
              </p>
            </ScrollReveal>

            <div className="about__features">
              {features.map((text, i) => (
                <ScrollReveal key={i} delay={0.25 + i * 0.1}>
                  <div className="about__feature-item">
                    <span className="about__feature-icon">✦</span>
                    <span className="about__feature-text">{text}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.5}>
              <blockquote className="about__quote">
                &ldquo;You deserve to feel like a queen.&rdquo;
              </blockquote>
            </ScrollReveal>
          </div>
        </div>

        {/* ---- Stats Row ---- */}
        <div className="about__stats">
          {stats.map((stat, i) => (
            <ScrollReveal key={i} delay={0.1 + i * 0.1} direction="up">
              <div className="about__stat-card">
                <div className="about__stat-number">
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    duration={2.2}
                  />
                </div>
                <span className="about__stat-label">{stat.label}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
