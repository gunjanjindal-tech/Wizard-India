import React from "react";
import { Download, ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function TweeterWhizzerDualCones() {
  return (
      <main className="relative bg-white text-neutral-900">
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
              Tweeter / Whizzer / Dual Cones
            </h1>
            <p className="text-neutral-700 text-lg leading-relaxed max-w-xl">
              Wizard designs and manufactures high-precision tweeter, whizzer, and
              dual cones that expand a speaker’s frequency response range — ensuring
              exceptional clarity and brightness in high-frequency reproduction.
              Each unit is crafted to deliver superior acoustic output and seamless
              tonal balance.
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
              src="/images/ProductVideoSections/Tweeter-1.png"
              alt="Tweeter / Whizzer / Dual Cones"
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
            <h2 className="text-3xl font-bold">
              Extended Frequency. Exceptional Clarity.
            </h2>
            <p className="text-neutral-700 leading-relaxed">
              Designed to cover the upper end of the frequency spectrum, Wizard’s
              Tweeter / Whizzer / Dual Cones enhance the treble response of
              full-range speakers. Each cone is precisely optimized in shape,
              size, and material to ensure a smooth transition between mid and
              high frequencies, eliminating harshness and distortion.
            </p>

            <ul className="space-y-3">
              {[
                "Ideal for full-range and single-driver loudspeakers",
                "Available in both paper and fabric materials",
                "Optimized geometry for extended high-frequency performance",
                "Perfect tonal integration with main cone",
                "Engineered to meet specific OEM sound requirements",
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
              src="/images/ProductVideoSections/fbs.png"
              alt="Tweeter cone manufacturing"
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
                  ["Material Options", "Paper / Fabric (cotton, synthetic blends)"],
                  ["Available Diameters", "1.5’’ – 5’’"],
                  ["Applications", "Full-Range Speakers, Radios, Compact Systems"],
                  ["Design Type", "Tweeter / Whizzer / Dual Cones"],
                  ["Acoustic Role", "Extends upper frequency range"],
                  ["Mounting", "Voice coil junction or cone center"],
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
              "/images/ProductVideoSections/Tweeter-1.png",
              "/images/ProductVideoSections/paper-cones.png",
              "/images/ProductVideoSections/fbs.png",
              "/images/ProductVideoSections/fsc.png",
              "/images/ProductVideoSections/rsc.png",
              "/images/ProductVideoSections/ds.png",
            ].map((src, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl shadow hover:shadow-lg transition"
              >
                <img
                  src={src}
                  alt={`Tweeter cone ${i + 1}`}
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
              Perfect Harmony Across Every Frequency.
            </h2>
            <p className="text-neutral-300 max-w-2xl">
              With Wizard’s Tweeter / Whizzer / Dual Cones, your speakers achieve
              unmatched frequency precision and tonal balance — engineered for
              detail, clarity, and professional-grade sound.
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
