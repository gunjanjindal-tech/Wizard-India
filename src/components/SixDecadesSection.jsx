// src/components/SixDecadesSection.jsx
import React from "react";
import { ArrowRight, ArrowLeft, Expand } from "lucide-react";
import { Link } from "react-router-dom";

const SixDecadesSection = () => {
  const cards = [
    {
      title: "Premium Quality",
      desc: "ISO certified manufacturing with stringent quality controls.",
      image: "/images/decades/premium-quality.jpg",
    },
    {
      title: "Global Reach",
      desc: "Serving top audio brands across 50+ countries worldwide.",
      image: "/images/decades/global-reach.jpg",
    },
    {
      title: "Expert Team",
      desc: "Experienced engineers and technicians with decades of expertise.",
      image: "/images/decades/expert-team.jpg",
    },
    {
      title: "Innovation Driven",
      desc: "Cutting-edge R&D facilities for continuous improvement.",
      image: "/images/decades/innovation-driven.jpg",
    },
  ];

  return (
    <section className="bg-[#1E1E1E] text-white py-24 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0">
        
        {/* ---- HEADER ---- */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-14">
          <div>
            <p className="text-sm md:text-base uppercase text-gray-300 mb-4">
              → About Wizard India
            </p>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Six Decades of Audio Excellence
            </h2>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-[700px]">
              Since 1963, Wizard India has been at the forefront of speaker component
              manufacturing, combining traditional craftsmanship with modern technology
              to deliver unparalleled acoustic solutions.
            </p>
          </div>

          <Link
            to="/about"
            className="hidden md:inline-block bg-white text-black font-medium rounded-full px-6 py-3 text-sm hover:bg-gray-200 transition-all duration-300"
          >
            See All →
          </Link>
        </div>

        {/* ---- CONTENT ---- */}
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-10 lg:gap-12 items-start">
          
          {/* ---- LEFT QUOTE ---- */}
          <div className="flex flex-col justify-between space-y-10">
            <div className="text-gray-300 text-sm leading-relaxed">
              <p className="text-5xl font-serif text-gray-500 mb-4">"</p>
              <p className="mb-4">
                Our commitment to precision engineering and acoustic perfection has made
                us the trusted partner for leading audio brands worldwide.
              </p>
              <p className="text-5xl font-serif text-gray-500">"</p>
            </div>

            <div className="text-sm text-gray-300">
              <p className="mb-1 font-semibold text-white">
                Wizard India Private Limited
              </p>
              <p>Manufacturer of Speaker’s Soft Components</p>
            </div>

            {/* Navigation Arrows */}
            <div className="flex gap-3">
              <button className="p-3 border border-white/20 hover:border-white/40 rounded-md transition-all">
                <ArrowLeft size={18} />
              </button>
              <button className="p-3 border border-white/20 hover:border-white/40 rounded-md transition-all">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* ---- IMAGE CARDS ---- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, i) => (
              <div
                key={i}
                className="relative bg-[#2A2A2A] rounded-xl overflow-hidden hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Expand Icon */}
                  <div className="absolute top-3 right-3 bg-white/90 rounded-sm p-1 hover:bg-white transition-all">
                    <Expand size={16} className="text-black" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---- MOBILE BUTTON ---- */}
        <div className="mt-12 text-center md:hidden">
          <Link
            to="/about"
            className="inline-block bg-white text-black font-medium rounded-full px-8 py-3 text-sm hover:bg-gray-200 transition-all duration-300"
          >
            See All →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SixDecadesSection;
