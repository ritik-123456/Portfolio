import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

const SECTIONS = [
  { id: 'hero', thought: "Hey! Scroll down to know me", color: '#c2ef4e' },
  { id: 'about', thought: "You're seeing my overview section", color: '#38bdf8' },
  { id: 'experience', thought: "You're seeing my experience section", color: '#a78bfa' },
  { id: 'tech', thought: "You're seeing my skills section", color: '#fbbf24' },
  { id: 'work', thought: "You're seeing my projects section", color: '#fd44b0' },
  { id: 'education', thought: "You're seeing my education section", color: '#34d399' },
  { id: 'contact', thought: "You're seeing my contact section", color: '#c2ef4e' },
];

const ChibiFace = ({ color }) => (
  <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
    <rect width="80" height="80" fill="#161224" />
    <circle cx="62" cy="18" r="14" fill={color} opacity="0.18" />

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

    <path
      d="M15 38 C15 12, 65 12, 65 38"
      stroke="#f4f2ff"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <rect x="9" y="30" width="12" height="20" rx="6" fill={color} stroke="#09070d" strokeWidth="2.5" />
    <rect x="59" y="30" width="12" height="20" rx="6" fill={color} stroke="#09070d" strokeWidth="2.5" />

    <ellipse cx="40" cy="39" rx="22" ry="19" fill="#ffd1a9" stroke="#09070d" strokeWidth="3" />

    <path
      d="M17 36 C16 17, 29 12, 42 13 C55 14, 64 21, 63 36 C58 28, 52 26, 46 28 C44 21, 35 22, 30 29 C25 25, 20 29, 17 36 Z"
      fill="#221c1e"
      stroke="#09070d"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path d="M39 14 Q45 4 50 11" stroke="#221c1e" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M39 14 Q45 4 50 11" stroke="#09070d" strokeWidth="1.5" strokeLinecap="round" />

    <ellipse cx="31" cy="39" rx="5.5" ry="6.2" fill="#ffffff" stroke="#09070d" strokeWidth="2.2" />
    <circle cx="31.8" cy="39.5" r="3.4" fill="#09070d" />
    <circle cx="30.2" cy="37.4" r="1.5" fill="#ffffff" />
    <circle cx="33" cy="41.2" r="0.8" fill="#ffffff" />

    <ellipse cx="49" cy="39" rx="5.5" ry="6.2" fill="#ffffff" stroke="#09070d" strokeWidth="2.2" />
    <circle cx="49.8" cy="39.5" r="3.4" fill="#09070d" />
    <circle cx="48.2" cy="37.4" r="1.5" fill="#ffffff" />
    <circle cx="51" cy="41.2" r="0.8" fill="#ffffff" />

    <ellipse cx="23.5" cy="45" rx="4.2" ry="2.4" fill="#fd44b0" opacity="0.5" />
    <ellipse cx="56.5" cy="45" rx="4.2" ry="2.4" fill="#fd44b0" opacity="0.5" />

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
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const typingTimerRef = useRef(null);
  const hideTimerRef = useRef(null);

  const mouseX = useMotionValue(-240);
  const mouseY = useMotionValue(-240);

  const x = useSpring(mouseX, { stiffness: 210, damping: 24, mass: 0.45 });
  const y = useSpring(mouseY, { stiffness: 210, damping: 24, mass: 0.45 });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Type out the section message, pause briefly, then hide until next section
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
        }, 1450);
      }
    };

    typingTimerRef.current = setTimeout(typeNext, 70);

    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [active.id, active.thought, hasMoved, isMobile]);

  // Zero-jank IntersectionObserver section tracking (no scroll layout thrashing!)
  useEffect(() => {
    const sectionEls = SECTIONS.slice(1)
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          const match = SECTIONS.find((s) => s.id === id);
          if (match) {
            setActive((prev) => (prev.id === match.id ? prev : match));
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0,
      }
    );

    sectionEls.forEach((el) => observer.observe(el));

    // Also handle returning to very top hero smoothly
    const onScrollTop = () => {
      if (window.scrollY < 160) {
        setActive((prev) => (prev.id === 'hero' ? prev : SECTIONS[0]));
      }
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, []);

  // Desktop-only mouse follow listener
  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e) => {
      setHasMoved(true);
      mouseX.set(e.clientX + 18);
      mouseY.set(e.clientY + 14);
      setFlipLeft(e.clientX > window.innerWidth - 300);
    };

    const handleMouseLeave = () => setHasMoved(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isMobile, mouseX, mouseY]);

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
      <div className="fixed bottom-5 right-4 z-[999] flex items-end justify-end gap-2 select-none max-w-[calc(100vw-24px)]">
        <AnimatePresence>
          {showBubble && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="flex items-center gap-1.5 mb-2 max-w-[calc(100vw-92px)]"
            >
              <div
                className="px-3 py-1.5 rounded-full bg-[#130f1e] border-2 text-[11px] font-semibold text-white whitespace-nowrap truncate shadow-lg shadow-black/80 flex items-center"
                style={{ borderColor: active.color }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 shrink-0"
                  style={{ backgroundColor: active.color }}
                />
                <span className="mono-font truncate">{typedText}</span>
                <span
                  className="inline-block w-[2px] h-3 ml-1 shrink-0"
                  style={{ backgroundColor: active.color }}
                />
              </div>
              <span
                className="w-2 h-2 rounded-full bg-[#130f1e] border-[1.6px] shrink-0"
                style={{ borderColor: active.color }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={handleMobileTap}
          aria-label={active.thought}
          className="w-12 h-12 rounded-full bg-[#130f1e] border-[2.5px] shadow-xl shadow-black/85 overflow-hidden shrink-0 flex items-center justify-center active:scale-95 transition-transform"
          style={{ borderColor: active.color }}
        >
          <ChibiFace color={active.color} />
        </button>
      </div>
    );
  }

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0 }}
      animate={{ opacity: hasMoved ? 1 : 0 }}
      transition={{ duration: 0.18 }}
      className="flex fixed top-0 left-0 z-[999] items-start pointer-events-none select-none"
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
              transition={{ duration: 0.22, ease: 'easeOut' }}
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
