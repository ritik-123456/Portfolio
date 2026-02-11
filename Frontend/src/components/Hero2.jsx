import React, { useState, useEffect } from 'react';
// import {useNavigate} from 'react-router-dom';
import About from './About';
import Works from './Works';
import Contact from './Contact';

import {
  Github,
  Linkedin,
  Mail,
  Code,
  Terminal,
  Cpu,
  Globe,
  Database,
  Layout,
  Server,
  Smartphone
} from 'lucide-react';

const Hero2 = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  useEffect(() => {
    // Mouse movement handler
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Sequence
    // 1. Start main text move-up animation
    const timer1 = setTimeout(() => {
      setMounted(true);
    }, 500);

    // 2. Show Left Text (after main text settles, approx 1.5s duration)
    const timer2 = setTimeout(() => {
      setShowLeft(true);
    }, 2100);

    // 3. Show Right Cube (after left text appears)
    const timer3 = setTimeout(() => {
      setShowRight(true);
    }, 3200);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#050505] font-sans text-white selection:bg-green-500 selection:text-white flex items-center justify-center">

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes blink {
          0%, 96%, 100% { transform: scaleY(1); }
          98% { transform: scaleY(0.1); }
        }
        @keyframes tumble {
          0% { transform: rotateX(0) rotateY(0) rotateZ(0); }
          100% { transform: rotateX(360deg) rotateY(720deg) rotateZ(360deg); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 4px 2px rgba(255, 255, 255, 0.4); }
        }
        
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        .animate-blink {
          animation: blink 4s infinite;
          transform-origin: center;
        }
        .text-glow {
          text-shadow: 0 0 40px rgba(255,255,255,0.1);
        }
        .star {
          animation: twinkle 4s ease-in-out infinite;
        }

        /* 3D CUBE STYLES */
        .cube-container {
          perspective: 1000px;
          width: 100px;
          height: 100px;
        }
        .cube {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          animation: tumble 12s infinite linear;
        }
        .cube-face {
          position: absolute;
          width: 100px;
          height: 100px;
          border: 2px solid rgba(74, 222, 128, 0.6); /* Green border */
          background: rgba(74, 222, 128, 0.05); /* Very subtle green tint */
          box-shadow: 0 0 20px rgba(74, 222, 128, 0.2); /* Glow */
          display: flex;
          align-items: center;
          justify-content: center;
        }
        /* Translate Z is half of width (50px) */
        .face-front  { transform: rotateY(0deg) translateZ(50px); }
        .face-back   { transform: rotateY(180deg) translateZ(50px); }
        .face-right  { transform: rotateY(90deg) translateZ(50px); }
        .face-left   { transform: rotateY(-90deg) translateZ(50px); }
        .face-top    { transform: rotateX(90deg) translateZ(50px); }
        .face-bottom { transform: rotateX(-90deg) translateZ(50px); }
        
        .cube-icon {
          opacity: 0.8;
          color: #4ade80; /* emerald-400 */
        }
      `}</style>

      {/* --- BACKGROUND STARS --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            className="star absolute bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}
          />
        ))}
      </div>

      {/* --- BACKGROUND GRADIENTS --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-900/10 rounded-full blur-[100px] pointer-events-none" />


      {/* --- NAVIGATION (Separate Component) --- */}
      <Navbar />

      {/* --- HERO CONTENT --- */}
      <div className="relative w-full h-full flex flex-col justify-center items-center">

        {/* LAYER 1: BIG TEXT */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 z-0 text-center will-change-[transform,opacity] transition-all duration-[1500ms] cubic-bezier(0.2, 0.8, 0.2, 1) top-[4.5rem] md:top-20 ${mounted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-[40vh] scale-90'
            }`}
        >
          <div
            style={{
              transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)`,
              transition: 'transform 0.4s ease-out'
            }}
          >
            <h1 className="text-[12vw] md:text-[11vw] font-black text-white/90 tracking-tighter text-glow whitespace-nowrap">
              HI, I'M RITIK
            </h1>
          </div>
        </div>

        {/* LAYER 2: THE AVATAR */}
        <div
          className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-[40%] z-10 w-[60vh] h-[60vh] md:w-[75vh] md:h-[75vh] pointer-events-none"
          style={{
            transform: `translate(calc(-50% + ${mousePos.x * 10}px), calc(-40% + ${mousePos.y * 10}px))`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          <Avatar3D />
        </div>

        {/* LAYER 3: INFORMATION */}
        <div className="absolute inset-0 z-20 max-w-[1400px] mx-auto pointer-events-none">
          <div className="w-full h-full flex items-center justify-between px-8 md:px-16">

            {/* Left Text (Animated Slide In from Left) */}
            <div
              className={`hidden md:block w-64 text-left pointer-events-auto mt-32 transition-all duration-1000 ease-out ${showLeft ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
                }`}
            >
              <p className="text-gray-400 text-sm leading-relaxed font-medium uppercase tracking-wide mb-4 border-l-2 border-green-500 pl-4">
                Full Stack Developer passionate about crafting bold and memorable digital experiences.
              </p>
              <div className="flex gap-4 pl-4">
                <SocialIcon icon={<Github size={18} />} />
                <SocialIcon icon={<Linkedin size={18} />} />
                <SocialIcon icon={<Mail size={18} />} />
              </div>
            </div>

            {/* Right Side (Tumbling Cube - Animated Slide In from Right) */}
            <div
              className={`hidden md:flex pointer-events-auto mt-32 w-64 justify-center transition-all duration-1000 ease-out ${showRight ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
                }`}
            >
              <div className="cube-container hover:scale-110 transition-transform duration-500 cursor-pointer">
                <div className="cube">
                  <div className="cube-face face-front"><Code className="cube-icon" size={40} /></div>
                  <div className="cube-face face-back"><Terminal className="cube-icon" size={40} /></div>
                  <div className="cube-face face-right"><Database className="cube-icon" size={40} /></div>
                  <div className="cube-face face-left"><Cpu className="cube-icon" size={40} /></div>
                  <div className="cube-face face-top"><Globe className="cube-icon" size={40} /></div>
                  <div className="cube-face face-bottom"><Server className="cube-icon" size={40} /></div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* LAYER 4: MARQUEE */}
        <div className="absolute bottom-12 left-0 w-full overflow-hidden border-y border-white/10 bg-black/50 backdrop-blur-sm z-30 py-4">
          <div className="flex w-[200%] animate-scroll hover:pause">
            <MarqueeGroup />
            <MarqueeGroup />
          </div>
        </div>

      </div>
    </div>
  );
};

// --- NAVBAR COMPONENT ---
const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto backdrop-blur-sm bg-black/10">
    <div className="text-xl font-bold tracking-tighter">RITIK.DEV</div>
    <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
      <a href="#about" className="hover:text-white transition-colors">ABOUT</a>
      <a href="#experience" className="hover:text-white transition-colors">SKILLS</a>
      <a href="#work" className="hover:text-white transition-colors">PROJECTS</a>
      <a href="#contact" className="hover:text-white transition-colors">CONTACT</a>
    </div>
    <button className="hidden md:block px-5 py-2 border border-white/20 rounded-full text-sm hover:bg-white hover:text-black transition-all">
      Let's Talk
    </button>
  </nav>
);

// --- SUB-COMPONENTS ---

const SocialIcon = ({ icon }) => (
  <a href="#" className="text-gray-400 hover:text-white transition-colors">
    {icon}
  </a>
);

const MarqueeGroup = () => (
  <div className="flex justify-around items-center w-full min-w-full gap-16 px-8 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
    <LogoItem icon={<Code />} text="React" />
    <LogoItem icon={<Terminal />} text="Node.js" />
    <LogoItem icon={<Database />} text="PostgreSQL" />
    <LogoItem icon={<Layout />} text="Tailwind" />
    <LogoItem icon={<Server />} text="Firebase" />
    <LogoItem icon={<Cpu />} text="Python" />
    <LogoItem icon={<Globe />} text="Next.js" />
    <LogoItem icon={<Smartphone />} text="React Native" />
  </div>
);

const LogoItem = ({ icon, text }) => (
  <div className="flex items-center gap-2 text-white font-bold text-xl whitespace-nowrap">
    {icon}
    <span>{text}</span>
  </div>
);

// --- CHARACTER AVATAR (Green Hoodie Boy - Exact Recreation) ---
const Avatar3D = () => (
  <svg viewBox="0 0 400 450" className="w-full h-full drop-shadow-2xl filter saturate-110">
    <defs>
      {/* --- SKIN TONES --- */}
      <linearGradient id="skinBase" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fff0e6" />
        <stop offset="50%" stopColor="#f8d5c2" />
        <stop offset="100%" stopColor="#e8bca5" />
      </linearGradient>
      <linearGradient id="skinShadow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#e8bca5" stopOpacity="0" />
        <stop offset="100%" stopColor="#d69e85" stopOpacity="0.8" />
      </linearGradient>

      {/* --- HAIR --- */}
      <linearGradient id="hairBase" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#5d4037" />
        <stop offset="50%" stopColor="#3e2723" />
        <stop offset="100%" stopColor="#281815" />
      </linearGradient>
      <linearGradient id="hairHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#8d6e63" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#8d6e63" stopOpacity="0" />
      </linearGradient>

      {/* --- HOODIE --- */}
      <linearGradient id="hoodieBase" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#66bb6a" />
        <stop offset="100%" stopColor="#2e7d32" />
      </linearGradient>
      <linearGradient id="hoodieShadow" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#1b5e20" stopOpacity="0" />
        <stop offset="100%" stopColor="#003300" stopOpacity="0.5" />
      </linearGradient>

      {/* --- EYES --- */}
      <radialGradient id="irisGrad" cx="50%" cy="50%" r="50%">
        <stop offset="40%" stopColor="#00c853" />
        <stop offset="90%" stopColor="#005005" />
      </radialGradient>

      {/* --- HEADPHONES --- */}
      <linearGradient id="headphoneWhite" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#e0e0e0" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Drop Shadow */}
    <ellipse cx="200" cy="430" rx="140" ry="25" fill="#000" opacity="0.3" filter="blur(20px)" />

    {/* --- HOODIE BODY --- */}
    <g transform="translate(0, 40)">
      {/* Main Body Shape */}
      <path d="M70,360 C60,300 100,260 130,250 L270,250 C300,260 340,300 330,360 L340,410 L60,410 Z" fill="url(#hoodieBase)" />
      {/* Folds/Shadows */}
      <path d="M130,250 Q70,300 75,380" fill="none" stroke="#1b5e20" strokeWidth="2" opacity="0.1" />
      <path d="M270,250 Q330,300 325,380" fill="none" stroke="#1b5e20" strokeWidth="2" opacity="0.1" />

      {/* Hood Inner Back (Darkest part behind neck) */}
      <path d="M125,255 Q200,285 275,255" fill="#1b5e20" />

      {/* Strings with tips */}
      <path d="M155,280 Q150,320 152,350" stroke="#a5d6a7" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="152" cy="355" r="5" fill="#e8f5e9" />
      <path d="M245,280 Q250,320 248,350" stroke="#a5d6a7" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="248" cy="355" r="5" fill="#e8f5e9" />

      {/* Neck Opening Rim */}
      <path d="M115,255 C115,255 200,295 285,255" stroke="#4caf50" strokeWidth="4" fill="none" opacity="0.8" />
    </g>

    {/* --- HEAD GROUP --- */}
    <g transform="translate(0, 10)">
      {/* Neck Shadow */}
      <path d="M160,250 L240,250 L240,280 Q200,300 160,280 Z" fill="#d69e85" />

      {/* Face Shape */}
      <path d="M115,140 L285,140 C295,190 290,230 270,270 C250,310 200,320 130,270 C110,230 105,190 115,140 Z" fill="url(#skinBase)" />
      <path d="M115,140 L285,140 C295,190 290,230 270,270 C250,310 200,320 130,270 C110,230 105,190 115,140 Z" fill="url(#skinShadow)" />

      {/* Ears */}
      <path d="M95,210 Q90,230 100,250 L120,240 L120,220 Z" fill="url(#skinBase)" />
      <path d="M305,210 Q310,230 300,250 L280,240 L280,220 Z" fill="url(#skinBase)" />

      {/* Cheeks */}
      <ellipse cx="140" cy="245" rx="25" ry="15" fill="#ff8a65" opacity="0.2" filter="blur(4px)" />
      <ellipse cx="260" cy="245" rx="25" ry="15" fill="#ff8a65" opacity="0.2" filter="blur(4px)" />

      {/* Nose */}
      <path d="M195,245 Q200,250 205,245" stroke="#c0917e" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />

      {/* Mouth - Confident Smile */}
      <path d="M185,270 Q200,280 215,270" stroke="#8d6e63" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Eyes Container */}
      <g className="animate-blink" transform-origin="200 200">
        {/* Eye Whites */}
        <ellipse cx="155" cy="205" rx="28" ry="26" fill="white" />
        <ellipse cx="245" cy="205" rx="28" ry="26" fill="white" />

        {/* Irises */}
        <circle cx="155" cy="205" r="21" fill="url(#irisGrad)" />
        <circle cx="245" cy="205" r="21" fill="url(#irisGrad)" />

        {/* Pupils */}
        <circle cx="155" cy="205" r="11" fill="#0d1f11" />
        <circle cx="245" cy="205" r="11" fill="#0d1f11" />

        {/* Highlights (The shine that makes it cute) */}
        <ellipse cx="148" cy="195" rx="8" ry="6" fill="white" opacity="0.9" transform="rotate(-30 148 195)" />
        <circle cx="160" cy="214" r="3" fill="white" opacity="0.6" />

        <ellipse cx="238" cy="195" rx="8" ry="6" fill="white" opacity="0.9" transform="rotate(-30 238 195)" />
        <circle cx="250" cy="214" r="3" fill="white" opacity="0.6" />

        {/* Eyeliner/Lashes */}
        <path d="M125,195 Q155,170 185,195" stroke="#3e2723" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M215,195 Q245,170 275,195" stroke="#3e2723" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>

      {/* Eyebrows */}
      <path d="M130,175 Q155,165 180,175" stroke="#4e342e" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M220,175 Q245,165 270,175" stroke="#4e342e" strokeWidth="5" strokeLinecap="round" fill="none" />
    </g>

    {/* --- DETAILED HAIR --- */}
    <g transform="translate(0, 0)">
      {/* Background Hair Volume */}
      <path d="M80,150 C70,50 330,50 320,150 L310,230 L290,200 L110,200 L90,230 Z" fill="#281815" />

      {/* Main Top Hair */}
      <path d="M85,150 C75,40 325,40 315,150" fill="url(#hairBase)" />

      {/* Glossy Highlights Removed */}

      {/* Bangs - Layer 1 (Base) */}
      <path d="M90,140 Q100,200 130,180 Q160,220 200,160 Q240,220 270,180 Q300,200 310,140" fill="url(#hairBase)" />

      {/* Bangs - Layer 2 (Detail Strands) */}
      <path d="M130,120 Q150,190 180,150" fill="#3e2723" />
      <path d="M270,120 Q250,190 220,150" fill="#3e2723" />
      <path d="M200,120 Q200,170 200,150" stroke="#3e2723" strokeWidth="10" strokeLinecap="round" />

      {/* Sideburns */}
      <path d="M95,180 L95,240 L110,210 Z" fill="#3e2723" />
      <path d="M305,180 L305,240 L290,210 Z" fill="#3e2723" />
    </g>

    {/* --- HEADPHONES --- */}
    <g transform="translate(0, 0)">
      {/* Headband connecting the ears - Sits closer to hair */}
      <path d="M85,205 C75,45 325,45 315,205" fill="none" stroke="#f5f5f5" strokeWidth="22" strokeLinecap="round" />
      <path d="M85,205 C75,45 325,45 315,205" fill="none" stroke="white" strokeWidth="16" strokeLinecap="round" />

      {/* Left Earcup */}
      <rect x="70" y="185" width="45" height="75" rx="20" fill="url(#headphoneWhite)" transform="rotate(-5 70 185)" />
      <rect x="105" y="190" width="12" height="65" rx="5" fill="#eeeeee" transform="rotate(-5 70 185)" /> {/* Cushion side */}

      {/* Right Earcup */}
      <rect x="285" y="185" width="45" height="75" rx="20" fill="url(#headphoneWhite)" transform="rotate(5 285 185)" />
      <rect x="283" y="190" width="12" height="65" rx="5" fill="#eeeeee" transform="rotate(5 285 185)" /> {/* Cushion side */}

      {/* Logo/Detail on headphone */}
      <circle cx="90" cy="220" r="14" fill="#e0e0e0" opacity="0.5" />
      <circle cx="310" cy="220" r="14" fill="#e0e0e0" opacity="0.5" />
    </g>
  </svg>
);

export default Hero2;