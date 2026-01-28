import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// --- Assets & Icons (Inline SVGs) ---
const IconSkull = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 4 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12.5 17-.5-1-.5 1h1z"/><path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 17v1a1 1 0 0 0 1 1z"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="12" r="1"/></svg>
);

// --- COMPONENT: SYSTEM BOOT LOADER ---
const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [bootLog, setBootLog] = useState("INITIALIZING...");

  useEffect(() => {
    const logs = [
      "LOADING KERNEL...", "MOUNTING VOLUMES...", 
      "BYPASSING SECURITY...", "DECRYPTING ASSETS...", 
      "CONNECTING TO RIFT...", "SYSTEM UNSTABLE..."
    ];
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        const diff = Math.random() * 15; // Random jump amount
        const newProg = Math.min(prev + diff, 100);
        
        if (Math.random() > 0.6) {
            setBootLog(logs[Math.floor(Math.random() * logs.length)]);
        }

        if (newProg >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500); // Short delay at 100%
          return 100;
        }
        return newProg;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#4B3621] p-10 font-mono text-[#FF4500]">
      {/* Loader Top */}
      <div className="flex w-full justify-between text-xs uppercase tracking-widest opacity-70">
        <span>Bios v.0.9</span>
        <span>Mem: 64kb OK</span>
      </div>

      {/* Loader Center */}
      <div className="relative flex flex-col items-center w-full">
        <h1 className="font-header text-[20vw] leading-none tracking-tighter mix-blend-difference">
          {Math.floor(progress)}%
        </h1>
        <div className="mt-4 text-sm uppercase tracking-widest animate-pulse font-bold">
           [{bootLog}]
        </div>
      </div>

      {/* Loader Bottom */}
      <div className="w-full max-w-md">
        <div className="h-2 w-full border border-[#4A5D23] p-0.5">
          <div 
            className="h-full bg-[#EAEAEA] transition-all duration-75 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-[#4A5D23]">
          <span>START_UP_SEQ</span>
          <span>{Math.floor(progress * 420)} / 42000</span>
        </div>
      </div>
      
      {/* Loader Specific Noise */}
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
    </div>
  );
};

// --- MAIN COMPONENT ---
const JackboysSite = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [glitchActive, setGlitchActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isRaging, setIsRaging] = useState(false);

  // Custom Cursor
  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Random Glitch Trigger
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Trigger Shake Effect
  const triggerRage = () => {
    setIsRaging(true);
    setTimeout(() => setIsRaging(false), 500);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#4B3621] text-[#EAEAEA] font-mono selection:bg-[#FF4500] selection:text-black">
      
      {/* --- STYLES & ANIMATIONS --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
        
        .font-header { font-family: 'Anton', sans-serif; }
        .font-body { font-family: 'Space Mono', monospace; }
        
        /* Grainy Noise Overlay */
        .bg-noise {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E");
        }

        /* Scanlines */
        .scanlines {
          background: linear-gradient(
            to bottom,
            rgba(255,255,255,0),
            rgba(255,255,255,0) 50%,
            rgba(0,0,0,0.2) 50%,
            rgba(0,0,0,0.2)
          );
          background-size: 100% 4px;
          animation: scroll 10s linear infinite;
        }
        @keyframes scroll {
          0% { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }

        /* Glitch Keyframes */
        @keyframes glitch-anim {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        .animate-glitch { animation: glitch-anim 0.3s cubic-bezier(.25, .46, .45, .94) both infinite; }

        /* Rage Shake Keyframes */
        @keyframes shake {
            0% { transform: translate(1px, 1px) rotate(0deg); }
            10% { transform: translate(-1px, -2px) rotate(-1deg); }
            20% { transform: translate(-3px, 0px) rotate(1deg); }
            30% { transform: translate(3px, 2px) rotate(0deg); }
            40% { transform: translate(1px, -1px) rotate(1deg); }
            50% { transform: translate(-1px, 2px) rotate(-1deg); }
            60% { transform: translate(-3px, 1px) rotate(0deg); }
            70% { transform: translate(3px, 1px) rotate(-1deg); }
            80% { transform: translate(-1px, -1px) rotate(1deg); }
            90% { transform: translate(1px, 2px) rotate(0deg); }
            100% { transform: translate(1px, -2px) rotate(-1deg); }
        }
        .rage-mode { animation: shake 0.5s; }

        /* Marquee */
        .animate-marquee { animation: marquee 20s linear infinite; }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* --- PRELOADER LOGIC --- */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* --- MAIN APP WRAPPER (Fades in after load) --- */}
      <div className={`relative transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'} ${isRaging ? 'rage-mode' : ''}`}>
        
        {/* --- GLOBAL OVERLAYS --- */}
        <div className="pointer-events-none fixed inset-0 z-0 bg-noise opacity-40 mix-blend-overlay" />
        <div className="pointer-events-none fixed inset-0 z-0 scanlines opacity-30 mix-blend-multiply" />

        {/* --- CUSTOM CURSOR --- */}
        <div 
          className="pointer-events-none fixed z-50 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FF4500] mix-blend-difference transition-transform duration-75 ease-out"
          style={{ left: mousePos.x, top: mousePos.y }}
        >
          <div className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 bg-[#FF4500]" />
        </div>

        {/* --- HUD NAVIGATION --- */}
        <nav className="fixed inset-0 z-40 pointer-events-none p-6 md:p-12">
          {/* Top Left */}
          <div className="absolute top-6 left-6 pointer-events-auto group cursor-pointer">
            <div className="text-xs text-[#FF4500] mb-1 font-bold tracking-widest">[REC]</div>
            <h1 className="font-header text-4xl uppercase tracking-tighter leading-none group-hover:line-through decoration-[#FF4500] decoration-4">
              Cactus<br/>Jack
            </h1>
          </div>

          {/* Top Right - UPDATED NAV */}
          <div className="absolute top-6 right-6 pointer-events-auto text-right">
            <div className="text-xs text-[#4A5D23] bg-[#EAEAEA] px-2 py-0.5 inline-block font-bold mb-2">BETA V.0.9</div>
            <div className="flex flex-col gap-1 font-body text-xs md:text-sm">
              
              {/* We map over the items and create Links */}
              {['MERCH', 'TOUR', 'ARCHIVE'].map((item) => (
                <Link 
                  key={item} 
                  to={`/${item.toLowerCase()}`} // Converts "MERCH" to "/merch"
                  className="hover:text-[#FF4500] hover:translate-x-[-5px] transition-transform uppercase"
                >
                  {item}
                </Link>
              ))}
              
            </div>
          </div>

          {/* Bottom Left */}
          <div className="absolute bottom-6 left-6 font-body text-[10px] md:text-xs opacity-60 max-w-[150px]">
            <p>COORDINATES: 29.7604° N, 95.3698° W</p>
            <p className="mt-2">SYSTEM STATUS: <span className="text-[#FF4500] animate-pulse">UNSTABLE</span></p>
          </div>

          {/* Bottom Right - Audio Control */}
          <div className="absolute bottom-6 right-6 pointer-events-auto">
             <button className="border border-[#4A5D23] bg-[#4B3621]/80 p-4 hover:bg-[#FF4500] hover:border-[#FF4500] hover:text-black transition-colors group">
               <div className="flex items-center gap-2">
                 <div className="h-2 w-2 bg-[#00FF00] rounded-full animate-ping" />
                 <span className="font-body text-xs font-bold">MUTE_AUDIO</span>
               </div>
             </button>
          </div>
        </nav>

        {/* --- MAIN HERO CONTENT --- */}
        <main className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
          
          <div className="relative w-full max-w-5xl">
            
            {/* Layer 1: Distorted Header with Hover Effect */}
            <div className={`relative z-20 mix-blend-difference ${glitchActive ? 'animate-glitch' : ''}`}>
               <h2 
                 className="font-header text-[15vw] leading-[0.8] text-[#EAEAEA] text-center uppercase opacity-90 scale-y-150 transform transition-all duration-300 hover:text-transparent hover:scale-105 cursor-default"
                 style={{ WebkitTextStroke: '1px #EAEAEA' }}
               >
                 UTOPIA<br/>GATE
               </h2>
            </div>

            {/* Layer 2: The "Tape" & Sticker Element */}
            {/* CHANGES MADE: 
                1. Added 'scale-[0.6] md:scale-100': Shrinks the whole sticker to 60% size on mobile.
                2. Changed 'top-1/2' to 'top-[60%] md:top-1/2': Pushes it slightly lower on mobile 
                  so the word "UTOPIA" is visible above it.
            */}
            <div className="absolute top-[60%] md:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 rotate-[-12deg] scale-[0.6] md:scale-100 origin-center transition-transform">
              <div className="bg-[#EAEAEA] text-black p-4 shadow-xl transform skew-x-12 border-2 border-black/20">
                
                {/* The Tape - Adjusted opacity for realism */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-gray-400/60 backdrop-blur-[2px] rotate-2 shadow-sm" /> 
                
                <p className="font-header text-4xl md:text-6xl uppercase tracking-tight whitespace-nowrap">
                  ACCESS<br/>DENIED
                </p>
              </div>
            </div>

            {/* Layer 3: Image Card */}
            <div className="absolute top-[20%] right-[10%] md:right-[15%] z-10 w-48 md:w-64 rotate-6 mix-blend-hard-light opacity-80 pointer-events-none">
               <div className="border-4 border-[#4A5D23] bg-black p-1">
                 <div className="w-full h-64 bg-zinc-900 flex items-center justify-center overflow-hidden grayscale contrast-150">
                   <IconSkull /> 
                 </div>
                 <div className="bg-[#4A5D23] p-1">
                   <p className="font-body text-[10px] text-black uppercase">Fig. 001 - The Ride</p>
                 </div>
               </div>
            </div>
          </div>

          {/* Call to Action - Rage Button */}
          <div className="mt-24 z-30 relative group">
             <div className="absolute -inset-4 bg-[#FF4500] opacity-40 blur-xl group-hover:opacity-100 transition-opacity duration-200 rounded-full" />
             <button 
               onClick={triggerRage}
               className="relative bg-[#FF4500] text-[#4B3621] font-header text-3xl px-12 py-4 uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform skew-x-[-10deg]"
             >
               ENTER THE RIFT
             </button>
          </div>

        </main>

        {/* --- MARQUEE FOOTER --- */}
        <div className="fixed bottom-0 left-0 w-full bg-[#4A5D23] overflow-hidden z-50 h-8 flex items-center border-t border-[#000]">
          <div className="whitespace-nowrap animate-marquee font-body text-xs text-black font-bold uppercase tracking-widest w-full">
             &nbsp;/// WARNING: HIGH VOLTAGE /// CACTUS JACK WORLDWIDE /// DO NOT TOUCH THE ARTIFACTS /// SYSTEM OVERLOAD /// 
             &nbsp;/// WARNING: HIGH VOLTAGE /// CACTUS JACK WORLDWIDE /// DO NOT TOUCH THE ARTIFACTS /// SYSTEM OVERLOAD /// 
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default JackboysSite;