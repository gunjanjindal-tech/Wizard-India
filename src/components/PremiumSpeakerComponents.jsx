import React from "react";
import { Download, ArrowRight } from "lucide-react";

export default function ProductVideoSections({ items = DEFAULT_ITEMS }) {
  return (
    <section className="relative bg-white overflow-x-hidden py-20 w-full lg:w-screen lg:left-1/2 lg:right-1/2 lg:-ml-[50vw] lg:-mr-[50vw]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-28">
        {/* Intro */}
        <div className="text-left">
          <p className="text-sm md:text-base uppercase text-neutral-800 mb-10 lg:mt-[-20px]">
            → Our Products
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-neutral-900">
            Premium Speaker Components
          </h2>

          <p className="text-neutral-700 text-base leading-relaxed max-w-3xl">
            Comprehensive range of high-quality soft components designed for
            optimal acoustic performance and longevity.
          </p>
        </div>

        {/* Alternating Layout */}
        {items.map((item, idx) => {
  const isEven = idx % 2 === 0;
  const gridCols = isEven
    ? "lg:grid-cols-[60%_40%]"
    : "lg:grid-cols-[40%_60%]";

  return (
    <div
      key={idx}
      className={`grid grid-cols-1 ${gridCols} items-center gap-12 lg:gap-16 
      [@media(min-width:1061px)and(max-width:1360px)]:max-w-6xl 
      [@media(min-width:1061px)and(max-width:1360px)]:mx-auto 
      [@media(min-width:1061px)and(max-width:1360px)]:px-8`}
    >
      {/* ✅ FIX: same stack order on sm+md, alternating only on lg */}
      <div className="block lg:hidden">
        {/* Always image first, then text */}
        <MediaBlock image={item.video} buttons />
        <TextBlock item={item} align="center" />
      </div>

      <div className="hidden lg:grid lg:grid-cols-subgrid col-span-2">
        {isEven ? (
          <>
            <MediaBlock image={item.video} buttons />
            <TextBlock item={item} align="right" />
          </>
        ) : (
          <>
            <TextBlock item={item} align="left" />
            <MediaBlock image={item.video} buttons />
          </>
        )}
      </div>
    </div>
  );
})}
      </div>
    </section>
  );
}

/* --- Image Section (replacing video) --- */
function MediaBlock({ image, buttons }) {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 w-full">
      <div className="relative w-full h-[300px] overflow-hidden rounded-2xl shadow-md">
        <img
          src={image}
          alt="Product Media"
          className="w-full h-full object-cover rounded-2xl"
        />
      </div>

      {buttons && (
        <div className="flex flex-col sm:flex-row justify-center gap-4 ">
          <a
            href="/product-details"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 px-7 py-3 text-sm font-medium text-white hover:bg-black transition "
          >
            See Product Details
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="/images/WizardIndia-PPT.pdf"
            download
            className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 px-7 py-3 text-sm font-medium text-neutral-800 hover:bg-neutral-100 transition "
          >
            Download Product E-Catalogue
            <Download className="h-4 w-4" />
          </a>
        </div>
      )}
    </div>
  );
}

/* --- Text Section --- */
function TextBlock({ item, align }) {
  return (
    <div
      className={`
        flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 w-full sm:mt-6 md:mt-6 lg:mt-0
        ${align === "right" ? "lg:pr-12 xl:pr-16" : ""}
        ${align === "left" ? "lg:pl-12 xl:pl-16" : ""}
      `}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-[480px] lg:object-cover/90 rounded-2xl shadow-sm"
      />
      <div className="space-y-4">
        <h3 className="lg:text-2xl md:text-xl font-semibold text-[#202020]">
          {item.title}
        </h3>
        <div className="lg:text-[12px] text-neutral-700 leading-[1.8] text-justify space-y-4">
          {item.excerpt.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --- Data --- */
const DEFAULT_ITEMS = [
  {
    title: "Full Paper Cones / Guitar Cones",
    excerpt: `Wizard manufactures high-quality paper cones in sizes ranging from 8’’ to 18’’, using both pressed and non-pressed methods. By carefully balancing low weight with optimal stiffness and damping, our cones are ideally suited for low-wattage PA systems and guitar speakers.

The characteristics of cone paper can be customized through specialized treatments and chemical additives. We take meticulous care in selecting the right paper pulp for each application, ensuring superior performance. Additional treatments—such as enhancing stiffness, improving damping, and applying waterproofing—are also incorporated to deliver durability and precise sound quality.`,
    image: "./images/FullPaperCones.png",
    video:  "/images/ProductVideoSections/paper-cones.png",
  },
  {
    title: "Fabric Surround Cones",
    excerpt: `Wizard produces fabric surround cones in sizes from 8’’ to 18’’, available in both pressed and non-pressed variants. Engineered with optimal damping and strength, these surrounds effectively absorb vibrations in high-wattage PA speakers. 

The key function of fabric surround cones is to ensure accurate reproduction of the voice coil waveform—any inaccuracy can lead to unwanted acoustic distortion. To achieve this precision, Wizard carefully selects and coats the most suitable fabrics, including cotton and polyester-cotton blends, offered in various mesh densities and grammages.`,
    image: "./images/fbs-1.png",
    video: "./images/ProductVideoSections/fbs.png",
  },
  {
    title: "Rubber Surround Cones",
    excerpt: `The primary role of surrounds is to absorb mechanical energy that would otherwise reflect back through the cone and cause unwanted resonances. At Wizard, our rubber surround cones are specially designed to effectively absorb vibration energy, making them ideal for high-wattage subwoofers and speakers. 

We manufacture rubber surrounds with both pressed and non-pressed cones in sizes ranging from 8’’ to 18’’. Each cone is engineered to maintain the perfect balance of stiffness, mass, and self-damping, while ensuring long-term durability and reliable performance.`,
    image: "./images/RubberSurroundCones.png",
    video: "./images/ProductVideoSections/rsc.png",
  },
  {
    title: "Foam Surround Cones",
    excerpt: `Wizard manufactures foam surround cones in sizes from 8’’ to 18’’, available in both pressed and non-pressed variants. These surrounds are particularly well-suited for mid-bass and automobile speakers. 

Foam naturally provides self-damping, helping keep the cone centered while minimizing standing waves. At Wizard, our advanced foam formulations are designed for long-lasting performance, making them a superior choice for speakers that require large excursion and reliable durability.`,
    image: "./images/FoamSurroundCones.png",
    video: "./images/ProductVideoSections/fsc.png",
  },
  {
    title: "Dampers / Spiders",
    excerpt: `Wizard manufactures high-quality dampers (spiders) using a wide range of fabrics, including cotton, polyester-cotton blends, and Conex, available in different mesh densities and grammages. 

Our dampers are engineered to precisely centralize the voice coil within the magnet assembly, even under high power levels. Designed with optimal stiffness and controlled deflection, they ensure stability, reliability, and consistent acoustic performance.`,
    image: "./images/ds-1.png",
    video: "./images/ProductVideoSections/ds.png",
  },
  {
    title: "Dustcaps",
    excerpt: `Dustcaps play a vital role in protecting the speaker’s inner components from dust, particles, and other forms of contamination. At Wizard, we manufacture dustcaps with meticulous coating and finishing, ensuring the required stiffness or hardness as per client specifications.

We offer dustcaps in both paper and fabric materials, tailored to deliver durability and reliable performance.`,
    image: "./images/Dustcaps-home.png",
    video: "./images/ProductVideoSections/twd-1.png",
  },
  {
    title: "Tweeter / Whizzer / Dual Cones",
    excerpt: `Tweeter, Whizzer, and Dual Cones are designed for full-range speakers, where most single-driver systems (such as those in radios) often fail to cover the complete audio spectrum. To address this, Wizard manufactures high-quality Tweeter/Whizzer/Dual Cones that are mounted at the junction of the voice coil and diaphragm, effectively enhancing output at higher frequencies. 

We produce these cones in both paper and fabric materials, ensuring that the shape and composition are precisely optimized to deliver superior performance and meet diverse application requirements.`,
    image: "./images/Tweeter.png",
    video: "./images/ProductVideoSections/Tweeter-1.png",
  },
];
