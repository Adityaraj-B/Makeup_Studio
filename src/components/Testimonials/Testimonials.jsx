import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

import { FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';

import SectionHeading from '../ui/SectionHeading';
import ScrollReveal from '../ui/ScrollReveal';

import testimonial1 from '../../assets/images/testimonial_1.png';
import testimonial2 from '../../assets/images/testimonial_2.png';
import testimonial3 from '../../assets/images/testimonial_3.png';

import './Testimonials.css';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Bride',
    image: testimonial1,
    rating: 5,
    text: 'Absolutely stunning work! My bridal makeup was flawless and lasted the entire day. The team made me feel like a true queen on my special day. I couldn\'t have asked for a more magical experience.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Fashion Model',
    image: testimonial2,
    rating: 5,
    text: 'The most talented makeup artists I\'ve ever worked with. They understood my vision perfectly and created looks that photographed beautifully. Professional, creative, and truly passionate about their craft.',
  },
  {
    name: 'Jessica Chen',
    role: 'Regular Client',
    image: testimonial3,
    rating: 5,
    text: 'I\'ve been coming here for over two years and every visit feels like a luxury experience. The atmosphere, the skill, the attention to detail — everything is simply world-class. Highly recommended!',
  },
];

const Testimonials = () => {
  return (
    <section id="reviews" className="testimonials section">
      {/* Background edge gradients */}
      <div className="testimonials__bg-top" />
      <div className="testimonials__bg-bottom" />

      <div className="container">
        <SectionHeading
          subtitle="Testimonials"
          title="What Our Clients Say"
          description="Hear from the women who trust us with their most important moments"
        />

        <ScrollReveal delay={0.3}>
          <div className="testimonials__carousel-wrapper">
            <Swiper
              modules={[Autoplay, Pagination, EffectFade]}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              loop={true}
              effect="fade"
              pagination={{ clickable: true }}
              spaceBetween={30}
              className="testimonials__swiper"
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={index}>
                  <div className="testimonials__slide">
                    {/* Large decorative quote mark */}
                    <span className="testimonials__quote-mark" aria-hidden="true">
                      ❝
                    </span>

                    {/* Star rating */}
                    <div className="testimonials__stars">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 * i, duration: 0.4 }}
                        >
                          <FaStar className="testimonials__star-icon" />
                        </motion.span>
                      ))}
                    </div>

                    {/* Quote text */}
                    <p className="testimonials__text">"{testimonial.text}"</p>

                    {/* Client info */}
                    <div className="testimonials__client">
                      <div className="testimonials__avatar-wrapper">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="testimonials__avatar"
                        />
                      </div>
                      <div className="testimonials__client-info">
                        <h4 className="testimonials__client-name">{testimonial.name}</h4>
                        <span className="testimonials__client-role">{testimonial.role}</span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Testimonials;
