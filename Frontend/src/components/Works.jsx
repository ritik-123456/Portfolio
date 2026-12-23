import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Search,
  Database,
  Sparkles,
  GitPullRequest,
  Cpu,
  ShieldCheck,
  ArrowRight,
  Layers,
} from 'lucide-react';

import { styles } from '../styles';
import { github } from '../assets';
import { SectionWrapper } from '../hoc';
import { projects } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';

const ProjectVisual = ({ theme, name, subtitle }) => {
  const isViolet = theme !== 'emerald';
  const pipeline = !isViolet
    ? [
        { icon: <Database className="w-4 h-4" />, label: 'Qdrant + BM25' },
        { icon: <Search className="w-4 h-4" />, label: 'RRF Rerank' },
        { icon: <Sparkles className="w-4 h-4" />, label: 'SSE + Vision' },
      ]
    : [
        { icon: <GitPullRequest className="w-4 h-4" />, label: 'PR Diffs' },
        { icon: <Cpu className="w-4 h-4" />, label: 'BullMQ + Redis' },
        { icon: <ShieldCheck className="w-4 h-4" />, label: 'LLM Fallback' },
      ];

  return (
    <div
      className={`relative w-full h-[170px] rounded-xl overflow-hidden border p-4 flex flex-col justify-between bg-[#0e0b16] ${
        !isViolet ? 'border-[#34d399]/40 border-t-[3px] border-t-[#34d399]' : 'border-[#fd44b0]/40 border-t-[3px] border-t-[#fd44b0]'
      }`}
    >
      <div className="relative z-10">
        <p
          className={`mono-font text-[10px] uppercase tracking-[0.18em] font-semibold ${
            !isViolet ? 'text-[#34d399]' : 'text-[#fd44b0]'
          }`}
        >
          Architecture Snapshot
        </p>
        <p className="text-white text-[18px] font-bold mt-1 leading-tight">{name}</p>
        <p className="text-[#a19db8] text-[12px] mt-0.5">{subtitle}</p>
      </div>

      <div className="relative z-10 flex flex-wrap items-center gap-1.5">
        {pipeline.map((step, i) => (
          <React.Fragment key={step.label}>
            <div
              className={`flex items-center gap-1.5 bg-[#161224] border rounded-md px-2 py-1 text-[10.5px] text-white font-medium ${
                !isViolet ? 'border-[#34d399]/30' : 'border-[#fd44b0]/30'
              }`}
            >
              <span className={!isViolet ? 'text-[#34d399]' : 'text-[#fd44b0]'}>
                {step.icon}
              </span>
              {step.label}
            </div>
            {i < pipeline.length - 1 && (
              <ArrowRight className="w-3 h-3 text-[#8a86a4] hidden sm:block" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const ProjectCard = ({
  name,
  subtitle,
  year,
  status,
  theme,
  summary,
  highlights,
  tags,
  source_code_link,
  live_demo_link,
}) => {
  return (
    <div className="glossy-card border border-[#362d59] hover:border-violet-400/60 transition-colors p-6 rounded-2xl h-full flex flex-col justify-between">
      <div>
        <ProjectVisual theme={theme} name={name} subtitle={subtitle} />

        <div className="mt-4 flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-white font-bold text-[21px] leading-tight">
              {name}
            </h3>
            <p className="text-[#a19db8] text-[12.5px] mt-0.5">{subtitle}</p>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="mono-font text-[10.5px] text-gray-300 bg-black/45 border border-white/10 px-2 py-0.5 rounded-full">
              {year}
            </span>
            <span className="inline-flex items-center gap-1 mono-font text-[10.5px] font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {status}
            </span>
          </div>
        </div>

        <p className="mt-3 text-[#b6b1cc] text-[13.5px] leading-relaxed">
          {summary}
        </p>

        <ul className="mt-3 space-y-1.5 list-disc ml-4">
          {highlights.map((item, i) => (
            <li
              key={`${name}-hl-${i}`}
              className="text-white-100/85 text-[12.5px] leading-relaxed"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={`${name}-${tag.name}`}
              className={`mono-font text-[11.5px] font-medium ${tag.color}`}
            >
              #{tag.name}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {live_demo_link && live_demo_link !== '#' && (
            <a
              href={live_demo_link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-white bg-[#7553ff] hover:bg-[#8b6bff] px-3 py-1.5 rounded-lg transition-colors"
            >
              Live <ExternalLink className="w-3 h-3" />
            </a>
          )}
          <a
            href={source_code_link}
            target="_blank"
            rel="noreferrer"
            aria-label={`${name} source code`}
            className="black-gradient w-9 h-9 rounded-full flex justify-center items-center border border-white/10 hover:border-violet-400/60 transition-colors"
          >
            <img
              src={github}
              alt="source code"
              className="w-1/2 h-1/2 object-contain"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

const Works = () => {
  const [spread, setSpread] = useState(false);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>My work</p>
        <h2 className={`${styles.sectionHeadText} text-center`}>Projects</h2>
      </motion.div>

      <div className="w-full flex flex-col items-center">
        <motion.p
          variants={fadeIn('', '', 0.1, 1)}
          className="mt-3 text-[#a19db8] text-[16px] max-w-3xl leading-[28px] text-center"
        >
          Production-oriented systems showcasing my work across enterprise
          Retrieval-Augmented Generation (RAG), multimodal document indexing,
          and distributed AI code review pipelines.
        </motion.p>

        {/* Interactive Deck Hint */}
        <button
          type="button"
          onClick={() => setSpread((prev) => !prev)}
          className="hidden lg:inline-flex items-center gap-2 mt-6 px-4 py-1.5 rounded-full bg-[#130f1e] border border-[#362d59] hover:border-[#c2ef4e] mono-font text-[11px] text-[#c2ef4e] transition-colors"
        >
          <Layers className="w-3.5 h-3.5" />
          {spread ? 'Click or move away to stack' : 'Hover cards to spread left & right'}
        </button>
      </div>

      {/* Desktop: Interactive Stacked Deck (slides left & right on hover) */}
      <div
        className="hidden lg:flex relative justify-center items-center mt-10 min-h-[590px] w-full"
        onMouseEnter={() => setSpread(true)}
        onMouseLeave={() => setSpread(false)}
      >
        {projects.slice(0, 2).map((project, index) => {
          const isLeft = index === 0;
          return (
            <motion.div
              key={project.name}
              initial={false}
              animate={
                spread
                  ? {
                      x: isLeft ? '-53%' : '53%',
                      y: 0,
                      rotate: 0,
                      scale: 1,
                      opacity: 1,
                    }
                  : {
                      x: isLeft ? -20 : 20,
                      y: isLeft ? 0 : 18,
                      rotate: isLeft ? -4 : 4,
                      scale: isLeft ? 1 : 0.96,
                      opacity: isLeft ? 1 : 0.92,
                    }
              }
              transition={{
                type: 'spring',
                stiffness: 230,
                damping: 24,
                mass: 0.9,
              }}
              style={{
                zIndex: spread ? 10 + index : isLeft ? 20 : 10,
              }}
              className="absolute w-[490px] xl:w-[530px] cursor-pointer"
            >
              <ProjectCard {...project} />
            </motion.div>
          );
        })}
      </div>

      {/* Mobile / Tablet: Scroll-animated cards peeling out smoothly */}
      <div className="lg:hidden mt-12 grid grid-cols-1 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.name}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -36 : 36,
              rotate: index % 2 === 0 ? -3 : 3,
              scale: 0.94,
            }}
            whileInView={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 210, damping: 22 }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, 'work');
