import React, { useState } from "react";
import { CheckCircle, Play } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import ProductEnquiry from "./ProductEnquiry";

export default function ProductDetails() {
  const [showThankYou, setShowThankYou] = useState(false);
  const [fileNames, setFileNames] = useState(
    "📎 Attach drawings, specifications, or images"
  );

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const names = files.map((f) => f.name).join(", ");
      setFileNames(
        names.length > 100 ? names.slice(0, 100) + "..." : "📎 " + names
      );
    } else {
      setFileNames("📎 Attach drawings, specifications, or images");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowThankYou(true);
    setTimeout(() => setShowThankYou(false), 2000);
  };

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  return (
    <section className="bg-[#1E1E1E] text-white overflow-hidden">
      {/* --- HERO SLIDER --- */}
      <div className="relative w-full overflow-hidden">
        <Slider {...sliderSettings}>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="relative">
              <img
                src="/images/full-paper-cones.png"
                alt={`Cone Slide ${i}`}
                className="w-full h-[350px] md:h-[500px] lg:h-[550px] object-cover"
              />
              <div className="absolute inset-0 bg-black/30"></div>
            </div>
          ))}
        </Slider>
      </div>

      {/* --- PRODUCT DETAILS SECTION (WHITE BACKGROUND) --- */}
      <div className="w-full bg-white text-black flex justify-center">
        <div className="w-full max-w-[950px] px-6 md:px-10 lg:px-0 py-24">
          {/* Header */}
          <p className="text-sm md:text-base uppercase tracking-wider text-black mb-8">
            → Product Details
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Full Paper Cones / Guitar Cones
          </h1>

          {/* Description */}
          <div className="text-gray-700 text-sm md:text-base leading-relaxed space-y-4 mb-10">
            <p>
              Wizard manufactures high-quality paper cones in sizes ranging from
              8” to 18”, using both pressed and non-pressed methods.
            </p>
            <p>
              By carefully balancing low weight with optimal stiffness and
              damping, our cones are ideally suited for low-wattage PA systems
              and guitar speakers.
            </p>
            <p>
              The characteristics of cone paper can be customized through
              specialized treatments and chemical additives.
            </p>
            <p>
              We take meticulous care in selecting the right paper pulp for each
              application, ensuring superior performance.
            </p>
            <p>
              Additional treatments—such as enhancing stiffness, improving
              damping, and applying waterproofing—are also incorporated to
              deliver durability and precise sound quality.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-4">
            <Link
              to="/product-enquiry"
              className="bg-black text-white text-sm font-medium rounded-full px-8 py-3 hover:bg-white hover:text-black hover:border border-black transition-all"
            >
              Product Enquiry Now →
            </Link>

            <a
              href="#similar"
              className="border border-black text-black text-sm font-medium rounded-full px-8 py-3 hover:bg-black hover:text-white transition-all"
            >
              Explore Similar Collection →
            </a>
          </div>
        </div>
      </div>

      {/* --- VIDEO SECTION (as per Figma) --- */}
      <div className="bg-white pb-20 flex justify-center">
        <div className="relative max-w-[1050px] w-full px-6 md:px-10">
          <div className="relative overflow-hidden rounded-lg shadow-xl group">
            <img
              src="/images/full-paper-cones.png"
              alt="Product video thumbnail"
              className="w-full h-[480px] md:h-[520px] object-cover"
            />
            <div className="absolute inset-0 bg-[#2c2c2c]   transition-all duration-300 flex items-center justify-center">
              <button
                aria-label="Play video"
                className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/10  border border-white/40 flex items-center justify-center"
              >
                <Play size={40} strokeWidth={2} className="text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- WHITE CONTENT SECTIONS --- */}
      <div className="bg-white text-black">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0 py-20 space-y-20">
          {/* Section 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-16 max-w-[1200px] mx-auto px-6 md:px-10 py-16">
            {/* Text */}
            <div className="max-w-[600px]">
              <h3 className="text-3xl md:text-4xl font-semibold mb-5 text-[#202020] leading-snug">
                Features 1
              </h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed ">
                Wizard manufactures high-quality paper cones in sizes ranging
                from 8” to 18”, using both pressed and non-pressed methods.
              </p>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4">
                By carefully balancing low weight with optimal stiffness and
                damping, our cones are ideally suited for low-wattage PA systems
                and guitar speakers.
              </p>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                The characteristics of cone paper can be customized through
                specialized treatments and chemical additives.
              </p>
            </div>

            {/* Image */}
            <div className="flex justify-center md:justify-end">
              <img
                src="/images/full-paper-cones-2.png"
                alt="Auto CAD CAM"
                className="rounded-lg object-cover w-full"
              />
            </div>
          </div>
          {/* Section 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <img
              src="/images/product-details.png"
              alt="Cones Frequency Measurement"
              className="rounded-lg object-cover w-full order-2 md:order-1"
            />
            <div className="order-1 md:order-2">
              <h3 className="text-4xl font-semibold mb-3 leading-snug">
                Features 2
              </h3>
              <p className="text-[#202020]  font-light text-[16px] md:text-[17px] leading-relaxed">
                Wizard manufactures high-quality paper cones in sizes ranging
                from 8’’ to 18’’, using both pressed and non-pressed methods. By
                carefully balancing low weight with optimal stiffness and
                damping, our cones are ideally suited for low-wattage PA systems
                and guitar speakers.
              </p>
              <p className="text-[#202020] font-light text-[16px] md:text-[17px] leading-relaxed mt-4">
                The characteristics of cone paper can be customized through
                specialized treatments and chemical additives.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-4xl font-semibold mb-3 leading-snug">
                Features 3
              </h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                Wizard manufactures high-quality paper cones in sizes ranging
                from 8’’ to 18’’, using both pressed and non-pressed methods. By
                carefully balancing low weight with optimal stiffness and
                damping, our cones are ideally suited for low-wattage PA systems
                and guitar speakers.
              </p>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed mt-4">
                The characteristics of cone paper can be customized through
                specialized treatments and chemical additives.
              </p>
            </div>
            <img
              src="/images/full-paper-cones-2.png"
              alt="Research and Development Section"
              className="rounded-lg object-cover w-full"
            />
          </div>

          {/* Section 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <img
              src="/images/product-details.png"
              alt="Tool Design"
              className="rounded-lg object-cover w-full order-2 md:order-1"
            />
            <div className="order-1 md:order-2">
              <h3 className="text-4xl font-semibold mb-3 leading-snug">
                Features 4
              </h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                Wizard manufactures high-quality paper cones in sizes ranging
                from 8’’ to 18’’, using both pressed and non-pressed methods. By
                carefully balancing low weight with optimal stiffness and
                damping, our cones are ideally suited for low-wattage PA systems
                and guitar speakers.
              </p>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed mt-4">
                The characteristics of cone paper can be customized through
                specialized treatments and chemical additives.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:max-w-[950px] mx-auto  py-10">
        <ProductEnquiry />
      </div>

      {/* --- VIDEO SECTION (as per Figma) --- */}
      <div className="bg-[2c2c2c] pb-20 flex justify-center mt-10">
        <div className="relative max-w-[1050px] w-full px-6 md:px-10">
          <div className="relative overflow-hidden rounded-lg shadow-xl group">
            <img
              src="/images/full-paper-cones.png"
              alt="Product video thumbnail"
              className="w-full h-[480px] md:h-[520px] object-cover"
            />
            <div className="absolute inset-0 bg-[#2c2c2c]   transition-all duration-300 flex items-center justify-center">
              <button
                aria-label="Play video"
                className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/10  border border-white/40 flex items-center justify-center"
              >
                <Play size={40} strokeWidth={2} className="text-white" />
              </button>
            </div>
          </div>
        </div>
          </div>
               {/* --- BOTTOM LINE --- */}
      <div className="w-full h-[1px] bg-white/90"></div>
    </section>
  );
}
