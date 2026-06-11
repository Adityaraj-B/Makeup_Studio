import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCut, FaPaintBrush, FaSpa, FaMagic, FaGem, FaStar, FaEye, FaLeaf, FaFeatherAlt } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';
import './Services.css';

const servicesData = [
  {
    id: 1,
    name: 'Bridal Makeup',
    price: 150,
    category: 'makeup',
    description: 'Complete bridal look with trial session',
    icon: FaGem,
  },
  {
    id: 2,
    name: 'Evening Glam',
    price: 85,
    category: 'makeup',
    description: 'Stunning evening look for special occasions',
    icon: FaStar,
  },
  {
    id: 3,
    name: 'Natural Beauty',
    price: 65,
    category: 'makeup',
    description: 'Enhance your natural features subtly',
    icon: FaLeaf,
  },
  {
    id: 4,
    name: 'Signature Blowout',
    price: 45,
    category: 'hair',
    description: 'Voluminous, salon-perfect blowout',
    icon: FaMagic,
  },
  {
    id: 5,
    name: 'Hair Styling',
    price: 75,
    category: 'hair',
    description: 'Elegant updos and styling for events',
    icon: FaCut,
  },
  {
    id: 6,
    name: 'Hair Coloring',
    price: 120,
    category: 'hair',
    description: 'Professional coloring and highlights',
    icon: FaPaintBrush,
  },
  {
    id: 7,
    name: 'Facial Treatment',
    price: 95,
    category: 'body',
    description: 'Deep cleansing luxury facial',
    icon: FaSpa,
  },
  {
    id: 8,
    name: 'Body Contouring',
    price: 110,
    category: 'body',
    description: 'Professional body sculpting treatment',
    icon: FaFeatherAlt,
  },
  {
    id: 9,
    name: 'Cosmetic Tattooing',
    price: 200,
    category: 'makeup',
    description: 'Semi-permanent makeup artistry',
    icon: FaEye,
  },
];

const tabs = [
  { key: 'all', label: 'All' },
  { key: 'makeup', label: 'Makeup' },
  { key: 'hair', label: 'Hair' },
  { key: 'body', label: 'Body & Bath' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.95,
    transition: { duration: 0.3, ease: 'easeInOut' },
  },
};

const Services = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredServices =
    activeTab === 'all'
      ? servicesData
      : servicesData.filter((s) => s.category === activeTab);

  return (
    <section id="services" className="services section">
      <div className="container">
        <SectionHeading
          subtitle="What We Offer"
          title="Our Services"
          description="Indulge in our curated collection of premium beauty treatments, each crafted to reveal your most radiant self."
        />

        {/* Tab Filters */}
        <ScrollReveal delay={0.35}>
          <div className="services__tabs">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`services__tab ${activeTab === tab.key ? 'services__tab--active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <motion.span
                    className="services__tab-indicator"
                    layoutId="activeTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Service Cards Grid */}
        <motion.div className="services__grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.id}
                  className="service-card"
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  custom={index}
                  layout
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                  }}
                >
                  <h4 className="service-card__name">{service.name}</h4>

                  <p className="service-card__description">{service.description}</p>

                  <div className="service-card__divider" />

                  <div className="service-card__price-row">
                    <span className="service-card__price-label">Starting at</span>
                    <span className="service-card__price">${service.price}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="services__bg-accent services__bg-accent--1" />
      <div className="services__bg-accent services__bg-accent--2" />
    </section>
  );
};

export default Services;
