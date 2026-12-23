import React, { useState, useEffect, useRef } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Code,
  Check,
  Copy,
  ArrowUpRight,
  Menu,
  X,
  Terminal,
  Award,
  Briefcase,
  Trophy,
  Activity,
} from 'lucide-react';
import { profile, navLinks } from '../constants';

const FOCUS_MODES = [
  {
    id: 'fullstack',
    label: 'Full Stack',
    code: 'mode: "full-stack"',
    bio: 'Building responsive React.js UIs, theming systems, and clean RESTful backends that cut manual workflows and ship reliably.',
    metric: { label: 'Focus', value: 'React + FastAPI' },
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'FastAPI', 'JWT Auth'],
  },
  {
    id: 'ai',
    label: 'AI & RAG',
    code: 'mode: "ai-rag"',
    bio: 'Designing hybrid retrieval engines combining Qdrant vector search, BM25, RRF reranking, and multimodal vision indexing.',
    metric: { label: 'Pipeline', value: 'BM25 + Qdrant + RRF' },
    stack: ['Qdrant', 'BM25 + RRF', 'LangChain', 'Gemini Vision', 'SSE Streaming'],
  },
  {
    id: 'backend',
    label: 'Backend',
    code: 'mode: "distributed"',
    bio: 'Engineering resilient async pipelines with Redis, BullMQ, multi-provider LLM fallback, PostgreSQL, and audit logging.',
    metric: { label: 'Runtime', value: 'BullMQ + Redis' },
    stack: ['PostgreSQL', 'Redis', 'BullMQ', 'Python', 'Vercel & Render'],
  },
];

const CHAT_LINES = [
  { text: "Hey! I'm Ritik 👋", mood: 'wave' },
  { text: 'Shipping RAG & full-stack apps', mood: 'happy' },
  { text: 'VIT CSE • 9.36 CGPA', mood: 'wink' },
  { text: 'Ask me about BullMQ & Qdrant!', mood: 'focus' },
  { text: 'Click tabs to inspect my stack', mood: 'happy' },
];

const TRACE_LOGS = [
  { status: '200 OK', fn: 'qdrant.hybrid_search(bm25+rrf)', ms: '18ms', color: '#72c219' },
  { status: 'DONE', fn: 'bullmq.review_job -> fallback.ok', ms: '41ms', color: '#c2ef4e' },
  { status: '201', fn: 'osdag.excel_schema_map()', ms: '12ms', color: '#72c219' },
  { status: 'LIVE', fn: 'sse.stream_tokens(ttft)', ms: '95ms', color: '#fd44b0' },
];

const Hero2 = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [activeMode, setActiveMode] = useState(FOCUS_MODES[0]);
  const [chatIndex, setChatIndex] = useState(0);
  const [traceStep, setTraceStep] = useState(0);
  const [isBooping, setIsBooping] = useState(false);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const traceTimer = setInterval(() => {
      setTraceStep((prev) => (prev + 1) % TRACE_LOGS.length);
    }, 2600);
    return () => clearInterval(traceTimer);
  }, []);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setMouse({
        x: Math.max(-1, Math.min(1, x)),
        y: Math.max(-1, Math.min(1, y)),
      });
    };

    const handleScroll = () => setScrolled(window.scrollY > 24);

    if (hasFinePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (hasFinePointer) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleCharacterClick = () => {
    setChatIndex((prev) => (prev + 1) % CHAT_LINES.length);
    setIsBooping(true);
    setTimeout(() => setIsBooping(false), 420);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const currentChat = CHAT_LINES[chatIndex];

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen overflow-hidden bg-[#07060b] text-[#f4f2ff] selection:bg-[#7553ff] selection:text-white"
    >
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes heroBlink {
          0%, 92%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.08); }
        }
        @keyframes heroWave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-14deg); }
          55% { transform: rotate(10deg); }
          80% { transform: rotate(-6deg); }
        }
        @keyframes heroBoop {
          0% { transform: scale(1); }
          35% { transform: scale(0.95) rotate(-2deg); }
          70% { transform: scale(1.04) rotate(1.5deg); }
          100% { transform: scale(1); }
        }
        @keyframes heroMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .hero-float {
          animation: heroFloat 5s ease-in-out infinite;
        }
        .hero-blink {
          transform-box: fill-box;
          transform-origin: center;
          animation: heroBlink 4.6s infinite;
        }
        .hero-wave {
          transform-box: fill-box;
          transform-origin: 80% 85%;
          animation: heroWave 2.4s ease-in-out infinite;
        }
        .hero-boop {
          animation: heroBoop 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .hero-marquee {
          animation: heroMarquee 32s linear infinite;
        }
        .hero-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Sentry-inspired crisp architectural grid + subtle deep violet glow */}
      <div className="sentry-grid-bg absolute inset-0 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(760px circle at 50% -10%, rgba(117, 83, 255, 0.22), transparent 62%), radial-gradient(520px circle at 84% 56%, rgba(255, 69, 168, 0.08), transparent 60%)',
        }}
      />

      {/* --- SENTRY-STYLE FLOATING ROUNDED HEADER --- */}
      <header className="fixed top-4 sm:top-5 left-0 right-0 z-50 px-4 sm:px-8 pointer-events-none">
        <nav
          className={`pointer-events-auto max-w-7xl mx-auto px-6 sm:px-8 h-[72px] rounded-2xl border flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? 'bg-[#0c0a14]/95 backdrop-blur-xl border-[#6a5fc1]/50 shadow-2xl shadow-black/60'
              : 'bg-[#0e0b16]/85 backdrop-blur-md border-[#362d59]'
          }`}
        >
          <a
            href="#"
            className="flex items-center gap-2.5 text-white font-bold tracking-tight text-lg"
          >
            <span className="w-7 h-7 rounded-lg bg-[#7553ff] flex items-center justify-center shadow-lg shadow-violet-600/30">
              <Terminal className="w-4 h-4 text-white" />
            </span>
            <span>
              ritik<span className="text-violet-400">.dev</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-[13px] font-medium text-[#a19db8] hover:text-white transition-colors"
              >
                {link.title}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              className="hidden lg:inline-flex text-[12px] mono-font text-[#a19db8] hover:text-white px-3 py-1.5 rounded-lg transition-colors"
            >
              {profile.email}
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#7553ff] hover:bg-[#8b6bff] text-white text-[13px] font-semibold transition-colors shadow-lg shadow-violet-700/25"
            >
              Get in Touch
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-gray-200 hover:text-white"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="pointer-events-auto md:hidden max-w-7xl mx-auto mt-2 rounded-2xl border border-[#362d59] bg-[#0e0b16]/98 backdrop-blur-xl px-5 py-4 flex flex-col gap-1.5 shadow-2xl shadow-black/60">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-gray-200 hover:bg-violet-500/15 hover:text-violet-300 transition-colors"
              >
                {link.title}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* --- MAIN HERO CONTENT --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-32 sm:pt-36 pb-24 min-h-screen flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h1 className="text-[2.6rem] sm:text-[3.8rem] lg:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.04] text-white">
              Ship clean code.{' '}
              <span className="block text-[#c2ef4e]">
                Build AI that works.
              </span>
            </h1>

            <p className="mt-5 text-[16px] sm:text-[18px] text-[#a19db8] max-w-xl leading-relaxed">
              I&apos;m <span className="text-white font-semibold">Ritik Kumar</span> — a Full
              Stack &amp; AI/RAG developer crafting fast React interfaces, hybrid retrieval
              pipelines, and distributed backends.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="sentry-btn-lime inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold"
              >
                Explore Projects
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#130f1e] border border-[#362d59] hover:border-[#6a5fc1] text-sm font-medium text-[#ececf1] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#c2ef4e]" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#fd44b0]" />
                    {profile.email}
                  </>
                )}
              </button>
            </div>

            {/* Clean Mode Inspector Panel */}
            <div className="mt-9 w-full max-w-lg rounded-xl glossy-card border border-[#362d59] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#362d59]">
                {FOCUS_MODES.map((mode) => {
                  const active = activeMode.id === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveMode(mode)}
                      className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors ${
                        active
                          ? 'bg-[#c2ef4e] text-[#09070d]'
                          : 'text-[#a19db8] hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <div className="p-5">
                <p className="text-[14px] text-[#d6d2ee] leading-relaxed">
                  {activeMode.bio}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeMode.stack.map((item) => (
                    <span
                      key={item}
                      className="mono-font text-[11px] text-[#cfcfdb] bg-[#09070d] border border-[#362d59] px-2.5 py-1 rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
              <SocialLink href={profile.links.github} label="GitHub" icon={<Github size={16} />} />
              <SocialLink href={profile.links.linkedin} label="LinkedIn" icon={<Linkedin size={16} />} />
              <SocialLink href={profile.links.leetcode} label="LeetCode" icon={<Code size={16} />} />
              <SocialLink href={`mailto:${profile.email}`} label="Email" icon={<Mail size={16} />} />
            </div>
          </div>

          {/* RIGHT COLUMN: SENTRY-STYLED INTERACTIVE CHARACTER CONSOLE */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              onClick={handleCharacterClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleCharacterClick();
              }}
              aria-label="Click Ritik's cartoon character to interact"
              className="w-full max-w-[390px] rounded-2xl bg-[#0c0a14] border border-violet-400/25 shadow-[0_0_0_1px_rgba(117,83,255,0.12),0_32px_90px_-24px_rgba(117,83,255,0.35)] overflow-hidden cursor-pointer select-none transition-transform duration-300"
              style={{
                transform: `perspective(1000px) rotateY(${mouse.x * 5}deg) rotateX(${mouse.y * -4}deg)`,
              }}
            >
              {/* Window Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#120f1f] border-b border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff45a8]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#fbbf24]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#34d399]" />
                  <span className="ml-2 mono-font text-[11px] text-[#9e9ab5]">
                    ritik.avatar.tsx
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 mono-font text-[10px] text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE
                </span>
              </div>

              {/* Character Stage */}
              <div className="relative px-4 pt-5 pb-2 flex flex-col items-center sentry-grid-bg">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(280px circle at 50% 60%, rgba(117, 83, 255, 0.24), transparent 70%)',
                  }}
                />

                {/* Speech Bubble */}
                <div className="relative z-10 mb-1 px-3.5 py-2 rounded-xl bg-[#f4f2ff] text-[#0b0914] text-[13px] font-semibold shadow-lg">
                  {currentChat.text}
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#f4f2ff] rotate-45 rounded-[2px]" />
                </div>

                {/* Cartoon Character */}
                <div
                  className={`relative z-10 w-[250px] sm:w-[270px] h-[270px] sm:h-[290px] hero-float ${
                    isBooping ? 'hero-boop' : ''
                  }`}
                >
                  <RitikCartoonCharacter
                    lookX={mouse.x}
                    lookY={mouse.y}
                    mood={currentChat.mood}
                  />
                </div>
              </div>

              {/* Live Sentry-style Execution Trace Bar */}
              <div className="border-t border-[#362d59] bg-[#09070d] px-3.5 py-2 overflow-hidden">
                <div
                  key={traceStep}
                  className="sentry-trace-line flex items-center justify-between gap-2 mono-font text-[10.5px]"
                >
                  <span className="truncate flex items-center gap-2">
                    <span
                      className="font-semibold px-1.5 py-0.5 rounded bg-white/[0.06]"
                      style={{ color: TRACE_LOGS[traceStep].color }}
                    >
                      {TRACE_LOGS[traceStep].status}
                    </span>
                    <span className="text-[#cfcfdb] truncate">{TRACE_LOGS[traceStep].fn}</span>
                  </span>
                  <span className="text-[#8a86a4] shrink-0">{TRACE_LOGS[traceStep].ms}</span>
                </div>
              </div>

              {/* Bottom Telemetry Strip */}
              <div className="grid grid-cols-3 divide-x divide-[#362d59] border-t border-[#362d59] bg-[#130f1e] text-center">
                <MiniStat icon={<Briefcase className="w-3.5 h-3.5 text-violet-400" />} label="Role" value="Osdag Intern" />
                <MiniStat icon={<Award className="w-3.5 h-3.5 text-amber-400" />} label="Cert" value="OCI Arch." />
                <MiniStat icon={<Trophy className="w-3.5 h-3.5 text-pink-400" />} label="Award" value="IITM 2nd" />
              </div>
            </div>

            <p className="mt-3 mono-font text-[11px] text-[#8f8aa8]">
              click character to cycle expressions &bull; move mouse to look
            </p>
          </div>
        </div>
      </div>

      {/* --- BOTTOM HAIRLINE STACK MARQUEE --- */}
      <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-violet-400/15 bg-[#07060b]/90 backdrop-blur-md py-3.5 overflow-hidden">
        <a href="#tech" className="block" aria-label="Jump to Skills section">
          <div className="flex w-[200%] hero-marquee">
            <StackStrip />
            <StackStrip />
          </div>
        </a>
      </div>
    </section>
  );
};

const MiniStat = ({ icon, label, value }) => (
  <div className="py-2.5 px-2 flex flex-col items-center gap-0.5">
    <div className="flex items-center gap-1 mono-font text-[10px] uppercase tracking-wider text-[#8f8aa8]">
      {icon}
      <span>{label}</span>
    </div>
    <span className="text-[11.5px] font-semibold text-white whitespace-nowrap">{value}</span>
  </div>
);

const SocialLink = ({ href, label, icon }) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel={href.startsWith('http') ? 'noreferrer' : undefined}
    aria-label={label}
    title={label}
    className="w-9 h-9 rounded-lg bg-[#110f1b] border border-white/[0.09] flex items-center justify-center text-[#a19db8] hover:text-white hover:border-violet-400/45 transition-colors"
  >
    {icon}
  </a>
);

const StackStrip = () => {
  const items = [
    'React.js',
    'FastAPI',
    'Node.js',
    'Qdrant',
    'BM25 + RRF',
    'PostgreSQL',
    'Redis',
    'BullMQ',
    'LangChain',
    'Python',
    'Java',
    'Tailwind CSS',
    'Vercel & Render',
  ];
  return (
    <div className="flex items-center justify-around min-w-full gap-10 px-6">
      {items.map((tech) => (
        <span
          key={tech}
          className="mono-font text-[12px] text-[#8f8aa8] hover:text-violet-300 transition-colors whitespace-nowrap flex items-center gap-2.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#7553ff]" />
          {tech}
        </span>
      ))}
    </div>
  );
};

/* --- NEW STYLIZED EDITORIAL DEVELOPER AVATAR (Headphones Around Neck, Varsity Tech Jacket, Solid Sentry Colors) --- */
const RitikCartoonCharacter = ({ lookX = 0, lookY = 0, mood = 'wave' }) => {
  const px = lookX * 4;
  const py = lookY * 3;

  const isWinking = mood === 'wink';
  const isFocused = mood === 'focus';

  return (
    <svg
      viewBox="0 0 320 320"
      className="w-full h-full drop-shadow-[0_22px_34px_rgba(0,0,0,0.65)]"
      fill="none"
    >
      <defs>
        <clipPath id="v2BadgeClip">
          <circle cx="160" cy="160" r="138" />
        </clipPath>
      </defs>

      {/* Outer crisp sticker ring (flat solid colors, zero gradients) */}
      <circle cx="160" cy="160" r="142" fill="#0e0b16" stroke="#c2ef4e" strokeWidth="4" />
      {/* Subtle geometric backdrop shapes inside badge */}
      <g clipPath="url(#v2BadgeClip)">
        <rect x="18" y="18" width="284" height="284" fill="#161224" />
        <circle cx="242" cy="84" r="64" fill="#7553ff" opacity="0.22" />
        <circle cx="72" cy="238" r="52" fill="#fd44b0" opacity="0.18" />
        {/* Crisp architectural diagonal line accent */}
        <path d="M20 218 L300 94" stroke="#362d59" strokeWidth="2" />
        <path d="M20 232 L300 108" stroke="#362d59" strokeWidth="1.2" opacity="0.6" />

        {/* --- SHOULDERS & TECH JACKET (No gradients, clean cel-shaded flat blocks) --- */}
        <path
          d="M52 320 C58 242, 98 220, 160 220 C222 220, 262 242, 268 320 Z"
          fill="#241f36"
          stroke="#09070d"
          strokeWidth="4"
        />
        {/* Jacket sleeves (contrast solid charcoal) */}
        <path
          d="M52 320 C58 258, 80 234, 108 226 L112 320 Z"
          fill="#1b1629"
          stroke="#09070d"
          strokeWidth="3.5"
        />
        <path
          d="M268 320 C262 258, 240 234, 212 226 L208 320 Z"
          fill="#1b1629"
          stroke="#09070d"
          strokeWidth="3.5"
        />
        {/* Electric Lime Varsity Shoulder Stripes */}
        <path d="M100 230 L76 312" stroke="#c2ef4e" strokeWidth="5" strokeLinecap="round" />
        <path d="M220 230 L244 312" stroke="#c2ef4e" strokeWidth="5" strokeLinecap="round" />

        {/* Inner Crewneck Tee */}
        <path
          d="M126 222 Q160 248 194 222 L198 320 L122 320 Z"
          fill="#f4f2ff"
          stroke="#09070d"
          strokeWidth="3"
        />
        {/* Subtle graphic tee bar */}
        <rect x="142" y="274" width="36" height="8" rx="4" fill="#fd44b0" />
        <rect x="148" y="288" width="24" height="6" rx="3" fill="#7553ff" />

        {/* Jacket Zipper & Hot Pink Pin Badge */}
        <circle cx="204" cy="256" r="10" fill="#fd44b0" stroke="#09070d" strokeWidth="2.5" />
        <path d="M200 256 L203 259 L208 253" stroke="#09070d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* --- NECK --- */}
        <rect x="139" y="182" width="42" height="44" rx="14" fill="#d99e70" stroke="#09070d" strokeWidth="3.5" />
        {/* Crisp cel-shadow under jaw */}
        <path d="M139 194 Q160 212 181 194 L181 182 L139 182 Z" fill="#b87c50" />

        {/* --- SLEEK HEADPHONES RESTING AROUND NECK --- */}
        <g>
          {/* Neck band */}
          <path
            d="M114 218 Q160 246 206 218"
            stroke="#09070d"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M114 218 Q160 246 206 218"
            stroke="#f4f2ff"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          {/* Left resting cup */}
          <rect
            x="104"
            y="206"
            width="28"
            height="36"
            rx="11"
            fill="#f4f2ff"
            stroke="#09070d"
            strokeWidth="3.2"
            transform="rotate(-24 118 224)"
          />
          <rect
            x="118"
            y="212"
            width="8"
            height="24"
            rx="4"
            fill="#c2ef4e"
            transform="rotate(-24 122 224)"
          />
          {/* Right resting cup */}
          <rect
            x="188"
            y="206"
            width="28"
            height="36"
            rx="11"
            fill="#f4f2ff"
            stroke="#09070d"
            strokeWidth="3.2"
            transform="rotate(24 202 224)"
          />
          <rect
            x="194"
            y="212"
            width="8"
            height="24"
            rx="4"
            fill="#c2ef4e"
            transform="rotate(24 198 224)"
          />
        </g>

        {/* --- BACK HAIR SILHOUETTE --- */}
        <path
          d="M92 138 C86 78, 128 46, 166 46 C206 46, 236 74, 232 134 L218 164 L104 164 Z"
          fill="#171314"
          stroke="#09070d"
          strokeWidth="3.2"
        />

        {/* --- EARS --- */}
        <circle cx="99" cy="138" r="14" fill="#e6ae80" stroke="#09070d" strokeWidth="3.2" />
        <path d="M97 132 Q93 138 99 144" stroke="#b5794d" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="221" cy="138" r="14" fill="#d99e70" stroke="#09070d" strokeWidth="3.2" />

        {/* --- HEAD (Modern angular-rounded editorial jawline) --- */}
        <path
          d="M104 126 C104 72, 216 72, 216 126 L213 152 C210 182, 188 198, 160 198 C132 198, 110 182, 107 152 Z"
          fill="#ebb78a"
          stroke="#09070d"
          strokeWidth="3.5"
        />
        {/* Crisp flat side-shadow cel shape on right cheek */}
        <path
          d="M188 86 C206 96, 215 112, 215 128 L212 152 C209 178, 192 194, 168 197 C184 188, 196 172, 198 148 L199 114 Z"
          fill="#d99e70"
          opacity="0.55"
        />

        {/* --- SUBTLE STYLIZED EYEBROWS --- */}
        <path
          d={isFocused ? 'M122 117 L148 119' : 'M120 118 Q134 109 149 116'}
          stroke="#171314"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path
          d={isFocused ? 'M172 119 L198 117' : 'M171 116 Q186 109 200 118'}
          stroke="#171314"
          strokeWidth="5.2"
          strokeLinecap="round"
        />

        {/* --- EYES (Clean editorial almond shape + cursor tracking) --- */}
        <g className={isWinking ? '' : 'hero-blink'}>
          {/* Left Eye */}
          <rect
            x="124"
            y="128"
            width="23"
            height="20"
            rx="10"
            fill="#ffffff"
            stroke="#09070d"
            strokeWidth="2.8"
          />
          <circle cx={136 + px} cy={138 + py} r="5.6" fill="#171314" />
          <circle cx={133.5 + px * 0.7} cy={135.5 + py * 0.7} r="2" fill="#ffffff" />

          {/* Right Eye */}
          {isWinking ? (
            <path
              d="M173 139 Q185 128 197 139"
              stroke="#09070d"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          ) : (
            <>
              <rect
                x="173"
                y="128"
                width="23"
                height="20"
                rx="10"
                fill="#ffffff"
                stroke="#09070d"
                strokeWidth="2.8"
              />
              <circle cx={185 + px} cy={138 + py} r="5.6" fill="#171314" />
              <circle cx={182.5 + px * 0.7} cy={135.5 + py * 0.7} r="2" fill="#ffffff" />
            </>
          )}
        </g>

        {/* Sleek Rectangular Developer Shades on Focus Mood */}
        {isFocused && (
          <g>
            <rect x="116" y="123" width="38" height="28" rx="6" fill="#09070d" fillOpacity="0.82" stroke="#c2ef4e" strokeWidth="2.6" />
            <rect x="166" y="123" width="38" height="28" rx="6" fill="#09070d" fillOpacity="0.82" stroke="#c2ef4e" strokeWidth="2.6" />
            <path d="M154 136 L166 136" stroke="#c2ef4e" strokeWidth="3" />
            <path d="M123 144 L134 130" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />
            <path d="M173 144 L184 130" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />
          </g>
        )}

        {/* --- NOSE --- */}
        <path
          d="M159 144 L165 156 L156 159"
          stroke="#b07246"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* --- CONFIDENT SMIRK / SMILE --- */}
        {mood === 'wave' || mood === 'wink' ? (
          <path
            d="M144 174 Q162 184 182 170"
            stroke="#09070d"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M146 173 Q160 183 176 172"
            stroke="#09070d"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        )}
        {/* Minimalist cheek blush dots */}
        <circle cx="122" cy="158" r="5" fill="#fd44b0" opacity="0.28" />
        <circle cx="198" cy="158" r="5" fill="#fd44b0" opacity="0.28" />

        {/* --- BOLD STYLIZED SWEPT HAIR --- */}
        <path
          d="M96 126 C92 78, 128 48, 174 52 C214 56, 232 82, 224 124 L212 106 L194 94 L166 102 L144 86 L124 106 L108 102 Z"
          fill="#221c1e"
          stroke="#09070d"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* Crisp stylized hair highlight block */}
        <path
          d="M126 70 Q156 56 190 66"
          stroke="#4c4347"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M144 84 L162 72"
          stroke="#c2ef4e"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.35"
        />
      </g>

      {/* Tiny floating corner spark accent on badge rim */}
      <circle cx="268" cy="66" r="7" fill="#fd44b0" stroke="#09070d" strokeWidth="2.5" />
      <circle cx="54" cy="248" r="6" fill="#38bdf8" stroke="#09070d" strokeWidth="2.5" />
    </svg>
  );
};

export default Hero2;
