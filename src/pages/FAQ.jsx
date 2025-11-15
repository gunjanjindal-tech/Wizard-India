import React from "react";

const FAQ = () => {
  const faqs = [
    {
      q: "What products does Wizard India manufacture?",
      a: "Wizard India specializes in manufacturing loudspeaker components such as full paper cones, fabric surrounds, rubber surrounds, foam surrounds, dampers (spiders), dustcaps, and tweeter/whizzer/dual cones.",
    },
    {
      q: "What sizes are available for your cones and surrounds?",
      a: "We offer our cones and surrounds in sizes ranging from 3” to 18”, in both pressed and non-pressed variants.",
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
    {
      q: "Where is Wizard India located?",
      a: "Our facility is in Jaipur, Rajasthan, India (Sanganer / Dada Bari area).",
    },
    {
      q: "When was Wizard India founded?",
      a: "Wizard India traces its roots back to 1963 in the paper business and now focuses on loudspeaker component manufacturing.",
    },
    {
      q: "How can I request a quote or place an order?",
      a: "You can contact us via email or phone (as listed on the Contact Us page), or use the inquiry form on our website to send specifications and requirements.",
    },
    {
      q: "Do you export internationally?",
      a: "Yes, Wizard India exports its products to multiple regions globally.",
    },
    {
      q: "What is your quality assurance process?",
      a: "Every component is subjected to strict quality checks—on material selection, coating, stiffness, durability, and acoustic performance—before dispatch to ensure consistency and reliability.",
    },
    {
      q: "What are your payment terms and lead times?",
      a: "Payment terms, lead times, and shipping details depend on order size and customer location. Please get in touch with our sales team for tailored terms.",
    },
    {
      q: "Do you provide technical support or product consultation?",
      a: "Yes, we offer technical support and consultation to help you select the right component specifications for your speaker application.",
    },
  ];

  return (
<section className="relative overflow-hidden bg-[#1E1E1E] text-white py-24 w-full">
  <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
    {/* Header */}
    <div className="mb-14">
      <p className="text-sm md:text-lg text-white uppercase tracking-wider mb-6">
        → FAQ's
      </p>
      <h2 className="text-3xl md:text-3xl lg:text-4xl font-bold leading-tight">
        Frequently Asked Questions
      </h2>
    </div>

    {/* FAQ list aligned precisely below “k” */}
    <div className="lg:ml-[16rem] md:ml-[6rem] space-y-10 transition-all">
      {faqs.map((item, i) => (
        <div key={i} className="border-b border-white/20 pb-8">
          <h3 className="text-md md:text-md lg:text-xl font-semibold mb-2">
            {i + 1}. {item.q}
          </h3>
          <p className="text-sm md:text-base lg:text-md text-white/90 leading-relaxed">
            {item.a}
          </p>
        </div>
      ))}
    </div>
      </div>
       {/* 🔹 Full-width thin white line at the very bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/90"></div>
</section>



  );
};

export default FAQ;
