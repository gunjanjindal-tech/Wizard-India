import React from "react";
import { Link } from "react-router-dom";
import ProductEnquiry from "./ProductEnquiry";
import WizardGroups from "../components/WizardGroups";

const AutomotiveProducts = () => {
  return (
    <div className="bg-[#1E1E1E] text-white">
   {/* Header */}
<div className="max-w-6xl mx-auto px-4 pt-16 mb-8">
  {/* Breadcrumb */}
  <p className="text-sm md:text-base uppercase tracking-wider text-gray-100 mb-4">
    → Automotive Industry / Products
  </p>

  {/* Page Title */}
  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
    Expansion into the Automotive Industry
  </h1>
</div>

{/* Main section */}
<section className="max-w-6xl mx-auto px-4 pb-12">
  <p className="text-white leading-relaxed mb-6">
    In 2017, the company reached a pivotal milestone in its evolution,
    expanding its expertise into the automotive sector with a distinct
    focus on high-end speaker components.
  </p>
  <p className="text-white leading-relaxed mb-6">
    This strategic move introduced a sophisticated line of products
    engineered for exceptional sound clarity, lasting durability, and
    seamless vehicle integration — serving both OEM and aftermarket
    partners.
  </p>
  <p className="text-white leading-relaxed mb-10">
    Supporting this diversification was a comprehensive modernization of
    the manufacturing facilities, featuring precision molding systems,
    automated assembly lines, and advanced testing capabilities. These
    enhancements reinforced the company’s commitment to consistent
    quality, technological innovation, and industry-leading performance
    across every product line.
              </p>
              <div className="rounded-xl overflow-hidden shadow-lg mb-12">
          <img
            src="/images/automotive.png"
            alt="Automotive Industry Speaker"
            className="w-full h-auto object-cover"
          />
        </div>
</section>


      {/* Product Enquiry Section */}
      <section className="bg-[#1E1E1E]  pt-16">
       <ProductEnquiry/>
      </section>

      {/* Wizard Groups Section */}
      <section className=" bg-[#1E1E1E]">
       <WizardGroups/>
      </section>
    </div>
  );
};

export default AutomotiveProducts;
