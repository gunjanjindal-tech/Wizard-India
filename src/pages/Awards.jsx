import React from "react";

const Awards = () => {
  return (
    <div className="bg-[#1E1E1E] text-white overflow-x-hidden">
      {/* 🧭 Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 pt-10">
        <p className="text-sm text-gray-100 uppercase tracking-wide">→ Awards</p>
      </div>

      {/* 🏆 Header Section */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-12">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          Recognitions & Achievements
        </h1>

        <p className="text-white leading-relaxed mb-3">
          Over the decades, <span className="font-semibold">Wizard India</span>{" "}
          has been honored with multiple awards for manufacturing excellence,
          technological innovation, and product reliability.
        </p>

        <p className="text-white leading-relaxed">
          These recognitions reflect our ongoing commitment to deliver the finest
          loudspeaker components and to continuously raise industry standards.
        </p>
      </section>

      {/* 🏅 Award Images */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 gap-8 ">
          {/* Main award image */}
          <img
            src="/images/awards/awards1.png"
            alt="Palm Sound & Light Awards"
            className="w-full object-cover  lg:ml-[30px]"
          />

          {/* Awards layout */}
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Left image */}
            <div className="w-full lg:w-1/2">
              <img
                src="/images/awards/awards2.jpg"
                alt="Palm Sound Award"
                className="w-full h-[400px] object-cover rounded-lg"
              />
            </div>

            {/* Right side — behaves differently on md */}
            <div className="w-full lg:w-1/2">
              {/* ✅ For md: awards3 & 4 go below awards2, side by side */}
              <div className="hidden lg:flex md:flex-col lg:flex-row gap-4">
                {/* lg layout (untouched) */}
                <img
                  src="/images/awards/awards3.png"
                  alt="Development Award"
                  className="w-full h-[195px] object-cover rounded-lg lg:h-[400px]"
                />
                <img
                  src="/images/awards/awards4.png"
                  alt="IBBF Trophy"
                  className="w-full h-[195px] object-cover rounded-lg lg:h-[400px]"
                />
              </div>

              {/* md layout only */}
              <div className="flex md:flex-row lg:hidden gap-4 mt-4">
                <img
                  src="/images/awards/awards3.png"
                  alt="Development Award"
                  className="w-1/2 h-[400px] object-cover rounded-lg"
                />
                <img
                  src="/images/awards/awards4.png"
                  alt="IBBF Trophy"
                  className="w-1/2 h-[400px] object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🧾 Quality Certifications Section */}
      <section className="bg-[#1E1E1E] text-white py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Quality Certifications
            </h2>
            <p className="text-white leading-relaxed text-[17px] max-w-[90%]">
              At Wizard India, quality is not just a process — it’s our promise.
              Our manufacturing facilities are certified and compliant with global
              quality and environmental standards, ensuring that every component
              leaving our plant meets the highest benchmarks of performance and
              reliability.
            </p>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end items-center gap-6">
            <img
              src="/images/awards/awards5.png"
              alt="ISO 9001 Certificate 1"
              className="rounded-lg shadow-lg w-[48%] h-[500px] object-contain  p-3"
            />
            <img
              src="/images/awards/awards6.png"
              alt="ISO 9001 Certificate 2"
              className="rounded-lg shadow-lg w-[48%] h-[500px] object-contain p-3"
            />
          </div>
        </div>
      </section>

      <div className="w-full h-[1px] bg-white/90"></div>
    </div>
  );
};

export default Awards;
