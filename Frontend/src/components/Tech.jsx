import React from 'react';
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import { motion } from 'framer-motion';
import 'react-vertical-timeline-component/style.min.css';

import { skillsTimeline } from '../constants';
import { SectionWrapper } from '../hoc';
import { styles } from '../styles';
import { textVariant } from '../utils/motion';

const NODE_COLORS = [
  '#c2ef4e', // Programming Languages - lime
  '#38bdf8', // Web Tools & Backend - sky
  '#fd44b0', // AI / RAG - pink
  '#fbbf24', // Databases & Queues - amber
  '#34d399', // Developer Tools - mint
  '#a78bfa', // Core Concepts - lavender
  '#f4834f', // Currently Learning - coral
];

const SkillTimelineCard = ({ category, index }) => {
  const accent = NODE_COLORS[index % NODE_COLORS.length];
  return (
    <VerticalTimelineElement
      className="vertical-timeline-element-work"
      contentStyle={{
        background:
          'linear-gradient(145deg, rgba(43, 30, 84, 0.56) 0%, rgba(22, 17, 41, 0.92) 48%, rgba(11, 9, 19, 0.98) 100%)',
        color: '#fff',
        borderRadius: '14px',
        border: '1px solid #362d59',
        borderTop: `3px solid ${accent}`,
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.14), 0 24px 60px -24px rgba(0, 0, 0, 0.9)',
      }}
      contentArrowStyle={{ borderRight: '7px solid #130f1e' }}
      iconStyle={{
        background: '#130f1e',
        boxShadow: `0 0 0 3px ${accent}`,
      }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
          <img
            src={category.icon}
            alt={category.title}
            className="w-[60%] h-[60%] object-contain"
          />
        </div>
      }
    >
      <h3 className="text-[22px] font-bold leading-snug" style={{ color: accent }}>
        {category.title}
      </h3>
      {category.subtitle && (
        <p className="text-secondary text-[13px] mt-1 mb-0">
          {category.subtitle}
        </p>
      )}

      {/* Skill Logos & Labels */}
      <div className="mt-5 flex flex-wrap gap-3">
        {category.items.map((skill) => (
          <div
            key={`${category.title}-${skill.name}`}
            className="flex items-center gap-2 bg-[#09070d] border border-[#362d59] hover:border-white/40 transition-colors rounded-xl px-3 py-2"
          >
            {skill.logo ? (
              <img
                src={skill.logo}
                alt={skill.name}
                className="w-6 h-6 object-contain shrink-0"
              />
            ) : (
              <span
                className="w-6 h-6 rounded-md text-[9px] font-bold flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: `${accent}22`,
                  color: accent,
                  border: `1px solid ${accent}66`,
                }}
              >
                {skill.badge}
              </span>
            )}
            <span className="text-[12.5px] font-medium text-white leading-none">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </VerticalTimelineElement>
  );
};

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>
          My technical toolkit
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Skills &amp; Technologies
        </h2>
      </motion.div>

      <div className="mt-16 flex flex-col">
        <VerticalTimeline animate={true} lineColor="rgba(167, 139, 250, 0.25)">
          {skillsTimeline.map((category, index) => (
            <SkillTimelineCard
              key={`skill-cat-${index}`}
              category={category}
              index={index}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Tech, 'tech');
