import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";



const Product = () => {
  const [showThankYou, setShowThankYou] = useState(false);
  const [fileNames, setFileNames] = useState("📎 Attach drawings, specifications, or images");

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const names = files.map((f) => f.name).join(", ");
      setFileNames(names.length > 100 ? names.slice(0, 100) + "..." : "📎 " + names);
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
    <section className=" bg-white text-black hero-slider">
      {/* --- HERO SECTION WITH RIGHT IMAGE OVERLAY --- */}
     <div className="relative bg-[#1E1E1E] w-full overflow-hidden">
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
      {/* --- PRODUCT INFO --- */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-20">
        <p className="text-sm text-black mb-10 uppercase">→ PRODUCT Details</p>
        <div className="flex gap-30 product-header ">
          <h1 className="text-3xl md:text-4xl lg:text-[2.9rem] font-bold mb-6 whitespace-nowrap ">
            Full Paper Cones / Guitar Cones
          </h1>

          {/* BUTTONS */}
         <div className="flex gap-3 mb-10 flex-nowrap product-buttons">
  <a
    href="/product-enquiry"
    className="bg-black py-4 text-white px-3 rounded-full text-sm whitespace-nowrap hover:bg-gray-800 transition-all inline-block"
  >
    Product Enquiry Now →
  </a>
  <button className="bg-white border border-black text-black px-3 rounded-full text-sm whitespace-nowrap hover:bg-gray-800 transition-all">
    Explore Similar Collection →
  </button>
</div>

        </div>
        {/* DESCRIPTION */}
        <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-[47rem] mb-1">
          Wizard manufactures high-quality paper cones in sizes ranging from 8’’
          to 18’’, using both pressed and non-pressed methods.
        </p>

        <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-[47rem] mb-4">
          By carefully balancing low weight with optimal stiffness and damping,
          our cones are ideally suited for low-wattage PA systems and guitar
          speakers.
        </p>

        <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-[47rem]">
          The characteristics of cone paper can be customized through
          specialized treatments and chemical additives.
        </p>

        <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-[47rem]">
          We take meticulous care in selecting the right paper pulp for each
          application, ensuring superior performance.
        </p>

        <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-[47rem]">
          Additional treatments—such as enhancing stiffness, improving damping,
          and applying waterproofing -are also incorporated to deliver
          durability and precise sound quality.
        </p>
      </div>

      <div className="flex justify-center mx-auto bg-[#1E1E1E] max-w-6xl mb-20 mt-10">
        <img
              src="/images/full-paper-cones.png"
              alt="Cone Set 1"
              className="lg:object-contain lg:max-w-6xl h-[550px]  object-contain w-full"
            />
      </div>

      {/* --- FEATURE SECTIONS --- */}
   <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0 space-y-20">

  {/* Feature 1 — image right, text left */}
  <div className="grid md:grid-cols-2 gap-50 items-center product-feature ">
    <div>
      <h3 className="text-3xl font-semibold mb-3">Features 1</h3>
      <p className="text-gray-700 text-sm md:text-base leading-relaxed">
        Wizard manufactures high-quality paper cones in sizes ranging from 8’’ to 18’’, using both pressed and non-pressed methods. By carefully balancing low weight with optimal stiffness and damping, our cones are ideally suited for low-wattage PA systems and guitar speakers. 
            </p>
             <p className="text-gray-700 text-sm md:text-base leading-relaxed mt-4">
       The characteristics of cone paper can be customized through specialized treatments and chemical additives.
      </p>
    </div>
    <div className="relative">
      <img
        src="/images/full-paper-cones-2.png"
        alt="Features 1"
        className="object-cover w-[450px] h-[450px] md:h-[450px]"
      />
      <div className="absolute w-[450px] inset-0 bg-black/40"></div>
    </div>
  </div>

  {/* Feature 2 — image left, text right */}
 
<div className="grid md:grid-cols-2 gap-50 items-center product-feature feature-reverse">

    <div className="relative">
      <img
        src="/images/product-details.png"
        alt="Features 2"
        className="object-cover w-[450px] h-[450px] md:h-[450px]"
      />
      <div className="absolute w-[450px] inset-0 bg-black/40"></div>
    </div>
    <div>
      <h3 className="text-3xl font-semibold mb-3">Features 2</h3>
     <p className="text-gray-700 text-sm md:text-base leading-relaxed">
        Wizard manufactures high-quality paper cones in sizes ranging from 8’’ to 18’’, using both pressed and non-pressed methods. By carefully balancing low weight with optimal stiffness and damping, our cones are ideally suited for low-wattage PA systems and guitar speakers. 
            </p>
             <p className="text-gray-700 text-sm md:text-base leading-relaxed mt-4">
       The characteristics of cone paper can be customized through specialized treatments and chemical additives.
      </p>
    </div>
  </div>

  {/* Feature 3 — image right, text left */}
  <div className="grid md:grid-cols-2 gap-50 items-center product-feature">
    <div>
      <h3 className="text-3xl font-semibold mb-3">Features 3</h3>
      <p className="text-gray-700 text-sm md:text-base leading-relaxed">
        Wizard manufactures high-quality paper cones in sizes ranging from 8’’ to 18’’, using both pressed and non-pressed methods. By carefully balancing low weight with optimal stiffness and damping, our cones are ideally suited for low-wattage PA systems and guitar speakers. 
            </p>
             <p className="text-gray-700 text-sm md:text-base leading-relaxed mt-4">
       The characteristics of cone paper can be customized through specialized treatments and chemical additives.
      </p>
    </div>
    <div className="relative">
      <img
        src="/images/full-paper-cones-2.png"
        alt="Features 3"
        className="object-cover w-[450px] h-[450px] md:h-[450px]"
      />
      <div className="absolute w-[450px] inset-0 bg-black/40"></div>
    </div>
  </div>

  {/* Feature 4 — image left, text right */}
<div className="grid md:grid-cols-2 gap-50 items-center product-feature feature-reverse">

    <div className="relative">
      <img
        src="/images/product-details.png"
        alt="Features 4"
        className="object-cover w-[450px] h-[450px] md:h-[450px]"
      />
      <div className="absolute w-[450px] inset-0 bg-black/40"></div>
    </div>
    <div>
      <h3 className="text-3xl font-semibold mb-3">Features 4</h3>
      <p className="text-gray-700 text-sm md:text-base leading-relaxed">
        Wizard manufactures high-quality paper cones in sizes ranging from 8’’ to 18’’, using both pressed and non-pressed methods. By carefully balancing low weight with optimal stiffness and damping, our cones are ideally suited for low-wattage PA systems and guitar speakers. 
            </p>
             <p className="text-gray-700 text-sm md:text-base leading-relaxed mt-4">
       The characteristics of cone paper can be customized through specialized treatments and chemical additives.
      </p>
    </div>
  </div>

</div>



      {/* --- ENQUIRY FORM --- */}
      <div className="bg-[#1C1C1C] text-white py-20 mt-20">
        <div className="max-w-[1200px] bg-white py-20 px-8 md:px-20 mx-auto rounded-lg">
          <h2 className="text-3xl md:text-4xl text-black font-bold mb-10 text-center">
            Product Enquiry
          </h2>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-2">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-black"
              />
            </div>

            {/* Company */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-2">
                Company / Organization Name
              </label>
              <input
                type="text"
                placeholder="Your Company Name"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-black"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-2">Email Address</label>
              <input
                type="email"
                placeholder="john.doe@gmail.com"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-black"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-2">
                Phone / WhatsApp Number
              </label>
              <input
                type="text"
                placeholder="+91 99999 99999"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-black"
              />
            </div>

            {/* Country */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-2">
                Country / Location
              </label>
              <input
                type="text"
                placeholder="India"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-black"
              />
            </div>

            {/* Product Category */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-2">
                Product Category
              </label>
              <select className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-black text-gray-600">
                <option>Select Product Category</option>
                <option>Cones</option>
                <option>Surrounds / Fabric / Rubber / Foam</option>
                <option>Dampers / Spiders</option>
                <option>Dustcaps</option>
                <option>Tweeter / Whizzer / Dual Cones</option>
                <option>Other (please specify)</option>
              </select>
            </div>

            {/* Size */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-2">
                Product Size / Dimensions
              </label>
              <input
                type="text"
                placeholder="e.g. 12” / 18”"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-black"
              />
            </div>

            {/* Material Preference */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-2">
                Material Preference
              </label>
              <select className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-black text-gray-600">
                <option>Select Material Preference</option>
                <option>Paper</option>
                <option>Fabric</option>
                <option>Rubber</option>
                <option>Foam</option>
                <option>Custom</option>
              </select>
            </div>

            {/* Quantity */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-2">
                Quantity Required
              </label>
              <input
                type="text"
                placeholder="e.g. 10,000"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-black"
              />
            </div>

            {/* Preferred Contact */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-2">
                Preferred Contact Method
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-gray-600 text-sm">
                  <input type="checkbox" className="accent-black" /> Email
                </label>
                <label className="flex items-center gap-2 text-gray-600 text-sm">
                  <input type="checkbox" className="accent-black" /> Phone
                </label>
                <label className="flex items-center gap-2 text-gray-600 text-sm">
                  <input type="checkbox" className="accent-black" /> WhatsApp
                </label>
              </div>
            </div>

            {/* Additional Specs */}
            <div className="flex flex-col md:col-span-2">
              <label className="text-sm text-gray-600 mb-2">
                Additional Specifications
              </label>
              <textarea
                rows="4"
                placeholder="Write here..."
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-black"
              ></textarea>
            </div>

            {/* File Upload */}
            <div className="flex flex-col md:col-span-2">
              <label className="text-sm text-gray-600 mb-2">Upload Files</label>
              <div className="border border-gray-300 rounded-md py-6 px-4 flex flex-col items-center justify-center text-center hover:border-black transition cursor-pointer relative">
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <span className="text-gray-500 text-sm">{fileNames}</span>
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
            <div className="md:col-span-2 text-center mt-6">
              <button
                type="submit"
                className="bg-black text-white font-semibold px-10 py-3 rounded-full hover:bg-gray-800 transition-all"
              >
                Send →
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* --- FOOTER IMAGE BAR --- */}
      <div className="flex justify-center mx-auto bg-[#1E1E1E] mb-20 footer-image-bar">
        <img
          src="/images/full-paper-cones.png"
          alt="Cone Set 1"
          className=" bg-[#2c2c2c] lg:object-contain lg:max-w-[1200px] h-[550px]  object-contain w-full "
        />
      </div>

      {/* --- THANK YOU POPUP --- */}
      {showThankYou && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-10 md:p-14 text-center max-w-lg md:max-w-2xl mx-auto animate-fade-in scale-100 md:scale-105 transition-transform duration-300">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-full border-[5px] md:border-[6px] border-black">
                <CheckCircle size={50} strokeWidth={2.5} />
              </div>
            </div>
            <h3 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4 tracking-tight">
              Thank you!
            </h3>
            <p className="text-gray-600 text-sm md:text-lg leading-relaxed md:px-4">
              Your enquiry has been successfully submitted.
              <br className="hidden lg:block" />
              <span className="lg:inline">
                {" "}
                Our team will review your request and get back to you shortly.
              </span>
            </p>
          </div>
        </div>
      )}


    </section>
  );
};

export default Product;
