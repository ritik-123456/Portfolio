import React, { useRef } from 'react';
import Tilt from 'react-parallax-tilt';
import { motion, useScroll, useTransform } from 'framer-motion';

import { styles } from '../styles';
import { services } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

const CARD_ACCENTS = ['#38bdf8', '#fd44b0', '#c2ef4e', '#fbbf24'];

// Starting offsets that pull each card toward the center into a neat stack
const STACK_CONFIG = [
  { x: '155%', rotate: -7, scale: 0.94, z: 40 },
  { x: '52%', rotate: -2.5, scale: 0.97, z: 30 },
  { x: '-52%', rotate: 2.5, scale: 0.97, z: 20 },
  { x: '-155%', rotate: 7, scale: 0.94, z: 10 },
];

const highlights = [
  { label: 'VIT B.Tech CSE', value: '9.36 / 10 CGPA', color: '#c2ef4e' },
  { label: 'Experience', value: 'Osdag Intern', color: '#38bdf8' },
  { label: 'Certification', value: 'OCI Architect Assoc.', color: '#fbbf24' },
  { label: 'Hackathon', value: 'IIT Madras Runner-Up', color: '#fd44b0' },
];

const SmallHighlightCard = ({ item, index, progress }) => {
  const cfg = STACK_CONFIG[index % STACK_CONFIG.length];
  const x = useTransform(progress, [0.05, 0.72], [cfg.x, '0%']);
  const rotate = useTransform(progress, [0.05, 0.72], [cfg.rotate, 0]);
  const scale = useTransform(progress, [0.05, 0.72], [cfg.scale, 1]);

  return (
    <motion.div
      style={{ x, rotate, scale, zIndex: cfg.z, position: 'relative' }}
      className="glossy-card border border-[#362d59] rounded-xl px-4 py-3"
    >
      <div className="pl-2.5" style={{ borderLeft: `3px solid ${item.color}` }}>
        <p
          className="mono-font text-[10.5px] uppercase tracking-wider font-semibold"
          style={{ color: item.color }}
        >
          {item.label}
        </p>
        <p className="text-white text-[15px] font-bold mt-1">{item.value}</p>
      </div>
    </motion.div>
  );
};

const ServiceCard = ({ index, title, subtitle, icon, progress }) => {
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
  const cfg = STACK_CONFIG[index % STACK_CONFIG.length];

  const x = useTransform(progress, [0.1, 0.75], [cfg.x, '0%']);
  const rotate = useTransform(progress, [0.1, 0.75], [cfg.rotate, 0]);
  const scale = useTransform(progress, [0.1, 0.75], [cfg.scale, 1]);

  return (
    <motion.div
      style={{
        x,
        rotate,
        scale,
        zIndex: cfg.z,
        position: 'relative',
      }}
      className="w-full"
    >
      <Tilt
        tiltMaxAngleX={14}
        tiltMaxAngleY={14}
        scale={1.03}
        transitionSpeed={450}
        className="w-full h-full"
      >
        <div
          className="w-full h-full rounded-2xl glossy-card border border-[#362d59] overflow-hidden"
          style={{ borderTop: `3px solid ${accent}` }}
        >
          <div className="py-6 px-6 min-h-[260px] flex justify-evenly items-center flex-col gap-3">
            <img src={icon} alt={title} className="w-16 h-16 object-contain" />
            <h3
              className="text-[19px] font-bold text-center leading-snug"
              style={{ color: accent }}
            >
              {title}
            </h3>
            {subtitle && (
              <p className="text-secondary text-[13px] text-center leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const About = () => {
  const smallDeckRef = useRef(null);
  const deckRef = useRef(null);

  const { scrollYProgress: smallProgress } = useScroll({
    target: smallDeckRef,
    offset: ['start 95%', 'center 58%'],
  });

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start 92%', 'center 52%'],
  });

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I&apos;m Ritik Kumar, a Computer Science &amp; Engineering undergraduate at Vellore
        Institute of Technology (2023–2027, CGPA: 9.36/10) and a Software Developer Intern
        at Osdag (Open Steel Design and graphics). I specialize in full-stack engineering
        with React.js, Node.js, and FastAPI, alongside AI/RAG systems featuring hybrid
        search (Qdrant + BM25), multimodal pipelines, and distributed task processing with
        Redis and BullMQ.
      </motion.p>

      {/* Desktop: Scroll-linked stack -> spread for 4 small highlight cards */}
      <div
        ref={smallDeckRef}
        className="hidden sm:grid mt-8 grid-cols-4 gap-4 max-w-4xl items-stretch"
      >
        {highlights.map((item, index) => (
          <SmallHighlightCard
            key={item.label}
            item={item}
            index={index}
            progress={smallProgress}
          />
        ))}
      </div>

      {/* Mobile: Scroll-animated 2x2 highlight cards */}
      <div className="sm:hidden mt-8 grid grid-cols-2 gap-3 max-w-4xl">
        {highlights.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 26, scale: 0.9, rotate: index % 2 === 0 ? -4 : 4 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20, delay: index * 0.06 }}
            className="glossy-card border border-[#362d59] rounded-xl px-4 py-3"
            style={{ borderLeft: `3px solid ${item.color}` }}
          >
            <p
              className="mono-font text-[10.5px] uppercase tracking-wider font-semibold"
              style={{ color: item.color }}
            >
              {item.label}
            </p>
            <p className="text-white text-[15px] font-bold mt-1">{item.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Big Core Areas Cards */}
      <div ref={deckRef} className="mt-16">
        <p className={styles.sectionSubText}>What I focus on</p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-white font-bold text-[28px] sm:text-[34px] mt-1">
            Core Areas
          </h3>
          <span className="hidden lg:inline-block mono-font text-[11px] text-[#8a86a4]">
            scroll to spread / stack cards
          </span>
        </div>

        {/* Desktop: Scroll-linked stack -> spread for 4 big Core Areas cards */}
        <div className="hidden lg:grid mt-10 grid-cols-4 gap-6 items-stretch">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              index={index}
              progress={scrollYProgress}
              {...service}
            />
          ))}
        </div>

        {/* Mobile / Tablet: Scroll-animated unstacking cards */}
        <div className="lg:hidden mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40, scale: 0.92, rotate: index % 2 === 0 ? -3.5 : 3.5 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ type: 'spring', stiffness: 200, damping: 22, delay: index * 0.08 }}
                className="w-full rounded-2xl glossy-card border border-[#362d59] overflow-hidden"
                style={{ borderTop: `3px solid ${accent}` }}
              >
                <div className="py-6 px-6 min-h-[240px] flex justify-evenly items-center flex-col gap-3">
                  <img src={service.icon} alt={service.title} className="w-16 h-16 object-contain" />
                  <h3
                    className="text-[19px] font-bold text-center leading-snug"
                    style={{ color: accent }}
                  >
                    {service.title}
                  </h3>
                  {service.subtitle && (
                    <p className="text-secondary text-[13px] text-center leading-relaxed">
                      {service.subtitle}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(About, 'about');
