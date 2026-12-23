import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Award, Trophy, Code2, Flame } from 'lucide-react';

import { styles } from '../styles';
import { education, achievements } from '../constants';
import { SectionWrapper } from '../hoc';
import { textVariant } from '../utils/motion';

const categoryIcon = (category) => {
  switch (category) {
    case 'Certification':
      return <Award className="w-5 h-5 text-emerald-400" />;
    case 'Hackathon':
      return <Trophy className="w-5 h-5 text-amber-400" />;
    case 'Coding Challenges':
      return <Flame className="w-5 h-5 text-orange-400" />;
    default:
      return <Code2 className="w-5 h-5 text-sky-400" />;
  }
};

// Slight hand-placed deck angles when gathered together
const DECK_ROTATIONS = [0, -3.5, 3, -2.5, 2];

const StackedCard = ({
  children,
  index,
  total,
  progress,
  stepOffset = 108,
  className = '',
}) => {
  // Stagger each card so they peel off and slide down one after another
  const start = Math.min(0.08 + index * 0.1, 0.55);
  const end = Math.min(start + 0.42, 1);

  // Pull card upward into a gathered deck at progress=0, slide down to 0 at progress=end
  const gatheredY = -index * stepOffset;
  const y = useTransform(progress, [start, end], [gatheredY, 0]);

  const startRotate = DECK_ROTATIONS[index % DECK_ROTATIONS.length];
  const rotate = useTransform(progress, [start, end], [startRotate, 0]);

  const startScale = 1 - index * 0.035;
  const scale = useTransform(progress, [start, end], [startScale, 1]);

  const opacity = useTransform(progress, [0, start, end], [index === 0 ? 1 : 0.86, 0.92, 1]);

  return (
    <motion.div
      style={{
        y,
        rotate,
        scale,
        opacity,
        zIndex: total - index,
        position: 'relative',
        transformOrigin: 'center top',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Education = () => {
  const sectionRef = useRef(null);

  // Scroll progress drives cards fanning down from a gathered stack
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 68%'],
  });

  return (
    <div ref={sectionRef} className="relative">
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>
          Academic background &amp; milestones
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Education &amp; Achievements
        </h2>
        <p className="text-center text-xs text-gray-400 mt-2 tracking-wide">
          Scroll down to fan out the cards
        </p>
      </motion.div>

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Education Deck */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-white text-[24px] font-bold">Education</h3>
          </div>

          <div className="space-y-5 relative">
            {education.map((edu, index) => (
              <StackedCard
                key={edu.institution}
                index={index}
                total={education.length}
                progress={scrollYProgress}
                stepOffset={120}
              >
                <div className="glossy-card border border-[#362d59] rounded-xl p-6 hover:border-violet-400/50 transition-colors">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <h4 className="text-white text-[19px] font-bold leading-snug">
                      {edu.institution}
                    </h4>
                    <span className="text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                      {edu.score}
                    </span>
                  </div>
                  <p className="text-secondary text-[15px] mt-2">{edu.degree}</p>
                  <p className="text-xs text-gray-400 mt-2 uppercase tracking-wider">
                    {edu.period}
                  </p>
                </div>
              </StackedCard>
            ))}
          </div>
        </div>

        {/* Certifications & Achievements Deck */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="text-white text-[24px] font-bold">
              Certifications &amp; Achievements
            </h3>
          </div>

          <div className="space-y-4 relative">
            {achievements.map((item, index) => (
              <StackedCard
                key={item.title}
                index={index}
                total={achievements.length}
                progress={scrollYProgress}
                stepOffset={92}
              >
                <div className="glossy-card border border-[#362d59] rounded-xl p-5 flex items-start gap-4 hover:border-pink-400/45 transition-colors">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-black-100 border border-white/10 flex items-center justify-center mt-0.5">
                    {categoryIcon(item.category)}
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-purple-300 font-semibold">
                      {item.category}
                    </span>
                    <h4 className="text-white text-[16px] font-bold mt-0.5 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-secondary text-[13px] mt-1">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </StackedCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Education, 'education');
