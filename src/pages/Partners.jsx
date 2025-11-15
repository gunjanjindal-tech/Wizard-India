import React from "react";

const Partners = () => {
  return (
    <section className="bg-[#1E1E1E] text-white overflow-hidden">
      {/* --- HEADER --- */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0 py-24">
        <p className="text-sm md:text-base uppercase mb-4">
          → Partners
        </p>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          Our Global Partners
        </h2>

        <p className="text-sm md:text-base leading-relaxed text-gray-200 max-w-4xl mb-6">
          At <span className="font-semibold">Wizard India Pvt. Ltd.</span>, we believe that strong partnerships are the foundation of growth and innovation.
          Over the last six decades, we have built trusted relationships with leading global and national brands, working together to deliver high-quality products,
          seamless solutions, and unmatched customer satisfaction.
        </p>

        <p className="text-sm md:text-base leading-relaxed text-gray-200 max-w-4xl">
          Our partners include manufacturers, suppliers, distributors, and technology collaborators who share our values of reliability, integrity, and excellence.
          Through these alliances, we continue to expand our capabilities, strengthen our supply chain, and bring the latest industry advancements to our clients.
        </p>
      </div>

      {/* --- PARTNER GRID --- */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0 space-y-16">
        {[
          {
            name: "Sony",
            desc: "A global pioneer in sound innovation, Sony relies on our precision speaker components to achieve crystal-clear sound performance in premium devices — from home theatres to professional sound systems.",
            img: "/images/sony.png",
          },
          {
            name: "Bose",
            desc: "Renowned for its iconic sound quality, Bose partners with Wizard India for component parts that deliver seamless depth, reliability, and superb performance across its diverse sound hardware range.",
            img: "/images/bose.png",
          },
          {
            name: "JBL",
            desc: "Known for powerful and dynamic sound, JBL integrates our high-performance speaker parts to produce the deep bass and vibrant tones that have defined its legacy in the audio world.",
            img: "/images/jbl.png",
          },
          {
            name: "Harman",
            desc: "As a global leader in connected technologies, Harman collaborates with us to create superior-grade audio components that meet the exacting standards of its professional and consumer product lines.",
            img: "/images/harman.png",
          },
          {
            name: "Pioneer",
            desc: "From car audio to high-fidelity home systems, Pioneer trusts Wizard India for dependable speaker parts that support consistent sound output, precision performance, and long-lasting reliability.",
            img: "/images/pioneer.png",
          },
          {
            name: "Yamaha Sound",
            desc: "With decades of expertise in musical and audio innovation, Yamaha partners with Wizard India to integrate components that enhance tonal balance, sound depth, and professional-grade clarity.",
            img: "/images/yamaha.png",
          },
        ].map((partner, index) => (
          <div
            key={index}
            className={`grid grid-cols-1 md:grid-cols-2 items-center gap-10 ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* LEFT CONTENT */}
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                {partner.name}
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                {partner.desc}
              </p>
            </div>

            {/* IMAGE */}
            <div className="bg-black rounded-xl flex items-center justify-center p-10 shadow-md">
              <img
                src={partner.img}
                alt={partner.name}
                className="object-contain w-[200px] md:w-[250px] lg:w-[280px]"
              />
            </div>
          </div>
        ))}
      </div>

      {/* --- COLLABORATION SECTION --- */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0 py-24 grid md:grid-cols-2 gap-16">
        <div>
          <h3 className="text-xl font-semibold text-gray-400 uppercase mb-2">
            → Collaborate with Wizard India
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Partner With Us
          </h2>
          <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-6">
            Join hands with Wizard to explore new opportunities, share expertise, and create lasting value through collaboration.
          </p>

          <form className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-transparent border border-gray-500 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-white"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-transparent border border-gray-500 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-white"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Company Name"
                className="w-full bg-transparent border border-gray-500 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-white"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-transparent border border-gray-500 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-white"
              />
            </div>

            <textarea
              placeholder="Tell us about your requirements..."
              rows="4"
              className="w-full bg-transparent border border-gray-500 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-white"
            ></textarea>

            <button
              type="submit"
              className="bg-white text-black font-semibold px-8 py-3 rounded-md hover:bg-gray-200 transition-all"
            >
              Send →
            </button>
          </form>
        </div>

        {/* WHY PARTNER WITH US */}
        <div className="flex flex-col justify-center">
          <h3 className="text-xl font-semibold mb-4">Why Partner With Us?</h3>
          <ul className="list-disc text-gray-300 pl-6 space-y-2 text-sm md:text-base">
            <li>60+ years of trust and legacy in the audio industry</li>
            <li>Pan-India presence with strong distribution networks</li>
            <li>Commitment to quality, transparency, and timely delivery</li>
            <li>Continuous innovation to meet customer-focused requirements</li>
            <li>
              Together with our partners, we are shaping a future of sustainable
              growth and shared success.
            </li>
          </ul>
        </div>
      </div>

      {/* --- ASSOCIATED COMPANIES SECTION --- */}
      <div className="bg-[#1C1C1C] py-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0">
          <p className="text-sm uppercase mb-2">→ Wizard Groups</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Our Groups / Associated Companies
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-10 max-w-3xl">
            Wizard is part of a strong network of group and associated companies that work together
            to deliver innovative, high-quality solutions for the audio industry. Each company
            specializes in its own area of expertise, enabling us to combine strengths and create
            products that meet the highest global standards.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            {[
              "/images/audiotone.png",
              "/images/atlantis.png",
              "/images/kolkata.png",
              "/images/global.png",
            ].map((logo, i) => (
              <div
                key={i}
                className="border border-gray-500 rounded-lg p-4 flex items-center justify-center"
              >
                <img src={logo} alt="Group Company" className="h-10 object-contain" />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 text-center text-sm md:text-base text-gray-300">
            <div>
              <p className="text-3xl font-bold text-white">200+</p>
              <p>Active Partners</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">50+</p>
              <p>Countries Worldwide</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">98%</p>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
