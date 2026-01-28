import React from 'react';
import { Link } from 'react-router-dom';



// Reusing the font styles from the main page
const fonts = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Anton&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
    .font-header { font-family: 'Anton', sans-serif; }
    .font-body { font-family: 'Space Mono', monospace; }
  `}</style>
);

const ProductCard = ({ title, price, FirstImg, SecondImg, ThirdImg, FourthImg, FifthImg, SixthImg, soldOut }) => (
  <div className="group relative cursor-pointer">
    {/* PLASTIC WRAP EFFECT CONTAINER */}
    <div className="relative aspect-square w-full overflow-hidden bg-[#2a2a2a] p-4 shadow-2xl transition-transform duration-300 group-hover:scale-[1.02]">
      
      {/* The Product Image Placeholder */}
      {FirstImg && (
        <div className="h-full w-full bg-[#3d2e22] flex items-center justify-center">
          <span className="text-[#5c4d3c] text-6xl opacity-50"><img src="./merch/1.png" alt="" /></span>
        </div>
      )}

      {SecondImg && (
        <div className="h-full w-full bg-[#3d2e22] flex items-center justify-center">
          <span className="text-[#5c4d3c] text-6xl opacity-50"><img src="./merch/2.png" alt="" /></span>
        </div>
      )}

      {ThirdImg && (
        <div className="h-full w-full bg-[#3d2e22] flex items-center justify-center">
          <span className="text-[#5c4d3c] text-6xl opacity-50"><img src="./merch/3.webp" alt="" /></span>
        </div>
      )}

      {FourthImg && (
        <div className="h-full w-full bg-[#3d2e22] flex items-center justify-center">
          <span className="text-[#5c4d3c] text-6xl opacity-50"><img src="./merch/4.png" alt="" /></span>
        </div>
      )}

      {FifthImg && (
        <div className="h-full w-full bg-[#3d2e22] flex items-center justify-center">
          <span className="text-[#5c4d3c] text-6xl opacity-50"><img src="./merch/5.png" alt="" /></span>
        </div>
      )}

      {SixthImg && (
        <div className="h-full w-full bg-[#3d2e22] flex items-center justify-center">
          <span className="text-[#5c4d3c] text-6xl opacity-50"><img src="./merch/6.png" alt="" /></span>
        </div>
      )}

      {/* PLASTIC TEXTURE OVERLAY */}
      {/* This gradient + blend mode simulates the shiny wrinkles of a ziplock bag */}
      <div className="absolute inset-0 z-10 bg-[linear-gradient(135deg,rgba(255,255,255,0.15)_0%,rgba(255,255,255,0.01)_50%,rgba(255,255,255,0.05)_100%)] pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-[url('https://www.transparenttextures.com/patterns/crinkled-paper.png')] opacity-20 mix-blend-overlay pointer-events-none" />
      
      {/* "SOLD OUT" STAMP */}
      {soldOut && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 rotate-[-15deg] border-4 border-red-600 px-4 py-1 text-red-600 opacity-90 mix-blend-hard-light">
          <span className="font-header text-4xl uppercase tracking-widest">SOLD OUT</span>
        </div>
      )}
    </div>

    {/* Product Info */}
    <div className="mt-3 flex items-center justify-between font-body text-xs">
      <span className="bg-[#4A5D23] px-2 py-0.5 text-[#EAEAEA] uppercase">{title}</span>
      <span className="font-bold text-[#FF4500]">{price}</span>
    </div>
  </div>
);

const Merch = () => {
  return (
    <div className="min-h-screen bg-[#4B3621] p-4 md:p-8 text-[#EAEAEA]">
      {fonts}

      {/* BACK BUTTON */}
      <Link to="/" className="fixed top-5 left-6 z-50 font-body text-xs text-[#FF4500] hover:underline uppercase">
        ← Return to Base
      </Link>
      
      {/* Header */}
      <header className="mt-10 mb-12 text-center">
        <h2 className="font-body text-xs text-[#4A5D23] uppercase tracking-[0.5em] mb-2">Jackboys Supply Co.</h2>
        <h1 className="font-header text-6xl md:text-8xl uppercase leading-none text-[#4A5D23]">
          Merch<span className="text-[#FF4500]">andise</span>
        </h1>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        <ProductCard FirstImg title="Cactus Hoodie V1" price="$85.00" />
        <ProductCard SecondImg title="Utopia Tee" price="$45.00" soldOut />
        <ProductCard ThirdImg title="Rage Beanie" price="$35.00" />
        <ProductCard FourthImg title="System Jacket" price="$150.00" soldOut />
        <ProductCard FifthImg title="Vinyl Bundle" price="$60.00" />
        <ProductCard SixthImg title="Keychains" price="$15.00" />
      </div>
    </div>
  );
};

export default Merch;