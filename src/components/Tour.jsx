import React from 'react';
import { Link } from 'react-router-dom';

const fonts = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Anton&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Rubik+Distressed&display=swap');

    .font-header { font-family: 'Anton', sans-serif; }
    .font-header-ii { font-family: "Rubik Distressed", system-ui; }
    .font-body { font-family: 'Space Mono', monospace; }
    
    /* Jagged Edge Clip Path for Tickets */
    .clip-ticket {
      clip-path: polygon(
        0% 0%, 100% 0%, 100% 100%, 
        98% 98%, 96% 100%, 94% 98%, 92% 100%, 90% 98%, 88% 100%, 86% 98%, 84% 100%, 82% 98%, 80% 100%, 
        78% 98%, 76% 100%, 74% 98%, 72% 100%, 70% 98%, 68% 100%, 66% 98%, 64% 100%, 62% 98%, 60% 100%,
        58% 98%, 56% 100%, 54% 98%, 52% 100%, 50% 98%, 48% 100%, 46% 98%, 44% 100%, 42% 98%, 40% 100%,
        38% 98%, 36% 100%, 34% 98%, 32% 100%, 30% 98%, 28% 100%, 26% 98%, 24% 100%, 22% 98%, 20% 100%,
        18% 98%, 16% 100%, 14% 98%, 12% 100%, 10% 98%, 8% 100%, 6% 98%, 4% 100%, 2% 98%, 0% 100%
      );
    }
  `}</style>
);


const TourDate = ({ date, city, country, status }) => (
  <div className="relative mb-6 transform transition-transform hover:-translate-x-2">
    {/* The Paper Ticket */}
    <div className="clip-ticket bg-[#EAEAEA] p-4 pb-8 shadow-lg">
      <div className="flex items-center justify-between border-b-2 border-dashed border-black/20 pb-2 mb-2">
        <span className="font-header text-2xl text-[#4B3621]">{date}</span>
        <span className="font-body text-xs font-bold text-red-600 uppercase tracking-widest">{status}</span>
      </div>
      <div className="flex justify-between items-end">
        <div>
          <h3 className="font-header text-3xl uppercase text-black leading-none">{city}</h3>
          <p className="font-body text-xs text-gray-600">{country}</p>
        </div>
        <div className="h-8 w-8 bg-black rounded-full" /> {/* Pseudo QR Code */}
      </div>
    </div>
  </div>
);

const Tour = () => {
  return (
    <div className="relative min-h-screen bg-[#0f0f0f] p-4 md:p-8 overflow-hidden">
      {fonts}

      {/* BACK BUTTON */}
      <Link to="/" className="fixed top-8 left-8 z-50 font-body text-xs text-[#FF4500] hover:underline uppercase">
        ← Return to Base
      </Link>

      {/* Background Map Overlay */}
      <div className="absolute inset-0 opacity-100 pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center mix-blend-overlay grayscale" />
      
      <div className="relative z-10 max-w-2xl mx-auto pt-12">
        
        {/* Neon Header */}
        <h1 className="font-header text-6xl md:text-8xl text-center uppercase text-[#FF4500] mb-12 drop-shadow-[0_0_15px_rgba(255,69,0,0.5)]">
          Worldwide<br/> <span className='font-header-ii'>Rage</span>
        </h1>

        {/* Tour Dates List */}
        <div className="space-y-2">
          <TourDate date="OCT 26" city="Houston" country="TX, USA" status="Sold Out" />
          <TourDate date="OCT 29" city="New York" country="NY, USA" status="Limited" />
          <TourDate date="NOV 02" city="London" country="UK" status="Selling Fast" />
          <TourDate date="NOV 05" city="Paris" country="France" status="Sold Out" />
          <TourDate date="NOV 11" city="Tokyo" country="Japan" status="Sold Out" />
        </div>
      </div>
    </div>
  );
};

export default Tour;