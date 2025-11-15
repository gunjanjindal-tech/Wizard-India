import React from "react";

const Careers = () => {
  return (
    <section className="relative overflow-hidden bg-[#1E1E1E] text-white py-24 px-6 md:px-10 lg:px-20">
      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Header Section */}
        <div className="mb-14">
          <p className="text-sm md:text-lg text-white uppercase tracking-wider mb-6">
            → Careers
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Careers at Wizard India Private Limited
          </h2>
          <p className="text-sm md:text-base text-white max-w-4xl mt-6 leading-relaxed">
            <span className="lg:whitespace-nowrap">
              Wizard India Private Limited is a professionally managed
              organization guided by one core principle:{" "}
              <span className="italic">“Believe in people.”</span> Our employees
              are our{" "}
            </span>
            <br className="lg:hidden" />
            most valued asset and the driving force behind our success.
          </p>

          <p className="text-sm md:text-base text-white max-w-4xl mt-4 leading-relaxed">
            <span className="lg:whitespace-nowrap">
              At Wizard India, learning never stops. Our Training Department
              offers comprehensive programs throughout an employee’s career,
              combining skill
            </span>{" "}
            development, behavioral training, and core programs to foster
            professional growth and excellence.
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full rounded-2xl overflow-hidden shadow-lg mb-16">
          <img
            src="/images/career.jpg"
            alt="Wizard India Office"
            className="w-full h-[420px] md:h-[500px] lg:h-[580px] object-cover"
          />
        </div>

        {/* How to Apply Section */}
        <div className="max-w-6xl mx-auto mt-20 mb-10 px-6 md:px-0">
          {/* Heading */}
          <h3 className="text-3xl md:text-4xl font-semibold mb-6 tracking-tight">
            How to Apply
          </h3>

          {/* 2-column layout: LEFT = address, RIGHT = contact pills */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            {/* LEFT: Address */}
            <div className="text-left text-white leading-relaxed">
              <p className="font-semibold text-white text-base mb-1">
                Human Resource Department
              </p>
              <p className="text-sm md:text-base">
                Wizard India Private Limited
                <br />
                DadaBari, Sanganer – 302029, Jaipur, India
              </p>
            </div>

            {/* RIGHT: Pills (right aligned on desktop, full width on mobile) */}
            <div className="md:text-right">
              <div className="flex flex-wrap md:justify-end gap-4 md:gap-6 lg:mt-8">
                <a
                  href="tel:+911412731531"
                  className="inline-block border border-white/50 text-white px-6 py-2 rounded-full text-sm hover:bg-white hover:text-black transition-all duration-300"
                >
                  Tel: +91-141-2731531 / 532 / 533
                </a>
                <a
                  href="mailto:wizard@wizardindia.com"
                  className="inline-block border border-white/50 text-white px-6 py-2 rounded-full text-sm hover:bg-white hover:text-black transition-all duration-300"
                >
                  Email: wizard@wizardindia.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* 🔹 Full-width thin white line at the very bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/90"></div>
    </section>
  );
};

export default Careers;
