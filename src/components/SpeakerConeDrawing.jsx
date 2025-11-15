import React from "react";

const SpeakerConeDrawing = () => {
  return (
    <section className="w-full text-white flex justify-center relative overflow-hidden bg-[#1E1E1E] py-24">
      <div className="w-full max-w-[1150px] px-6 md:px-12 lg:px-0">
        {/* Section Label */}
        <p className="text-sm md:text-base uppercase tracking-wider text-gray-200 mb-8">
          → Dimension
        </p>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT CONTENT */}
          <div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-snug tracking-tight">
              Speaker Cone Technical Drawing
            </h3>

            <p className="text-white text-sm md:text-base leading-relaxed mb-4">
              This technical illustration showcases the essential dimensional
              parameters for a speaker cone, featuring clearly labeled
              measurements including:
            </p>

            <ul className="text-white text-sm list-none space-y-1 mb-6">
              <li>→ OD (Outer Diameter)</li>
              <li>→ CD (Cone Diameter)</li>
              <li>→ ID (Inner Diameter)</li>
              <li>→ H(T) (Total Height)</li>
              <li>→ H(E) (Edge Height)</li>
            </ul>

            <p className="text-white text-sm md:text-base leading-relaxed">
              Designed for manufacturers and engineers, the diagram provides a
              precise reference to facilitate accurate production, quality
              checks, and specification communication for products like fabric,
              rubber, and foam surround cones featured on the Wizard India
              Private Limited website.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">
            <img
              src="/images/infra7.png"
              alt="Speaker Cone Technical Drawing"
              className="rounded-lg border border-white/50 object-cover w-full max-w-lg shadow-lg"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default SpeakerConeDrawing;
