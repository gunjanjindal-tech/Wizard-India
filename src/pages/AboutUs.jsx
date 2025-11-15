import React from "react";
import AboutTimeline from "../components/AboutTimeline";

export default function AboutUs() {
  return (
    <div className="bg-[#1E1E1E] text-white">
      {/* ===================== TOP SECTION ===================== */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Heading */}
        {/* Top Label */}
  <p className="text-gray-200 uppercase tracking-[0.15em] text-[13px] mb-8 flex items-center gap-2 ">
    <span className="text-white text-[15px] ">→</span> ABOUT US
  </p>
        <h1 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
          Wizard India Private Limited
        </h1>

        {/* Intro Paragraph (FULL WIDTH) */}
        <p className="text-white text-md md:text-[20px] leading-relaxed tracking-normal mb-10">
          <strong>Established in 1963,</strong> as a handmade paper manufacturing unit, <strong>Wizard India Private Limited</strong> has grown into a leading name in the production of loudspeaker components for a wide range of industries. Today, we proudly serve the PA speaker industry, automobile speaker manufacturers, TV and multimedia speaker segments, and other areas of the audio world.
        </p>

        {/* ===================== STATS IMAGE ONLY ===================== */}
         <section className=" py-10">
        <div className="max-w-7xl mx-auto px-6">
          <img
            src="/images/Group144.png"
            alt="Wizard Facility Features"
            className="w-full max-w-[1200px] mx-auto object-contain mb-2"
          />
        </div>
      </section>

        {/* ===================== FACTORY IMAGE ===================== */}
        <div className="rounded-lg overflow-hidden shadow-lg mb-12">
          <img
            src="/images/wiz-factory.png"
            alt="Wizard India Factory"
            className="w-full h-[480px] object-cover"
          />
        </div>

        {/* ===================== DESCRIPTION ===================== */}
        <div className="text-white text-sm md:text-[18px] leading-relaxed tracking-normal">
          <p className="space-y-8">
            Our extensive product line includes cones, dampers, dust caps,
            whizzer/dual cones, and other soft speaker components — each crafted
            for durability, precision, and premium audio performance. By combining
            innovative methods, dedicated craftsmanship, and modern technology at
            our fully automatic production facility, Wizard India has consistently
            diversified its offerings to meet the evolving needs of the audio
            industry.
          </p>

          <p className="lg:pt-8">
            At Wizard India, we believe that true transformation in the audio
            industry comes when people genuinely connect with sound. 
          </p>
            <p>
           That is why
            we strive to achieve the perfect balance between design, function, and
            performance — creating products that turn every listening experience
            into a treat for the senses.
          </p>
        </div>
      </section>

      {/* ===================== FACILITY FEATURES (IMAGE ONLY) ===================== */}
      <section className=" py-10">
        <div className="max-w-7xl mx-auto px-6">
          <img
            src="/images/Group77.png"
            alt="Wizard Facility Features"
            className="w-full max-w-[1200px] mx-auto object-cover"
          />
        </div>
      </section>

      {/* ===================== TIMELINE SECTION ===================== */}
      <AboutTimeline />

     {/* 🔹 Full-width thin white line at the very bottom */}
      <div className="w-full h-[1px] mb-4 bg-white/90"></div>
    </div>
  );
}
