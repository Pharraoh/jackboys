import React from 'react';
import { Link } from 'react-router-dom';

const fonts = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Anton&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Permanent+Marker&display=swap');
    .font-header { font-family: 'Anton', sans-serif; }
    .font-body { font-family: 'Space Mono', monospace; }
    .font-marker { font-family: 'Permanent Marker', cursive; }
  `}</style>
);

const Polaroid = ({ title, year, rotate, desktopPos, imageSrc }) => (
  <div className={`
    relative md:absolute 
    w-64 md:w-56 
    bg-white p-3 pb-8 shadow-2xl 
    transform transition-transform duration-300 
    hover:scale-105 hover:z-50 
    ${rotate} ${desktopPos}
    flex-shrink-0
  `}>
    {/* Masking Tape */}
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#f0e6d2] opacity-90 rotate-1 shadow-sm" />
    
    {/* Image */}
    <div className="aspect-square w-full mb-2 overflow-hidden bg-black">
      <img
        src={imageSrc}
        alt={title}
        className="w-full h-full object-cover contrast-125 brightness-90 sepia-[0.2]"
      />
    </div>
    
    {/* Handwritten Text */}
    <div className="text-center transform -rotate-1">
      <h3 className="font-marker text-xl text-black leading-none">{title}</h3>
      <span className="font-body text-[10px] text-gray-500">{year}</span>
    </div>
  </div>
);

const Archive = () => {
  return (
    <div className="relative min-h-screen bg-[#4B3621] p-4 md:p-8 overflow-x-hidden">
      {fonts}

      {/* BACK BUTTON */}
      <Link to="/" className="fixed top-5 left-8 z-50 font-body text-xs text-[#FF4500] hover:underline uppercase">
        ← Return to Base
      </Link>

      {/* Header (Top Right) */}
      <div className="relative md:absolute md:top-8 md:right-8 mb-8 md:mb-0 text-center md:text-right z-50">
        <h1 className="font-header text-5xl mt-10 md:text-4xl text-[#EAEAEA] uppercase">Archive</h1>
        <div className="h-1 w-24 bg-[#FF4500] mx-auto md:ml-auto md:mr-0" />
      </div>

      {/* The Desk / Corkboard Container */}
      {/* Mobile: Flex Column | Desktop: Block with fixed height for absolute items */}
      <div className="
        relative w-full 
        flex flex-col items-center gap-12 pb-12 
        md:block md:h-[800px] md:max-w-5xl md:mx-auto md:mt-12 md:pb-0
        border-4 border-[#4A5D23]/30 bg-[#3a2817] shadow-inner p-8
      ">
        
        {/* Background Texture (Lines) */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100%_2rem] pointer-events-none" />

        {/* POLAROIDS 
           Note: We pass 'desktopPos' for the absolute coordinates on large screens.
           On mobile, they naturally stack because of the parent 'flex-col'.
        */}
        
        <Polaroid 
          title="Gang!" 
          year="2015" 
          rotate="rotate-[-3deg] md:rotate-[-6deg]" 
          desktopPos="md:top-20 md:left-20"
          imageSrc="./archive/2.jpg"
        />

        <Polaroid 
          title="Rodeo Era" 
          year="2015" 
          rotate="rotate-[-3deg] md:rotate-[-6deg]" 
          desktopPos="md:top-50 md:left-80"
          imageSrc="./archive/7.jpg"
        />
        
        <Polaroid 
          title="Astroworld" 
          year="2018" 
          rotate="rotate-[2deg] md:rotate-[4deg]" 
          desktopPos="md:top-32 md:right-32 z-10"
          imageSrc="./archive/4.jpg"
        />
        
        <Polaroid 
          title="Jackboys II" 
          year="2016" 
          rotate="rotate-[-4deg] md:rotate-[9deg]" 
          desktopPos="md:bottom-40 md:left-60 z-0"
          imageSrc="./archive/8.jpg"
        />

        <Polaroid 
          title="Utopia II" 
          year="2016" 
          rotate="rotate-[-4deg] md:rotate-[-12deg]" 
          desktopPos="md:bottom-2 md:right-80 z-0"
          imageSrc="./archive/22.jpg"
        />

        <Polaroid 
          title="Cactus Jack" 
          year="2019" 
          rotate="rotate-[3deg] md:rotate-[8deg]" 
          desktopPos="md:bottom-20 md:right-20 z-20"
          imageSrc="./archive/6.webp"
        />

        {/* "Classified" File Note */}
        <div className="
          relative md:absolute 
          w-full max-w-[300px] md:w-64 
          bg-[#EAEAEA] p-4 shadow-xl 
          rotate-1 md:rotate-2 
          transform border-l-4 border-red-600
          md:bottom-10 md:left-10
          mt-4 md:mt-0
        ">
          <h4 className="font-header text-2xl text-red-600 mb-2">FILE CORRUPTED</h4>
          <p className="font-body text-[10px] leading-tight text-black">
            The inchestory of Carmus Sabiarine, Cactus Jack Worldwide for inchatlital utopias advest me. Project Files classified by confident.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Archive;