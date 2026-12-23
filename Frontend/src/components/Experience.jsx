import React from 'react';
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, CheckCircle2 } from 'lucide-react';
import 'react-vertical-timeline-component/style.min.css';

import { styles } from '../styles';
import { workExperiences } from '../constants';
import { SectionWrapper } from '../hoc';
import { textVariant } from '../utils/motion';

const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      className="vertical-timeline-element-work"
      contentStyle={{
        background:
          'linear-gradient(145deg, rgba(43, 30, 84, 0.6) 0%, rgba(22, 17, 41, 0.92) 48%, rgba(11, 9, 19, 0.98) 100%)',
        color: '#fff',
        borderRadius: '14px',
        border: '1px solid #362d59',
        borderTop: '3px solid #7553ff',
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.14), 0 24px 60px -24px rgba(0, 0, 0, 0.9)',
      }}
      contentArrowStyle={{ borderRight: '7px solid #110f1b' }}
      date={experience.date}
      iconStyle={{
        background: '#191333',
        boxShadow: '0 0 0 3px #7553ff, 0 0 22px rgba(117, 83, 255, 0.45)',
      }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
          <Briefcase className="w-5 h-5 text-violet-300" />
        </div>
      }
    >
      <div>
        <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-emerald-400 font-semibold mb-1.5">
          Internship Experience
        </span>
        <h3 className="text-white text-[24px] font-bold leading-snug">
          {experience.role}
        </h3>
        <div className="flex flex-wrap items-center gap-3 mt-1.5">
          <p className="text-emerald-300 text-[15px] font-semibold m-0">
            {experience.company}
          </p>
          <span className="inline-flex items-center gap-1 text-[12px] text-secondary bg-black/35 px-2.5 py-0.5 rounded-full border border-white/10">
            <MapPin className="w-3 h-3 text-emerald-400" />
            {experience.location}
          </span>
        </div>

        {experience.summary && (
          <p className="text-secondary text-[14px] leading-relaxed mt-3 mb-0">
            {experience.summary}
          </p>
        )}
      </div>

      {experience.highlights && experience.highlights.length > 0 && (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {experience.highlights.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 bg-black/30 border border-white/10 rounded-lg px-3 py-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-[12px] text-white-100/90 font-medium">
                {item}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5">
        <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-2">
          Key Contributions
        </p>
        <ul className="list-disc ml-5 space-y-2.5">
          {experience.points.map((point, index) => (
            <li
              key={`experience-point-${index}`}
              className="text-white-100/90 text-[14px] leading-relaxed pl-1"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
        {experience.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
          >
            {tag}
          </span>
        ))}
      </div>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>
          What I have done so far
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Work Experience
        </h2>
      </motion.div>

      <div className="mt-16 flex flex-col">
        <VerticalTimeline layout="1-column-left" animate={true} lineColor="rgba(167, 139, 250, 0.28)">
          {workExperiences.map((experience, index) => (
            <ExperienceCard
              key={`experience-${index}`}
              experience={experience}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, 'experience');
