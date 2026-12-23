import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

const SECTIONS = [
  { id: 'hero', thought: "Hey! Let's scroll down!", color: '#c2ef4e' },
  { id: 'about', thought: "You're at Overview section!", color: '#38bdf8' },
  { id: 'experience', thought: "You're at Experience section!", color: '#a78bfa' },
  { id: 'tech', thought: "You're at Skills section!", color: '#fbbf24' },
  { id: 'work', thought: "You're at Projects section!", color: '#fd44b0' },
  { id: 'education', thought: "You're at Education section!", color: '#34d399' },
  { id: 'contact', thought: "You're at Contact section!", color: '#c2ef4e' },
];

const ChibiFace = ({ color }) => (
  <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
    <rect width="80" height="80" fill="#161224" />
    <circle cx="62" cy="18" r="14" fill={color} opacity="0.18" />

    {/* Little Chibi Hoodie Shoulders */}
    <path
      d="M16 80 C18 60, 28 54, 40 54 C52 54, 62 60, 64 80 Z"
      fill={color}
      stroke="#09070d"
      strokeWidth="3"
    />
    <path
      d="M32 56 Q40 65 48 56 L49 80 L31 80 Z"
      fill="#f4f2ff"
      stroke="#09070d"
      strokeWidth="2"
    />

    {/* Chunky Headphone Band */}
    <path
      d="M15 38 C15 12, 65 12, 65 38"
      stroke="#f4f2ff"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <rect x="9" y="30" width="12" height="20" rx="6" fill={color} stroke="#09070d" strokeWidth="2.5" />
    <rect x="59" y="30" width="12" height="20" rx="6" fill={color} stroke="#09070d" strokeWidth="2.5" />

    {/* Big Chibi Round Face */}
    <ellipse cx="40" cy="39" rx="22" ry="19" fill="#ffd1a9" stroke="#09070d" strokeWidth="3" />

    {/* Fluffy Cartoon Hair with Cute Tuft/Cowlick */}
    <path
      d="M17 36 C16 17, 29 12, 42 13 C55 14, 64 21, 63 36 C58 28, 52 26, 46 28 C44 21, 35 22, 30 29 C25 25, 20 29, 17 36 Z"
      fill="#221c1e"
      stroke="#09070d"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path d="M39 14 Q45 4 50 11" stroke="#221c1e" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M39 14 Q45 4 50 11" stroke="#09070d" strokeWidth="1.5" strokeLinecap="round" />

    {/* Big Glossy Cartoon Eyes */}
    <ellipse cx="31" cy="39" rx="5.5" ry="6.2" fill="#ffffff" stroke="#09070d" strokeWidth="2.2" />
    <circle cx="31.8" cy="39.5" r="3.4" fill="#09070d" />
    <circle cx="30.2" cy="37.4" r="1.5" fill="#ffffff" />
    <circle cx="33" cy="41.2" r="0.8" fill="#ffffff" />

    <ellipse cx="49" cy="39" rx="5.5" ry="6.2" fill="#ffffff" stroke="#09070d" strokeWidth="2.2" />
    <circle cx="49.8" cy="39.5" r="3.4" fill="#09070d" />
    <circle cx="48.2" cy="37.4" r="1.5" fill="#ffffff" />
    <circle cx="51" cy="41.2" r="0.8" fill="#ffffff" />

    {/* Cute Rosy Cartoon Cheeks */}
    <ellipse cx="23.5" cy="45" rx="4.2" ry="2.4" fill="#fd44b0" opacity="0.5" />
    <ellipse cx="56.5" cy="45" rx="4.2" ry="2.4" fill="#fd44b0" opacity="0.5" />

    {/* Happy Open Cartoon Smile */}
    <path
      d="M34 47 Q40 54.5 46 47 Z"
      fill="#7f1d2d"
      stroke="#09070d"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M36 47.8 Q40 50 44 47.8" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const ScrollGuideAvatar = () => {
  const [active, setActive] = useState(SECTIONS[0]);
  const [typedText, setTypedText] = useState('');
  const [showBubble, setShowBubble] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [flipLeft, setFlipLeft] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [typeKey, setTypeKey] = useState(0);
  const typingTimerRef = useRef(null);
  const hideTimerRef = useRef(null);

  const mouseX = useMotionValue(-240);
  const mouseY = useMotionValue(-240);

  const x = useSpring(mouseX, { stiffness: 210, damping: 22, mass: 0.45 });
  const y = useSpring(mouseY, { stiffness: 210, damping: 22, mass: 0.45 });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Type out the section message, pause briefly, then hide bubble until next section
  // On mobile, trigger immediately without waiting for mouse movement
  useEffect(() => {
    if (!isMobile && !hasMoved) return;

    const fullText = active.thought;
    let index = 0;
    setTypedText('');
    setShowBubble(true);

    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);

    const typeNext = () => {
      index += 1;
      setTypedText(fullText.slice(0, index));
      if (index < fullText.length) {
        typingTimerRef.current = setTimeout(typeNext, 42);
      } else {
        hideTimerRef.current = setTimeout(() => {
          setShowBubble(false);
        }, 1500);
      }
    };

    typingTimerRef.current = setTimeout(typeNext, 90);

    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [active.id, active.thought, hasMoved, isMobile, typeKey]);

  useEffect(() => {
    const updateSection = () => {
      const triggerY = window.innerHeight * 0.48;
      let current = SECTIONS[0];

      for (let i = 1; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = SECTIONS[i];
        }
      }

      setActive((prev) => {
        if (prev.id === current.id) return prev;
        setTypeKey((k) => k + 1);
        return current;
      });
    };

    const handleMouseMove = (e) => {
      setHasMoved(true);
      mouseX.set(e.clientX + 18);
      mouseY.set(e.clientY + 14);
      setFlipLeft(e.clientX > window.innerWidth - 310);
      updateSection();
    };

    const handleMouseLeave = () => {
      setHasMoved(false);
    };

    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  const handleMobileTap = () => {
    const idx = SECTIONS.findIndex((s) => s.id === active.id);
    if (idx >= SECTIONS.length - 1) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const nextEl = document.getElementById(SECTIONS[idx + 1].id);
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isMobile) {
    return (
      <div className="fixed bottom-4 right-4 z-[100] flex items-end gap-1.5 select-none">
        <AnimatePresence>
          {showBubble && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.85, x: 8 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.88, x: 6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="flex items-center gap-1.5 mb-2"
            >
              <div
                className="px-3 py-1.5 rounded-full bg-[#130f1e]/95 backdrop-blur-md border-2 text-[11px] font-semibold text-white whitespace-nowrap shadow-[0_10px_28px_rgba(0,0,0,0.85)] flex items-center"
                style={{ borderColor: active.color }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 shrink-0"
                  style={{ backgroundColor: active.color }}
                />
                <span className="mono-font">{typedText}</span>
                <span
                  className="inline-block w-[2px] h-3 ml-1 animate-pulse shrink-0"
                  style={{ backgroundColor: active.color }}
                />
              </div>
              <span
                className="w-2 h-2 rounded-full bg-[#130f1e] border-[1.6px]"
                style={{ borderColor: active.color }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={handleMobileTap}
          aria-label={active.thought}
          animate={{ y: [0, -3, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-12 h-12 rounded-full bg-[#130f1e] border-[2.5px] shadow-[0_10px_28px_rgba(0,0,0,0.85)] overflow-hidden shrink-0 flex items-center justify-center active:scale-95"
          style={{ borderColor: active.color }}
        >
          <ChibiFace color={active.color} />
        </motion.button>
      </div>
    );
  }

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0 }}
      animate={{ opacity: hasMoved ? 1 : 0 }}
      transition={{ duration: 0.18 }}
      className="flex fixed top-0 left-0 z-[100] items-start pointer-events-none select-none"
    >
      <div
        className={`flex items-start gap-1.5 ${
          flipLeft ? 'flex-row-reverse -translate-x-full' : 'flex-row'
        }`}
      >
        <motion.div
          animate={{ y: [0, -3, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-12 h-12 rounded-full bg-[#130f1e] border-[2.5px] shadow-[0_10px_28px_rgba(0,0,0,0.85)] overflow-hidden shrink-0 flex items-center justify-center"
          style={{ borderColor: active.color }}
        >
          <ChibiFace color={active.color} />
        </motion.div>

        <AnimatePresence>
          {showBubble && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.85, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: -4 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className={`flex items-start gap-1.5 ${
                flipLeft ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div className={`flex items-end gap-1 mt-3 ${flipLeft ? 'flex-row-reverse' : 'flex-row'}`}>
                <span
                  className="w-2 h-2 rounded-full bg-[#130f1e] border-[1.8px]"
                  style={{ borderColor: active.color }}
                />
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#130f1e] border-[1.8px] -translate-y-1.5"
                  style={{ borderColor: active.color }}
                />
              </div>

              <div
                className="-mt-1 px-3.5 py-2 rounded-[999px] bg-[#130f1e] border-2 text-[12px] font-semibold text-white whitespace-nowrap shadow-[0_10px_28px_rgba(0,0,0,0.85)] flex items-center min-h-[34px]"
                style={{ borderColor: active.color }}
              >
                <span
                  className="inline-block w-2 h-2 rounded-full mr-2 shrink-0"
                  style={{ backgroundColor: active.color }}
                />
                <span className="mono-font text-[11.5px]">{typedText}</span>
                <span
                  className="inline-block w-[2px] h-3.5 ml-1 animate-pulse shrink-0"
                  style={{ backgroundColor: active.color }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ScrollGuideAvatar;
