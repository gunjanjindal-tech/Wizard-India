import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    name: "Full Paper Cones / Guitar Cones",
    image: "/images/full-paper-cones-2.png",
    link: "/products/full-paper-cones",
  },
  {
    name: "Fabric Surround Cones",
    image: "/images/fabric-surround-cones.png",
    link: "/products/fabric-surround-cones",
  },
  {
    name: "Rubber Surround Cones",
    image: "/images/rubber-surround-cones.png",
    link: "/products/rubber-surround-cones",
  },
  {
    name: "Foam Surround Cones",
    image: "/images/foam-surround-cones.png",
    link: "/products/foam-surround-cones",
  },
  {
    name: "Dampers / Spiders",
    image: "/images/dampers-spiders.png",
    link: "/products/dampers-spiders",
  },
  {
    name: "Dustcaps",
    image: "/images/dustcaps.png",
    link: "/products/dustcaps",
  },
  {
    name: "Tweeter / Whizzer / Dual Cones",
    image: "/images/tweeter-whizzer-dual-cones.png",
    link: "/products/tweeter-whizzer-dual-cones",
  },
];

export default function ProductsGrid() {
  return (
    <section className="bg-[#1E1E1E] text-white py-5 overflow-x-hidden">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* White Container */}
        <div className="bg-white rounded-lg shadow-lg px-6 sm:px-8 md:px-10 lg:px-12 py-12 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-10 md:gap-x-14 lg:gap-x-16 xl:gap-x-20 gap-y-10">
            {products.map((product, index) => (
              <Link
                key={index}
                to={product.link}
                className="flex items-center h-[150px] bg-white cursor-pointer hover:opacity-90 transition-all duration-300"
              >
                {/* Image */}
                <div className="flex-shrink-0 w-[150px] h-[150px] bg-[#202020] overflow-hidden rounded-sm">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 "
                  />
                </div>

                {/* Text */}
                <div className="flex flex-col justify-center pl-3 sm:pl-2 lg:pl-2 h-full">
                  <h3 className="text-[14px] sm:text-[15px] text-[#202020] font-medium leading-snug md:whitespace-normal  break-words ">
                    {product.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* --- Bottom Stats Section --- */}
        <div className="text-center text-white mt-12 relative">
          {/* Tagline */}
          <p className="text-sm max-w-[950px] mx-auto leading-relaxed tracking-wide mb-8">
            Leading manufacturer of premium speaker components, delivering
            precision-engineered soft parts for the audio industry worldwide
          </p>

          {/* Stats Row with Vertical Dividers */}
          <div className="flex justify-center items-center text-center gap-12 md:gap-20">
            <div className="flex flex-col items-center">
              <p className="text-4xl font-bold">60+</p>
              <p className="text-sm text-gray-200">Years Legacy</p>
            </div>

            <div className="hidden md:block h-12 w-px bg-white"></div>

            <div className="flex flex-col items-center group relative">
              <p className="text-4xl font-bold group-hover:text-white relative">
                50+
                <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
              </p>
              <p className="text-sm text-gray-200">Countries Served</p>
            </div>

            <div className="hidden md:block h-12 w-px bg-white"></div>

            <div className="flex flex-col items-center">
              <p className="text-4xl font-bold">1M+</p>
              <p className="text-sm text-gray-200">Units Annually</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            <Link
              to="/product-details"
              className="bg-white text-black text-sm font-semibold rounded-full px-10 py-4 hover:bg-black hover:text-white hover:border border-white transition-all"
            >
              Explore Products →
            </Link>
            <Link
              to="/about"
              className="border border-white text-white text-sm font-semibold rounded-full px-10 py-4 hover:bg-white hover:text-black transition-all"
            >
              Our Story →
            </Link>
          </div>

          {/* Scroll Down Indicator */}
          <div className="absolute left-1/2 mt-20 transform -translate-x-1/2 flex flex-col items-center space-y-1 animate-bounce">
            <span className="text-sm tracking-widest text-white">
              SCROLL DOWN ↓
            </span>
          </div>
        </div>
      </div>

      {/* 🔹 Full-width thin white line at the very bottom */}
      <div className="w-full h-[1px] bg-white/90 mt-40"></div>
    </section>
  );
}
