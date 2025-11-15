// src/components/AdvancedManufacturingExcellence.jsx
import React from "react";

const AdvancedManufacturingExcellence = () => {
  return (
    <section className="bg-[#1E1E1E] text-white py-24 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SECTION */}
              <div>
                   <p className="text-sm md:text-base uppercase text-white mb-14 lg:mt-[-20px]">
          → Infrastructure and R&D
        </p>
          <div className="mt-[-20px]">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight lg:whitespace-nowrap">
              Advanced Manufacturing Excellence
            </h2>
            <p className="text-white text-sm md:text-base leading-relaxed max-w-lg lg:whitespace-nowrap">
              Our state-of-the-art facility combines cutting-edge technology
              with decades of manufacturing expertise.
            </p>
            <p className="text-white text-sm md:text-base leading-relaxed mb-10 max-w-lg lg:whitespace-nowrap">
              We maintain the highest standards of quality control and
              innovation.
            </p>
          </div>

          {/* ICON GRID */}
          <div className="grid grid-cols-2 gap-px bg-white rounded-lg overflow-hidden mb-10 mt-10 max-w-md">
            <div className="bg-[#1E1E1E] p-6 text-center">
              <p className="text-lg font-semibold">50,000 sq ft</p>
              <p className="text-white text-xs mt-1">Modern Facility</p>
            </div>
            <div className="bg-[#1E1E1E] p-6 text-center">
              <p className="text-lg font-semibold">1M+ units/year</p>
              <p className="text-white text-xs mt-1">Production Capacity</p>
            </div>
            <div className="bg-[#1E1E1E] p-6 text-center">
              <p className="text-lg font-semibold">State-of-the-art</p>
              <p className="text-white text-xs mt-1">R&D Center</p>
            </div>
            <div className="bg-[#1E1E1E] p-6 text-center">
              <p className="text-lg font-semibold">ISO 9001 Certified</p>
              <p className="text-white text-xs mt-1">
                Certified Quality Control
              </p>
            </div>
          </div>

          {/* DESCRIPTION LIST */}
          <ul className="list-none text-white text-sm space-y-1 leading-7">
            <li>→ Automated production lines with precision machinery</li>
            <li>→ Dedicated R&D team for continuous product development</li>
            <li>→ Comprehensive testing facilities ensuring top-tier quality</li>
            <li>→ Environment-friendly manufacturing processes</li>
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center mt-10 md:mt-[260px]">
          <img
            src="/images/infra10.jpg"
            alt="Advanced Manufacturing Facility"
            className="shadow-lg object-cover w-full max-w-full"
          />
        </div>
      </div>

    </section>
  );
};

export default AdvancedManufacturingExcellence;
