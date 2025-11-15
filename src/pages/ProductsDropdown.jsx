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

export default function ProductsDropdown() {
  return (
    <div className="absolute left-0 top-full mt-4 bg-white rounded-xl shadow-xl border border-gray-100 w-[900px] p-8 z-50">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">
        {products.map((product, index) => (
          <Link
            key={index}
            to={product.link}
            className="flex items-center group cursor-pointer"
          >
            {/* Image */}
            <div className="flex-shrink-0 w-[100px] h-[100px] bg-[#202020] overflow-hidden rounded-md">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Text */}
            <div className="flex flex-col justify-center pl-4">
              <h3 className="text-[14px] sm:text-[15px] text-[#202020] font-medium leading-snug whitespace-normal sm:whitespace-nowrap group-hover:underline">
                {product.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
