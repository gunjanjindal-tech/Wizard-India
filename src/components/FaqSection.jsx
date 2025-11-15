import React from "react";
import { Link } from "react-router-dom"; // ✅ you missed this import

const FaqSection = () => {
  const faqs = [
    {
      q: "What products does Wizard India manufacture?",
      a: "Wizard India specializes in manufacturing loudspeaker components such as full paper cones, fabric surrounds, rubber surrounds, foam surrounds, dampers (spiders), dustcaps, and tweeter/whizzer/dual cones.",
    },
    {
      q: "What sizes are available for your cones and surrounds?",
      a: "We offer our cones and surrounds in sizes ranging from 8” to 18”, in both pressed and non-pressed variants.",
    },
    {
      q: "What materials do you use for the components?",
      a: "We use a variety of materials including paper, cotton, polyester-cotton blends, and specialized fabrics. For surrounds, we also use rubber and foam formulations.",
    },
    {
      q: "Can you customize components based on specifications?",
      a: "Yes, we offer customization in terms of stiffness, damping, grammage, mesh, and coating to suit client requirements.",
    },
    {
      q: "What markets do you serve?",
      a: "We supply components for PA systems, musical instruments (e.g. guitar speakers), automobile speakers, multimedia/TV speakers, and full-range drivers.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#1E1E1E] text-white py-24 w-full">
      <div className="relative z-10 max-w-[1150px] mx-auto px-6 md:px-12 lg:px-0">
        {/* Header */}
        <div className="mb-16">
          <p className="text-sm md:text-base uppercase tracking-wider text-gray-200 mb-6">
            → FAQ’s
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ list */}
        <div className="lg:ml-[14rem] md:ml-[6rem] space-y-10">
          {faqs.map((item, i) => (
            <div key={i} className="border-b border-white/20 pb-8">
              <h3 className="text-base md:text-lg lg:text-xl font-semibold mb-3">
                {i + 1}. {item.q}
              </h3>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-[850px]">
                {item.a}
              </p>
            </div>
          ))}
        </div>

        {/* Button (aligned under FAQs) */}
        <div className="lg:ml-[14rem] md:ml-[6rem] mt-12">
          <Link
            to="/Faq"
            className="inline-block bg-white text-black font-medium rounded-full px-8 py-3 text-sm hover:bg-gray-200 transition-all duration-300"
          >
            See All FAQ’s →
          </Link>
        </div>
      </div>

    
    </section>
  );
};

export default FaqSection;
