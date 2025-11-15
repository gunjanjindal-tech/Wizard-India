import React from "react";

const WizardGroups = () => {
  return (
   <section
  className="w-full text-white flex justify-center relative overflow-hidden"
  style={{
    background: "linear-gradient(180deg, #141414 0%, #101010 60%, #0A0A0A 100%)",
  }}
>

      <div className="w-full max-w-[1150px] px-6 md:px-12 lg:px-0 py-24">
        
        {/* Section Label */}
     
           <div className="w-full max-w-[950px] mx-auto px-6 md:px-10 lg:px-0">
         <p className="text-sm md:text-base uppercase tracking-wider text-gray-200 mb-8">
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
      </div>
    </section>
  );
};

export default WizardGroups;
