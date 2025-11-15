// src/components/HeroSection.jsx
import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
   <section
  className="relative min-h-screen w-full flex flex-col justify-center items-center text-white overflow-hidden lg:pt-[20px] "
  style={{
    backgroundImage: "url('/images/homebg.png')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "95%",
    backgroundPosition: "center -60px",
    backgroundColor: "#000",
  }}
>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45 z-[1]" />

      {/* Wrapper ensures proper vertical centering */}
      <div className="relative z-[2] flex flex-col items-center justify-center w-full h-screen text-center px-6">
        
        {/* ✅ Always visible label */}
        <p className="uppercase tracking-wider text-[14px] sm:text-[12px] md:text-[13px] text-gray-100 mb-4 md:mb-10 lg:mb-12 lg:mt-[-50px]">
          MANUFACTURER OF SPEAKER’S SOFT COMPONENTS
        </p>

        {/* Tagline */}
        <h3
          className="text-2xl md:text-5xl font-semibold 
          bg-gradient-to-b from-[#FFFFFF] to-[#6B6B6B]/40 
          bg-clip-text text-transparent mb-2 tracking-tight"
        >
          The Sound of
        </h3>

        {/* Big Title */}
        <h1 className="text-[50px] sm:text-[50px] md:text-[120px] lg:text-[170px] font-extrabold leading-none mb-6 tracking-tight">
          EXCELLENCE
        </h1>

        {/* Subtext */}
        <p
          className="text-[13px] sm:text-[15px] md:text-[16px] text-gray-100 
          mx-auto mb-10 md:mb-12 leading-relaxed text-center 
          max-w-[1000px] lg:whitespace-nowrap"
        >
          Leading manufacturer of premium speaker components, delivering
          precision-engineered soft parts for the audio industry worldwide.
        </p>

        {/* Stats Section */}
        <div className="flex justify-center items-center gap-10 md:gap-20 mb-14 text-center">
          {/* 1️⃣ Years Legacy */}
          <div className="flex flex-col items-center relative">
            <h3 className="text-[42px] md:text-[48px] font-extrabold text-white leading-none">
              60+
            </h3>
            <p className="text-[15px] md:text-[16px] text-gray-200 mt-3">
              Years Legacy
            </p>
            <div className="hidden md:block absolute right-[-50px] top-1/2 -translate-y-1/2 w-[1px] h-[60px] bg-white/60"></div>
          </div>

          {/* 2️⃣ Countries Served */}
          <div className="flex flex-col items-center relative">
            <h3 className="text-[42px] md:text-[48px] font-extrabold text-white leading-none">
              20+
            </h3>
            <p className="text-[15px] md:text-[16px] text-gray-200 mt-3">
              Countries Served
            </p>
            <div className="hidden md:block absolute right-[-50px] top-1/2 -translate-y-1/2 w-[1px] h-[60px] bg-white/60"></div>
          </div>

          {/* 3️⃣ Units Annually */}
          <div className="flex flex-col items-center">
            <h3 className="text-[42px] md:text-[48px] font-extrabold text-white leading-none">
              60M+
            </h3>
            <p className="text-[15px] md:text-[16px] text-gray-200 mt-3">
              Units Annually
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          <Link
            to="/products-grid"
            className="bg-white text-black font-medium rounded-full px-8 py-3 text-sm md:text-base hover:bg-gray-200 transition-all duration-300"
          >
            Explore Products →
          </Link>
          <Link
            to="/about"
            className="border border-white font-medium rounded-full px-8 py-3 text-sm md:text-base hover:bg-white hover:text-black transition-all duration-300"
          >
            Our Story →
          </Link>
        </div>

        {/* Scroll Down */}
        <p className="text-xs text-gray-100 tracking-widest mt-6">
          SCROLL DOWN ↓
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
