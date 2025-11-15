import React from "react";
import { Download, ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function DampersSpiders() {
  return (
      <main className="bg-white text-neutral-900">
             {/* ✅ Back to Products Button (visible up to lg breakpoint) */}
      <div className="hidden lg:flex items-center justify-start bg-white border-b border-neutral-200 sticky top-0 z-50 px-6 py-4">
        <Link
          to="/products-grid"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>

      {/* ✅ Mobile + Medium Screens */}
      <div className="block lg:hidden sticky top-0 z-50 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center">
          <Link
            to="/products-grid"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>
        </div>
          </div>
          
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-neutral-50 py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <div className="space-y-6">
            <p className="text-sm md:text-base uppercase text-neutral-800 tracking-wide">
              → Premium Speaker Components
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Dampers / Spiders
            </h1>
            <p className="text-neutral-700 text-lg leading-relaxed max-w-xl">
              Wizard manufactures high-precision dampers (spiders) that ensure
              perfect voice coil alignment and stability under high power levels.
              Using advanced fabrics and coatings, our spiders offer unmatched
              durability, controlled deflection, and consistent mechanical
              performance across all speaker applications.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="/images/WizardIndia-PPT.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-3 text-sm font-medium text-white hover:bg-black transition"
              >
                Download E-Catalogue
                <Download className="h-4 w-4" />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-7 py-3 text-sm font-medium text-neutral-800 hover:bg-neutral-100 transition"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <img
              src="/images/ProductVideoSections/ds.png"
              alt="Dampers / Spiders"
              className="w-full rounded-3xl shadow-xl object-contain"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-white/0 to-white/10 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-24 border-t border-neutral-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Precision Control & Mechanical Stability</h2>
            <p className="text-neutral-700 leading-relaxed">
              The damper (or spider) is a critical component responsible for
              centering the voice coil and maintaining proper linear motion of
              the cone. Wizard designs dampers with optimal stiffness-to-deflection
              ratios to ensure exceptional linearity and stability even at high
              excursion levels.
            </p>

            <ul className="space-y-3">
              {[
                "Fabric materials include Cotton, Polyester-Cotton, and Conex blends",
                "Available in various mesh densities and grammages",
                "Precision coating process for consistent deflection control",
                "High thermal endurance suitable for high-power drivers",
                "Custom-engineered to match your specific suspension system",
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                  <span className="text-neutral-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Supporting Image */}
          <div className="flex justify-center">
            <img
              src="/images/ProductVideoSections/paper-cones.png"
              alt="Speaker damper in production"
              className="w-full max-w-md rounded-2xl shadow-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="bg-neutral-50 py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-10 text-center">
            Technical Specifications
          </h2>
          <div className="overflow-hidden rounded-2xl border border-neutral-200 shadow-sm bg-white">
            <table className="w-full text-left border-collapse">
              <thead className="bg-neutral-100 text-neutral-800 text-sm uppercase">
                <tr>
                  <th className="py-4 px-6">Parameter</th>
                  <th className="py-4 px-6">Specification</th>
                </tr>
              </thead>
              <tbody className="text-neutral-700 text-sm">
                {[
                  ["Available Diameters", "3’’ – 21’’"],
                  ["Material", "Cotton / Polyester-Cotton / Conex Fabric"],
                  ["Mesh Density", "Customized per speaker design"],
                  ["Coating Type", "Phenolic, Epoxy, or Custom Polymer"],
                  ["Thermal Stability", "Up to 250°C continuous operation"],
                  ["Deflection Control", "Optimized for linear motion accuracy"],
                ].map(([label, value], i) => (
                  <tr
                    key={i}
                    className={`border-t border-neutral-100 ${
                      i % 2 ? "bg-neutral-50" : ""
                    }`}
                  >
                    <td className="py-4 px-6 font-medium">{label}</td>
                    <td className="py-4 px-6">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-10 text-center">Product Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "/images/ProductVideoSections/ds.png",
              "/images/ProductVideoSections/fbs.png",
              "/images/ProductVideoSections/rsc.png",
              "/images/ProductVideoSections/fsc.png",
              "/images/ProductVideoSections/paper-cones.png",
              "/images/ProductVideoSections/Tweeter-1.png",
            ].map((src, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl shadow hover:shadow-lg transition"
              >
                <img
                  src={src}
                  alt={`Damper spider ${i + 1}`}
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-neutral-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Stability. Strength. Precision.
            </h2>
            <p className="text-neutral-300 max-w-2xl">
              Choose Wizard’s dampers and spiders to achieve precise mechanical
              centering, high reliability, and excellent acoustic consistency —
              even under the most demanding conditions.
            </p>
          </div>
          <a
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-neutral-900 rounded-full px-8 py-4 font-semibold hover:bg-neutral-200 transition"
          >
            Contact Us <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </main>
  );
}
