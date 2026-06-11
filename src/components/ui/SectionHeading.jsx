import ScrollReveal from './ScrollReveal';
import './SectionHeading.css';

const SectionHeading = ({ subtitle, title, description, light = false, align = 'center' }) => {
  return (
    <div className={`section-heading ${light ? 'section-heading--light' : ''}`} style={{ textAlign: align }}>
      {subtitle && (
        <ScrollReveal delay={0}>
          <span className="section-heading__subtitle accent-text">{subtitle}</span>
        </ScrollReveal>
      )}
      <ScrollReveal delay={0.1}>
        <h2 className="section-heading__title">{title}</h2>
      </ScrollReveal>
      <ScrollReveal delay={0.2}>
        <div className="section-heading__line" style={align === 'left' ? { margin: '0' } : {}} />
      </ScrollReveal>
      {description && (
        <ScrollReveal delay={0.3}>
          <p className="section-heading__desc">{description}</p>
        </ScrollReveal>
      )}
    </div>
  );
};

export default SectionHeading;
