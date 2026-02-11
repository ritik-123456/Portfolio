import React from 'react'
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component'
import { motion } from 'framer-motion'
import 'react-vertical-timeline-component/style.min.css'

import { styles } from '../styles'
import { experiences } from '../constants'
import { SectionWrapper } from '../hoc'
import { textVariant } from '../utils/motion'


// const ExperienceCard = ({experience})=>(
//   <VerticalTimelineElement
//     className='vertical-timeline-element-work'
//     contentStyle={{background:'#1d1836',color:'#fff'}}
//     contentArrowStyle={{borderRight:'7px solid #232631'}}
//     // date={experience.date}
//     iconStyle={{background:experience.iconBg}}
//     icon={
//       <div className='flex justify-center items-center w-full h-full'>
//         <img src={experience.icon} 
//         alt=""
//         className='w-[60%] h-[60%]
//         object-contain '/>
//       </div>
//     }
//   >
//     <div>
//       <h3 className='text-white text-[24px]
//       font-bold'>{experience.title}</h3>
//       <div className='mt-3 flex flex-row gap-7'>
//         <img src={experience.pythoni} className='w-[10%] h-[10%]'/>
//         <img src={experience.cppi} className='w-[10%] h-[10%]'/>
//         <img src={experience.sqli} className='w-[10%] h-[10%]'/>
//         <img src={experience.javai} className='w-[10%] h-[10%]'/>
//         <img src={experience.javascripti} className='w-[10%] h-[10%]'/>
//       </div>
//     </div>

//     {/* <ul className='mt-5 list-disc ml-5 space-y-2'>
//       {experience.points.map((point,index)=>(
//         <li
//        key={`experience-point-${index}`}
//        className="text-white-100 text-[14px] 
//        pl-1 tracking-wider">
//         {point}
//        </li>
//       ))}
//     </ul> */}
//   </VerticalTimelineElement>
// )

const ExperienceCard = ({ experience }) => {
  // Extract skill icons dynamically (exclude title and main icon)
  const skillIcons = Object.entries(experience).filter(
    ([key]) => key !== "title" && key !== "icon"
  );

  return (
    <VerticalTimelineElement
      className="vertical-timeline-element-work"
      contentStyle={{
        background: "#1d1836",
        color: "#fff",
        borderRadius: "12px",
      }}
      contentArrowStyle={{ borderRight: "7px solid #232631" }}
      iconStyle={{ background: "#232631" }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
          <img
            src={experience.icon}
            alt={experience.title}
            className="w-[60%] h-[60%] object-contain"
          />
        </div>
      }
    >
      {/* Title */}
      <h3 className="text-white text-[22px] font-bold">
        {experience.title}
      </h3>

      {/* Skill Icons */}
      <div className="mt-4 flex flex-wrap gap-6">
        {skillIcons.map(([key, icon]) => (
          <div
            key={key}
            className="w-10 h-10 flex items-center justify-center"
          >
            <img
              src={icon}
              alt={key}
              className="w-full h-full object-contain"
            />
          </div>
        ))}
      </div>
    </VerticalTimelineElement>
  );
};


const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>What I have done so far</p>
        <h2 className={`${styles.sectionHeadText} text-center`}>Skills & technologies</h2>
      </motion.div>

      <div className="mt-20 flex flex-col">
        <VerticalTimeline >
          {experiences.map((experience, index) => (
            <ExperienceCard key={`experience-${index}`} experience={experience} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  )
}

export default SectionWrapper(Experience, "experience");

