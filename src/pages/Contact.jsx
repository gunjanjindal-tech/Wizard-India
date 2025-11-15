import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import ProductEnquiry from "./ProductEnquiry";

const Contact = () => {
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

  return (
    <section className="relative overflow-hidden">
      {/* --- CONTACT / PARTNER WITH US SECTION --- */}
      <div className="w-full bg-[#1E1E1E] text-white flex justify-center">
        <div className="w-full max-w-[950px] px-6 md:px-10 lg:px-0 py-24">
          <p className="text-sm md:text-base uppercase tracking-wider text-gray-300 mb-8">
            → Contact Us
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Partner With Us
          </h2>

          <p className="text-sm md:text-base text-gray-300 mb-12 leading-relaxed">
            Join hands with Wizard to explore new opportunities, share
            expertise, and create lasting value through collaboration.
          </p>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                placeholder="eg. John Doe"
                className="w-full bg-transparent border border-white/70 rounded-xl mt-2 px-6 py-3 placeholder-gray text-white focus:outline-none focus:border-white"
              />
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="eg. johndoe@gmail.com"
                className="w-full bg-transparent border border-white/70 rounded-xl mt-2 px-6 py-3 placeholder-gray text-white focus:outline-none focus:border-white"
              />
            </div>
            <div>
              <label htmlFor="company">Company Name</label>
              <input
                id="company"
                type="text"
                placeholder="Your Company Name"
                className="w-full bg-transparent border border-white/70 rounded-xl mt-2 px-6 py-3 placeholder-gray text-white focus:outline-none focus:border-white"
              />
            </div>
            <div>
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                placeholder="How can we help?"
                className="w-full bg-transparent border border-white/70 rounded-xl mt-2 px-6 py-3 placeholder-gray text-white focus:outline-none focus:border-white"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="message" className="block text-white mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                placeholder="Tell us about your requirements..."
                className="w-full bg-transparent border border-white/70 rounded-2xl px-6 py-4 placeholder-white/70 text-white focus:outline-none focus:border-white"
              ></textarea>
            </div>

            <div className="md:col-span-2 text-left">
              <button
                type="submit"
                className="bg-white text-black font-medium rounded-full px-10 py-3 hover:bg-gray-200 transition-all duration-300"
              >
                Send →
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="lg:max-w-[950px] mx-auto ">
        <ProductEnquiry />
      </div>

      <div className="w-full max-w-[950px] mx-auto px-6 md:px-10 lg:px-0 py-24">
         <p className="text-sm md:text-base uppercase tracking-wider text-gray-300 mb-8">
            → WIZARD GROUPS
          </p>

          <h2 className="text-3xl md:text-3xl lg:text-4xl font-bold mb-4">
            Our Groups / Associated Companies
          </h2>

          <p className="text-sm md:text-md text-gray-300 mb-12 leading-relaxed">
           Wizard is part of a strong network of group and associated companies that work together to deliver innovative, high-quality solutions for the audio industry. Each company specializes in its own area of expertise, enabling us to combine strengths, share knowledge, and create products that meet the highest global standards. This collaboration ensures reliability, consistency, and long-term value for our clients worldwide.
          </p>
        <img src="/images/Group146.png"
          alt="Wizard Groups"
          className=""
        />
      </div>

        {/* --- BOTTOM LINE --- */}
      <div className="w-full h-[1px] bg-white/90"></div>
    </section>
  );
};

export default Contact;
