import React, { useState } from "react";

const PartnerForm = () => {
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowThankYou(true);
    setTimeout(() => setShowThankYou(false), 2000);
  };

  return (
<section
  className="relative text-white overflow-hidden"
  style={{
    background: "linear-gradient(180deg, #2B2B2B 0%, #1E1E1E 70%, #141414 100%)",
  }}
>

      {/* ✅ Thank You Popup */}
      {showThankYou && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white text-black rounded-2xl shadow-2xl px-10 py-10 text-center animate-fade-in">
            <h3 className="text-3xl font-bold mb-2">Thank you!</h3>
            <p className="text-gray-600 text-sm">
              Your message has been submitted successfully.  
              We’ll get back to you shortly.
            </p>
          </div>
        </div>
      )}

      {/* 🧭 Layout: Left Text + Right Form */}
      <div className="max-w-[1150px] mx-auto px-6 md:px-10 lg:px-0 py-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* --- LEFT CONTENT --- */}
        <div className="flex flex-col justify-center">
          <p className="text-sm md:text-base uppercase tracking-wider text-gray-200 mb-6">
            → Collaborate with Wizard India
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-[1.15] tracking-tight">
            Partner With Us
          </h2>

          <p className="text-gray-300 text-base leading-relaxed max-w-[480px]">
            Join hands with Wizard to explore new opportunities, share expertise,
            and create lasting value through collaboration.
          </p>
        </div>

        {/* --- RIGHT FORM --- */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
        >
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="text-xs text-gray-400">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="eg. John Doe"
              required
              className="w-full bg-transparent border border-white/30 rounded-lg mt-2 px-5 py-3 placeholder-gray-400 text-white focus:outline-none focus:border-white/70 transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="text-xs text-gray-400">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="eg. johndoe@gmail.com"
              required
              className="w-full bg-transparent border border-white/30 rounded-lg mt-2 px-5 py-3 placeholder-gray-400 text-white focus:outline-none focus:border-white/70 transition-all"
            />
          </div>

          {/* Company */}
          <div>
            <label htmlFor="company" className="text-xs text-gray-400">
              Company Name
            </label>
            <input
              id="company"
              type="text"
              placeholder="Your Company Name"
              className="w-full bg-transparent border border-white/30 rounded-lg mt-2 px-5 py-3 placeholder-gray-400 text-white focus:outline-none focus:border-white/70 transition-all"
            />
          </div>

          {/* Subject */}
          <div>
            <label htmlFor="subject" className="text-xs text-gray-400">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              placeholder="How can we help?"
              className="w-full bg-transparent border border-white/30 rounded-lg mt-2 px-5 py-3 placeholder-gray-400 text-white focus:outline-none focus:border-white/70 transition-all"
            />
          </div>

          {/* Message */}
          <div className="md:col-span-2">
            <label htmlFor="message" className="text-xs text-gray-400">
              Message
            </label>
            <textarea
              id="message"
              rows="5"
              placeholder="Tell us about your requirements..."
              required
              className="w-full bg-transparent border border-white/30 rounded-lg mt-2 px-5 py-4 placeholder-gray-400 text-white focus:outline-none focus:border-white/70 transition-all"
            ></textarea>
          </div>

          {/* Button */}
          <div className="md:col-span-2 flex justify-start mt-3">
            <button
              type="submit"
              className="bg-white text-black font-semibold rounded-full px-10 py-3 hover:bg-gray-200 transition-all duration-300"
            >
              Send →
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default PartnerForm;
