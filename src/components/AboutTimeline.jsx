import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

const ITEMS = [
  { year: "1963", lead: "Wizard India Pvt. Ltd. began under the leadership of Mr. S.A. Hameed and his wife Mrs. Zubeda, originally as a handmade paper manufacturing unit. ", body: "Their determination to excel led them to establish a new unit dedicated to producing speaker paper cones manually. Their vision and commitment laid the foundation of a company built on principles of quality and innovation.", image: "/images/about1.png" },
  { year: "1976", lead: "When Wizard’s paper cones entered the market, they were quickly recognized and applauded for their durability and superior quality. ", body: "Encouraged by the positive response and growing demand, Mr. Hameed, along with his eldest son Mr. Rashid, expanded the company into the manufacturing of soft speaker components, increasing production capacity for cones while introducing dampers, dust caps, and related products.", image: "/images/about2.png" },
  { year: "1994", lead: "Determined to raise the standards even higher, Mr. Rashid and his brothers Mr. Sayeed and Mr. Khalid upgraded production capabilities with advanced Japanese technology.", body: "This bold step elevated Wizard’s quality benchmarks and brought global recognition. In just a few years, the company’s clientele included major industry leaders such as Philips, LG, Samsung, BPL, Sony, Videocon, and Onida.", image: "/images/about3.png" },
  { year: "2001", lead: "In its pursuit of continuous improvement, Wizard India carried out a comprehensive SWOT analysis to optimize opportunities and strengthen its position.", body: "The company established its own automatic production unit to manufacture soft speaker components, reinforcing its reputation as a company that constantly evolves to deliver better quality.", image: "/images/about4.png" },
  { year: "2012", lead: "With a legacy of innovation and dedication to excellence, Wizard India further upgraded its fully automatic production unit with state-of-the-art technology.", body: "This step allowed the company to fulfill the ever-rising demands of leading customers and reaffirm its place as a forward-thinking manufacturer in the global audio industry.", image: "/images/about5.png" },
  { year: "2017", lead: "In 2017, the company took a bold step forward by entering the automotive speaker market.", body: "This strategic move was accompanied by a major transformation of its manufacturing facility, with expanded production lines and advanced machinery to strengthen its presence in the audio technology sector.", image: "/images/about6.png" },
  { year: "2020", lead: "Wizard India took significant strides in digital transformation, implementing advanced ERP systems, strengthening supply chain integration, and investing in research & development.", body: "Despite global challenges, the company continued to grow, further cementing its reputation for resilience, reliability, and customer trust.", image: "/images/about7.png" },
  { year: "2025", lead: "Today, with over six decades of expertise, Wizard India has become a globally recognized manufacturer of loudspeaker components, exporting to multiple continents and serving clients worldwide.", body: "Looking to the future, the company remains committed to sustainable practices, advanced material innovation, and smart manufacturing technologies — continuing its journey of excellence and shaping the future of sound.", image: "/images/about8.png" },
];

export default function AboutTimeline() {
  const YEARS = useMemo(() => ITEMS.map((i) => i.year), []);
  const [active, setActive] = useState(0);
  const sectionsRef = useRef([]);
  const stickyOffset = 120;

  const scrollToIndex = (idx) => {
    if (!sectionsRef.current[idx]) return;
    const el = sectionsRef.current[idx];
    const top = el.getBoundingClientRect().top + window.scrollY - stickyOffset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  useEffect(() => {
    const nodes = sectionsRef.current.filter(Boolean);
    if (!nodes.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis) setActive(Number(vis.target.getAttribute("data-index")));
      },
      {
        root: null,
        rootMargin: `-${stickyOffset}px 0px -50% 0px`,
        threshold: [0.25, 0.5, 0.75],
      }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-[#1E1E1E] text-white relative">
      {/* Heading Section */}
     <div className="max-w-6xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-[minmax(80px,120px)_1fr] gap-8 overflow-x-hidden">

        <p className="text-gray-200 uppercase tracking-[0.15em] text-[13px] mb-3 flex items-center gap-2 lg:whitespace-nowrap">
          <span className="text-white text-[15px]">→</span> OUR HISTORY
        </p>
        <br />
        <h2 className="text-4xl md:text-4xl font-extrabold leading-[1.1] tracking-wide lg:whitespace-nowrap mb-6 lg:mb-1">
          <span className="block">A Legacy of 60+ Years in Sound Innovation</span>
        </h2>
      </div>

      {/* Layout grid: Years | Content */}
      <div className="max-w-6xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-[100px_1fr] gap-8">
        {/* Left year rail */}
        <aside className="hidden md:block">
          <div className="sticky top-24 pr-6">
            <div className="relative">
              <div className="absolute left-[calc(100%-1px)] top-0 bottom-0 w-[2px] bg-white/90" />
              <ul className="text-[17px] leading-9 text-gray-300 pr-6 space-y-3">
                {YEARS.map((y, i) => (
                  <li
                    key={y}
                    className={`cursor-pointer flex items-center gap-2 font-medium tracking-wide transition-all ${
                      i === active
                        ? "text-white font-semibold scale-[1.05]"
                        : "hover:text-gray-100"
                    }`}
                    onClick={() => scrollToIndex(i)}
                  >
                    {i === active && (
                      <motion.span
                        layoutId="year-arrow"
                        className="text-white font-semibold"
                        initial={false}
                      >
                        →
                      </motion.span>
                    )}
                    {y}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Content column */}
        <div className="space-y-28">
          {ITEMS.map((item, idx) => {
            const isModern = parseInt(item.year, 10) >= 2012; // 2012–2025 alignment

            return (
              <motion.section
                ref={(el) => (sectionsRef.current[idx] = el)}
                data-index={idx}
                key={item.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`${
                  isModern
                    ? "flex flex-col gap-6"
                    : "grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,480px)] gap-10 items-end"
                }`}
              >
                {/* For 1963–2001 */}
                {!isModern && (
                  <>
                    <div>
                      <h3 className="text-[40px] md:text-[44px] font-extrabold tracking-tight mb-3">
                        {item.year}
                      </h3>
                      <p className="text-gray-200 text-[15px] leading-relaxed mb-3">
                        {item.lead}
                      </p>
                      <p className="text-gray-200 text-[15px] leading-relaxed mb-5">
                        {item.body}
                      </p>

                      <div className="flex gap-3">
                        <button
                          onClick={() => scrollToIndex(Math.max(0, idx - 1))}
                          disabled={idx === 0}
                          className="w-9 h-9 rounded bg-white text-black text-[16px] font-semibold hover:bg-gray-200 disabled:opacity-40"
                        >
                          ↑
                        </button>
                        <button
                          onClick={() =>
                            scrollToIndex(Math.min(ITEMS.length - 1, idx + 1))
                          }
                          disabled={idx === ITEMS.length - 1}
                          className="w-9 h-9 rounded bg-white text-black text-[16px] font-semibold hover:bg-gray-200 disabled:opacity-40"
                        >
                          ↓
                        </button>
                      </div>
                    </div>

                    <div>
                      <img
                        src={item.image}
                        alt={`${item.year} collage`}
                        className="w-full h-auto rounded-md object-cover shadow-lg"
                      />
                    </div>
                  </>
                )}

                {/* For 2012–2025 (horizontal alignment) */}
                {isModern && (
                  <>
                    <div className="flex flex-col md:flex-row md:items-start md:gap-12">
                      {/* Year at left */}
                      <div className="min-w-[120px]">
                        <h3 className="text-[40px] md:text-[44px] font-extrabold tracking-tight">
                          {item.year}
                        </h3>
                      </div>

                      {/* Text at right */}
                      <div className="flex-1">
                        <p className="text-gray-200 text-[15px] leading-relaxed mb-3">
                          {item.lead}
                        </p>
                        <p className="text-gray-200 text-[15px] leading-relaxed mb-5">
                          {item.body}
                        </p>

                        {/* Keep arrows under text (unchanged) */}
                        <div className="flex gap-3">
                          <button
                            onClick={() => scrollToIndex(Math.max(0, idx - 1))}
                            disabled={idx === 0}
                            className="w-9 h-9 rounded bg-white text-black text-[16px] font-semibold hover:bg-gray-200 disabled:opacity-40"
                          >
                            ↑
                          </button>
                          <button
                            onClick={() =>
                              scrollToIndex(Math.min(ITEMS.length - 1, idx + 1))
                            }
                            disabled={idx === ITEMS.length - 1}
                            className="w-9 h-9 rounded bg-white text-black text-[16px] font-semibold hover:bg-gray-200 disabled:opacity-40"
                          >
                            ↓
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Image stays below (unchanged) */}
                    <div className="mt-8">
                      <img
                        src={item.image}
                        alt={`${item.year} collage`}
                        className="w-full max-w-[1000px] rounded-md object-cover shadow-lg"
                      />
                    </div>
                  </>
                )}
              </motion.section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
