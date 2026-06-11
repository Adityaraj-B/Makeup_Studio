import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiZoomIn, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';

import gallery1 from '../../assets/images/gallery_1.png';
import gallery2 from '../../assets/images/gallery_2.png';
import gallery3 from '../../assets/images/gallery_3.png';
import gallery4 from '../../assets/images/gallery_4.png';
import gallery5 from '../../assets/images/gallery_5.png';
import gallery6 from '../../assets/images/gallery_6.png';

import './Gallery.css';

const galleryItems = [
  { img: gallery1, title: 'Bridal Elegance', category: 'Bridal' },
  { img: gallery2, title: 'Luxury Products', category: 'Products' },
  { img: gallery3, title: 'Natural Glam', category: 'Editorial' },
  { img: gallery4, title: 'Studio Setup', category: 'Behind the Scenes' },
  { img: gallery5, title: 'Editorial Look', category: 'Editorial' },
  { img: gallery6, title: 'Creative Art', category: 'Avant-Garde' },
];

/* Indices of items that should span 2 rows in the masonry grid */
const tallIndices = new Set([0, 3, 4]);

/* Clip-path wipe reveal variants */
const revealVariants = {
  hidden: {
    clipPath: 'inset(100% 0% 0% 0%)',
    opacity: 0,
  },
  visible: (i) => ({
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    transition: {
      duration: 0.85,
      delay: i * 0.12,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

/* Lightbox animation variants */
const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

const lightboxImageVariants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.25 },
  },
};

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (index) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % galleryItems.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  }, []);

  /* Keyboard support */
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, closeLightbox, goNext, goPrev]);

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <SectionHeading
          subtitle="Portfolio"
          title="Our Gallery"
          description="A curated collection of our finest work — from bridal transformations to bold editorial looks."
        />

        <div className="gallery__grid">
          {galleryItems.map((item, index) => (
            <ScrollReveal key={index} delay={index * 0.08}>
              <motion.div
                className={`gallery__card ${tallIndices.has(index) ? 'gallery__item--tall' : ''}`}
                style={{ height: '100%' }}
                custom={index}
                variants={revealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                onClick={() => openLightbox(index)}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="gallery__card-image"
                  loading="lazy"
                />

                <div className="gallery__card-overlay">
                  <span className="gallery__card-category">{item.category}</span>
                  <h4 className="gallery__card-title">{item.title}</h4>
                </div>

                <div className="gallery__card-zoom">
                  <FiZoomIn />
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* ===== LIGHTBOX MODAL ===== */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="gallery__lightbox"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Backdrop */}
            <motion.div
              className="gallery__lightbox-backdrop"
              onClick={closeLightbox}
            />

            {/* Close */}
            <button
              className="gallery__lightbox-close"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <FiX />
            </button>

            {/* Prev */}
            <button
              className="gallery__lightbox-nav gallery__lightbox-nav--prev"
              onClick={goPrev}
              aria-label="Previous image"
            >
              <FiChevronLeft />
            </button>

            {/* Next */}
            <button
              className="gallery__lightbox-nav gallery__lightbox-nav--next"
              onClick={goNext}
              aria-label="Next image"
            >
              <FiChevronRight />
            </button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                className="gallery__lightbox-content"
                variants={lightboxImageVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <img
                  src={galleryItems[activeIndex].img}
                  alt={galleryItems[activeIndex].title}
                  className="gallery__lightbox-image"
                />
                <div className="gallery__lightbox-info">
                  <h3 className="gallery__lightbox-title">
                    {galleryItems[activeIndex].title}
                  </h3>
                  <span className="gallery__lightbox-category">
                    {galleryItems[activeIndex].category}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Counter */}
            <span className="gallery__lightbox-counter">
              {activeIndex + 1} / {galleryItems.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
