import React from "react";

const Infrastructure = () => {
  return (
    <section className="text-white bg-[#1E1E1E] overflow-hidden">
      {/* --- HEADER SECTION --- */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0 py-28 lg:py-36">
        <p className="text-sm md:text-base uppercase text-gray-200  mb-4 lg:mt-[-20px]">
          → Infrastructure and R&D
        </p>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 mt-8">
          A nation that is built well, prospers well!
        </h2>

        <p className="text-white text-sm md:text-base leading-relaxed max-w-4xl mb-4 lg:whitespace-nowrap">
          At Wizard India Private Limited, we strongly live by this belief. Just
          as a nation prospers when its foundation is strong, so does a company.
        </p>

        <p className="text-white text-sm md:text-base leading-relaxed max-w-4xl mb-4 lg:whitespace-nowrap">
          As our co-owner, Mr. Sayeed, rightly says:
          <br className="hidden lg:block" />
          “Infrastructure, Research and Development are not merely words to be
          read. They are guiding principles which, when practiced, illuminate
          the
          <br className="hidden lg:block" />
          path to success and help in achieving goals.”
        </p>

        <p className="text-white text-sm md:text-base leading-relaxed max-w-4xl mb-4 lg:whitespace-nowrap">
          Today, the design of modern loudspeakers requires advanced techniques
          and high-performance materials. To meet this need for modernization,
          <br className="hidden lg:block" />
          Wizard India operates a fully automated production unit with in-house
          design and tool-making facilities, supported by our strategic
          suppliers.
        </p>

        <p className="text-white text-sm md:text-base leading-relaxed max-w-4xl">
          Our tool room and equipment include:
        </p>

        <ul className="list-disc pl-5 text-white text-sm md:text-base leading-relaxed">
          <li>Vertical Machining Center</li>
          <li>CNC Lathes</li>
          <li>A wide range of drills, presses, and tooling machinery</li>
        </ul>

        <p className="text-white text-sm md:text-base leading-relaxed max-w-4xl mb-4 mt-4">
          This allows us to manufacture products as per specific customer
          requirements with precision and efficiency.
        </p>
      </div>
      {/* --- WHITE CONTENT SECTIONS --- */}
      <div className="bg-white text-black">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0 py-20 space-y-20">
          {/* Section 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-4xl font-semibold mb-3 leading-snug">
                Auto CAD CAM <br className="hidden lg:block" />
                Center
              </h3>
              <p className="text-gray-800 text-sm md:text-base leading-7 tracking-wide">
                Wizard India employs an integrated CAD/CAM system to streamline
                the design and manufacturing processes.
                <br className="hidden lg:block" />
                This setup facilitates the creation of precise 2D and 3D models,
                which are directly translated into machine instructions for CNC
                equipment.
                <br className="hidden lg:block" /> Such integration enhances
                design accuracy, reduces errors, and accelerates production
                timelines.
              </p>
            </div>
            <img
              src="/images/infra1.png"
              alt="Auto CAD CAM"
              className="rounded-lg object-cover w-full"
            />
          </div>

          {/* Section 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <img
              src="/images/infra2.png"
              alt="Cones Frequency Measurement"
              className="rounded-lg object-cover w-full order-2 md:order-1"
            />
            <div className="order-1 md:order-2">
              <h3 className="text-4xl font-semibold mb-3 leading-snug">
                Cones Frequency <br className="hidden lg:block" /> Measurement
              </h3>
              <p className="text-gray-800 text-sm md:text-base leading-7 tracking-wide">
                The company utilizes advanced techniques to assess the resonance
                frequencies of speaker cones.
                <br className="hidden lg:block" /> This measurement is crucial
                for ensuring optimal acoustic performance, as it helps in
                identifying and mitigating unwanted vibrations that could affect
                sound quality.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-4xl font-semibold mb-3 leading-snug">
                Research and <br className="hidden lg:block" /> Development
                Section
              </h3>
              <p className="text-gray-800 text-sm md:text-base leading-7 tracking-wide">
                Wizard India's in-house R&D team is dedicated to continuous
                innovation. They focus on developing new materials, improving
                product designs, and staying ahead of market trends.
                <br className="hidden lg:block" />
                This proactive approach ensures that the company can meet
                evolving customer expectations and industry standards.
              </p>
            </div>
            <img
              src="/images/infra3.png"
              alt="Research and Development Section"
              className="rounded-lg object-cover w-full"
            />
          </div>

          {/* Section 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <img
              src="/images/infra4.png"
              alt="Tool Design"
              className="rounded-lg object-cover w-full order-2 md:order-1"
            />
            <div className="order-1 md:order-2">
              <h3 className="text-4xl font-semibold mb-3 leading-snug">
                Tool Design
              </h3>
              <p className="text-gray-800 text-sm md:text-base leading-7 tracking-wide">
                The company emphasizes the importance of effective tooling in
                the manufacturing process.
                <br className="hidden lg:block" /> By designing specialized
                tools, Wizard India enhances production efficiency, reduces
                material waste, and ensures consistent product quality. This
                strategic focus on tooling design is integral to their
                manufacturing success.
              </p>
            </div>
          </div>

          {/* Section 5 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-4xl font-semibold mb-3 leading-snug">
                Final Quality <br className="hidden lg:block" />
                Inspection
              </h3>
              <p className="text-gray-800 text-sm md:text-base leading-7 tracking-wide">
                Before products are dispatched, they undergo rigorous final
                inspections. These checks ensure that each item meets the
                specified engineering and customer requirements.
              </p>
            </div>
            <img
              src="/images/infra5.png"
              alt="Final Quality Inspection"
              className="rounded-lg object-cover w-full"
            />
          </div>

          {/* Section 6 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <img
              src="/images/infra6.png"
              alt="Damper Deflection Measurement"
              className="rounded-lg object-cover w-full order-2 md:order-1"
            />
            <div className="order-1 md:order-2">
              <h3 className="text-4xl font-semibold mb-3 leading-snug">
                Damper Deflection <br className="hidden lg:block" /> Measurement
              </h3>
              <p className="text-gray-800 text-sm md:text-base leading-relaxed tracking-wide">
                To assess the performance of dampers, Wizard India measures
                their deflection under specific loads. This evaluation helps in
                understanding the damper's response to dynamic forces, ensuring
                that it performs effectively in real-world applications and
                contributes to the overall durability of the product.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* --- BLACK SECTION (TECHNICAL DRAWING, RESEARCH, QUALITY) --- */}{" "}
      <div className="bg-[#1E1E1E] text-white py-24">
        {" "}
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0 space-y-16">
          {" "}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {" "}
            <div>
              {" "}
              <h3 className="text-4xl font-semibold mb-3 tracking-wide leading-snug">
                {" "}
                Speaker Cone Technical Drawing{" "}
              </h3>{" "}
              <p className="text-white text-sm md:md mb-3">
                {" "}
                This technical illustration showcases the essential dimensional
                parameters for a speaker cone, featuring clearly labeled
                measurements including{" "}
              </p>{" "}
              <ul className=" text-white text-sm list-none">
                {" "}
                <li>→ OD (Outer Diameter), </li> <li>→ CD (Cone Diameter), </li>{" "}
                <li>→ ID (Inner Diameter), </li>{" "}
                <li>→ H(T) (Total Height), and </li>{" "}
                <li>→ H(E) (Edge Height). </li>{" "}
              </ul>{" "}
              <p className="text-white text-sm md:md mb-3 mt-2">
                {" "}
                Designed for manufacturers and engineers, the diagram provides a
                precise reference to facilitate accurate production, quality
                checks, and specification communication for products like
                fabric, rubber, and foam surround cones featured on the Wizard
                India Private Limited website.{" "}
              </p>{" "}
            </div>{" "}
            <img
              src="/images/infra7.png"
              alt="Speaker Cone Technical Drawing"
              className="rounded-lg object-cover w-full border border-white"
            />{" "}
          </div>{" "}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {" "}
            <img
              src="/images/infra8.png"
              alt="Research and Development"
              className="rounded-lg object-cover w-full order-2 md:order-1 h-[300px]"
            />{" "}
            <div className="order-1 md:order-2">
              {" "}
              <h3 className="text-4xl font-semibold mb-3 tracking-wide leading-snug">
                {" "}
                Research and <br />
                Development{" "}
              </h3>{" "}
              <p className="text-white text-sm md:text-base ">
                {" "}
                Our dedicated R&D team ensures timely SWOT analysis, market
                research, monitoring of changing trends, and understanding of
                customer expectations. The R&D process at Wizard India focuses
                on:{" "}
              </p>{" "}
              <ul className=" text-white text-sm list-disc mt-4">
                {" "}
                <li> Innovative conceptualization of every product </li>{" "}
                <li>Development of new materials to enhance performance </li>{" "}
                <li>
                  Comprehensive testing and cataloguing of material properties{" "}
                </li>{" "}
              </ul>{" "}
            </div>{" "}
          </div>{" "}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {" "}
            <div>
              {" "}
              <h3 className="text-4xl font-semibold mb-3 tracking-wide leading-snug">
                {" "}
                Commitment to <br /> Standards and Quality{" "}
              </h3>{" "}
              <p className="text-white text-sm md:text-base mb-3">
                {" "}
                Wizard India is ISO 9001:2000 certified, a recognition of our
                adherence to stringent processes. Every part we manufacture is
                produced in line with industry standards and subjected to strict
                quality checks. Each product is tested for critical parameters
                such as:{" "}
              </p>{" "}
              <ul className="list-disc pl-5 text-white mt-5 text-sm ">
                {" "}
                <li>Spider deflection</li> <li>Cone resonance</li>{" "}
                <li> Finished product weight</li>{" "}
                <li> Stage-wise weight consistency during production</li>{" "}
              </ul>{" "}
              <p className="text-white text-sm md:text-base mt-5 mb-3">
                {" "}
                Through a combination of world-class infrastructure, continuous
                R&D, and uncompromising quality checks, Wizard India continues
                to deliver loudspeaker components that embody reliability,
                durability, and superior performance.{" "}
              </p>{" "}
            </div>{" "}
            <img
              src="/images/infra9.png"
              alt="Quality Standards"
              className="rounded-lg object-cover w-full h-[300px]"
            />{" "}
          </div>{" "}
        </div>{" "}
          </div>
           {/* --- BOTTOM LINE --- */}
      <div className="w-full h-[1px] bg-white/90"></div>

      
      {/* --- ADVANCED MANUFACTURING EXCELLENCE --- */}
      <div className="bg-[#1E1E1E] text-white py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-0 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* LEFT SECTION */}
          <div>
            <div className="mt-[-20px]">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight lg:whitespace-nowrap">
                Advanced Manufacturing Excellence
              </h2>
              <p className="text-white text-sm md:text-base leading-relaxed max-w-lg lg:whitespace-nowrap">
                Our state-of-the-art facility combines cutting-edge technology
                with decades of manufacturing expertise.
              </p>
              <p className="text-white text-sm md:text-base leading-relaxed mb-10 max-w-lg lg:whitespace-nowrap">
                We maintain the highest standards of quality control and
                innovation.
              </p>
            </div>

            {/* ICON GRID */}
            <div className="grid grid-cols-2 gap-px bg-white rounded-lg overflow-hidden mb-10 mt-10 max-w-md">
              <div className="bg-[#1E1E1E] p-6 text-center">
                <p className="text-lg font-semibold">50,000 sq ft</p>
                <p className="text-white text-xs mt-1">Modern Facility</p>
              </div>
              <div className="bg-[#1E1E1E] p-6 text-center">
                <p className="text-lg font-semibold">1M+ units/year</p>
                <p className="text-white text-xs mt-1">Production Capacity</p>
              </div>
              <div className="bg-[#1E1E1E] p-6 text-center">
                <p className="text-lg font-semibold">State-of-the-art</p>
                <p className="text-white text-xs mt-1">R&D Center</p>
              </div>
              <div className="bg-[#1E1E1E] p-6 text-center">
                <p className="text-lg font-semibold">ISO 9001 Certified</p>
                <p className="text-white text-xs mt-1">
                  Certified Quality Control
                </p>
              </div>
            </div>

            {/* DESCRIPTION LIST */}
            <ul className="list-none text-white text-sm space-y-1 leading-7">
              <li>→ Automated production lines with precision machinery</li>
              <li>→ Dedicated R&D team for continuous product development</li>
              <li>
                → Comprehensive testing facilities ensuring top-tier quality
              </li>
              <li>→ Environment-friendly manufacturing processes</li>
            </ul>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center mt-10 md:mt-[200px]">
            <img
              src="/images/infra10.jpg"
              alt="Advanced Manufacturing Facility"
              className="shadow-lg object-cover w-full max-w-full"
            />
          </div>
        </div>
      </div>
      {/* --- BOTTOM LINE --- */}
      <div className="w-full h-[1px] bg-white/90"></div>
    </section>
  );
};

export default Infrastructure;
