import React, { useState } from "react";
import { CheckCircle } from "lucide-react";

const ProductEnquiry = () => {
  const [fileNames, setFileNames] = useState([]);
  const [showThankYou, setShowThankYou] = useState(false);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    setFileNames(files.map((file) => file.name));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowThankYou(true);
    setTimeout(() => setShowThankYou(false), 3000);
  };

  return (
    <section className="bg-white text-black relative overflow-hidden">
      {/* ✅ Thank You Popup */}
      {showThankYou && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-10 md:p-14 text-center max-w-lg md:max-w-2xl mx-auto animate-fade-in scale-100 md:scale-105 transition-transform duration-300">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-full border-[5px] md:border-[6px] border-black">
                <CheckCircle size={50} strokeWidth={2.5} className="md:w-[60px] md:h-[60px]" />
              </div>
            </div>
            <h3 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4 tracking-tight">
              Thank you!
            </h3>
            <p className="text-gray-600 text-sm md:text-lg leading-relaxed md:px-4">
              Your enquiry has been successfully submitted.
              <br className="hidden lg:block" />
              <span className="lg:inline"> Our team will review your request and get back to you shortly.</span>
            </p>
          </div>
        </div>
      )}

      {/* --- ENQUIRY FORM --- */}
      <div className="product-form max-w-[1200px] bg-white py-8 px-8 md:px-20 mx-auto rounded-lg">

        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center ">
          Product Enquiry
        </h2>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
          {/* Full Name */}
          <div className="flex flex-col">
            <label htmlFor="fullName" className="text-sm text-gray-700 mb-2">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="John Doe"
              className="border border-gray-400 rounded-2xl px-4 py-3 text-sm placeholder-black/70 focus:outline-none focus:border-black"
            />
          </div>

          {/* Company */}
          <div className="flex flex-col">
            <label htmlFor="company" className="text-sm text-gray-700 mb-2">
              Company / Organization Name
            </label>
            <input
              id="company"
              type="text"
              placeholder="Your Company / Organization Name"
              className="border border-gray-400 rounded-2xl px-4 py-3 text-sm placeholder-black/70 focus:outline-none focus:border-black"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label htmlFor="email" className="text-sm text-gray-700 mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="john.doe@gmail.com"
              className="border border-gray-400 rounded-2xl px-4 py-3 text-sm placeholder-black/70 focus:outline-none focus:border-black"
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col">
            <label htmlFor="phone" className="text-sm text-gray-700 mb-2">
              Phone / WhatsApp Number
            </label>
            <input
              id="phone"
              type="text"
              placeholder="+91 99999 99999"
              className="border border-gray-400 rounded-2xl px-4 py-3 text-sm placeholder-black/70 focus:outline-none focus:border-black"
            />
          </div>

          {/* Country */}
          <div className="flex flex-col">
            <label htmlFor="country" className="text-sm text-gray-700 mb-2">
              Country / Location
            </label>
            <input
              id="country"
              type="text"
              placeholder="India"
              className="border border-gray-400 rounded-2xl px-4 py-3 text-sm placeholder-black/70 focus:outline-none focus:border-black"
            />
          </div>

          {/* Product Category */}
          <div className="flex flex-col">
            <label htmlFor="category" className="text-sm text-gray-700 mb-2">
              Product Category
            </label>
            <select
              id="category"
              className="border border-gray-300 rounded-md px-4 py-3 text-sm text-gray-600 focus:outline-none focus:border-black"
            >
              <option value="">Select Product Category</option>
              <option>Cones</option>
              <option>Surrounds / Fabric / Rubber / Foam</option>
              <option>Dampers / Spiders</option>
              <option>Dustcaps</option>
              <option>Tweeter / Whizzer / Dual Cones</option>
              <option>Other (please specify)</option>
            </select>
          </div>

          {/* Product Size */}
          <div className="flex flex-col">
            <label htmlFor="size" className="text-sm text-gray-700 mb-2">
              Product Size / Dimensions
            </label>
            <input
              id="size"
              type="text"
              placeholder="e.g. 12” / 18”"
              className="border border-gray-400 rounded-2xl px-4 py-3 text-sm placeholder-black/70 focus:outline-none focus:border-black"
            />
          </div>

          {/* Material Preference */}
          <div className="flex flex-col">
            <label htmlFor="material" className="text-sm text-gray-700 mb-2">
              Material Preference
            </label>
            <select
              id="material"
              className="border border-gray-300 rounded-md px-4 py-3 text-sm text-gray-600 focus:outline-none focus:border-black"
            >
              <option value="">Select Material Preference</option>
              <option>Paper</option>
              <option>Fabric</option>
              <option>Rubber</option>
              <option>Foam</option>
              <option>Custom</option>
            </select>
          </div>

          {/* Quantity */}
          <div className="flex flex-col">
            <label htmlFor="quantity" className="text-sm text-gray-700 mb-2">
              Quantity Required
            </label>
            <input
              id="quantity"
              type="text"
              placeholder="e.g. 10,000"
              className="border border-gray-400 rounded-2xl px-4 py-3 text-sm placeholder-black/70 focus:outline-none focus:border-black"
            />
          </div>

          {/* Preferred Contact Method */}
          <div className="flex flex-col">
            <label className="text-sm text-gray-700 mb-2">
              Preferred Contact Method
            </label>
            <div className="flex gap-4 flex-wrap">
              <label className="flex items-center gap-2 text-sm text-gray-700 ">
                <input type="checkbox" className="accent-black " /> Email
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" className="accent-black" /> Phone
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" className="accent-black" /> WhatsApp
              </label>
            </div>
          </div>

          {/* Additional Specifications */}
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="specs" className="text-sm text-gray-700 mb-2">
              Additional Specifications
            </label>
            <textarea
              id="specs"
              rows="4"
              placeholder="Write here..."
              className="border border-gray-400 rounded-2xl px-4 py-3 text-sm placeholder-black/70 focus:outline-none focus:border-black"
            ></textarea>
          </div>

          {/* Upload Files */}
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="upload" className="text-sm text-gray-700 mb-2">
              Upload Files
            </label>
            <div className="border border-gray-400 rounded-md py-6 px-4 flex flex-col items-center justify-center text-center hover:border-black transition cursor-pointer relative rounded-2xl">
              <input
                id="upload"
                type="file"
                multiple
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer rounded-2xl"
              />
              {fileNames.length > 0 ? (
                <ul className="text-gray-600 text-sm">
                  {fileNames.map((name, index) => (
                    <li key={index}>📎 {name}</li>
                  ))}
                </ul>
              ) : (
                <span className="text-gray-700 text-sm">
                  📎 Attach drawings, specifications, or images
                </span>
              )}
            </div>
          </div>

          {/* Consent */}
          <div className="md:col-span-2 flex items-start gap-3 mt-2">
            <input type="checkbox" id="consent" className="mt-1 accent-black" />
            <label
              htmlFor="consent"
              className="text-gray-600 text-sm leading-tight"
            >
              I agree to share my details with Wizard India Pvt. Ltd.
            </label>
          </div>

          {/* Submit */}
          <div className="md:col-span-2 text-center mt-1">
            <button
              type="submit"
              className="bg-black text-white font-semibold px-10 py-3 rounded-full hover:bg-gray-800 transition-all"
            >
              Send →
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ProductEnquiry;



