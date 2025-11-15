// src/pages/Home.jsx
import React from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import PartnerForm from "../components/PartnerForm";
import WizardGroups from "../components/WizardGroups";
import FaqSection from "../components/FaqSection";
import AdvancedManufacturingExcellence from "../components/AdvancedManufacturingExcellence";
import SpeakerConeDrawing from "../components/SpeakerConeDrawing";
import HeroSection from "../components/HeroSection";
import SixDecadesSection from "../components/SixDecadesSection";
import PremiumSpeakerComponents from "../components/PremiumSpeakerComponents";

/* ----------------------------------------------
   IMAGE PATHS (use your real files)
   ---------------------------------------------- */
const IMAGES = {
  heroBg: "/images/hero-vinyl-dark.jpg",

  // “Six Decades of Audio Excellence” carousel tiles
  decades: [
    "/images/decades/01.jpg",
    "/images/decades/02.jpg",
    "/images/decades/03.jpg",
    "/images/decades/04.jpg",
  ],

  // Product cards
  products: {
    conesFullPaper: "/images/products/cones-full-paper.jpg",
    conesFabricSurround: "/images/products/cones-fabric-surround.jpg",
    conesRubberSurround: "/images/products/cones-rubber-surround.jpg",
    conesFoamSurround: "/images/products/cones-foam-surround.jpg",
    dampers: "/images/products/dampers.jpg",
    dustcaps: "/images/products/dustcaps.jpg",
    tweeters: "/images/products/tweeters.jpg",
  },

  // Technical drawing & plant
  drawing: "/images/tech/drawing-1.png",
  plantWide: "/images/factory/wiz-factory-wide.jpg",

  // Groups / Associates logos
  groups: [
    "/images/groups/giant.jpg",
    "/images/groups/ev.jpg",
    "/images/groups/lab.jpg",
    "/images/groups/hp.jpg",
  ],
};

/* ----------------------------------------------
   TYPOGRAPHY SCALE (kept consistent site-wide)
   ---------------------------------------------- */
const H1 =
  "font-extrabold tracking-tight text-white text-[40px] sm:text-[54px] lg:text-[64px] leading-[1.05]";
const H2 =
  "font-bold tracking-tight text-white text-[28px] sm:text-[34px] lg:text-[40px] leading-tight";
const H3 =
  "font-semibold tracking-tight text-white text-[20px] sm:text-[22px] lg:text-[24px]";
const BODY =
  "text-[13px] sm:text-[14px] lg:text-[15px] leading-[1.7] text-gray-300";
const LABEL = "uppercase tracking-[0.2em] text-[11px] text-gray-300";

/* ----------------------------------------------
   DATA
   ---------------------------------------------- */
const productCards = [
  {
    title: "Full Paper Cones / Guitar Cones",
    image: IMAGES.products.conesFullPaper,
    blurb:
      "Optimized pulp formulation with excellent stiffness-to-weight ratio for rich tonal character and control.",
    cta: { label: "Read details", to: "/products/full-paper-cones" },
  },
  {
    title: "Fabric Surround Cones",
    image: IMAGES.products.conesFabricSurround,
    blurb:
      "Cloth surrounds with controlled compliance and durability for wide excursion and linear response.",
    cta: { label: "Read details", to: "/products/fabric-surround-cones" },
  },
  {
    title: "Rubber Surround Cones",
    image: IMAGES.products.conesRubberSurround,
    blurb:
      "High-consistency elastomer surrounds offering low resonance and long service life.",
    cta: { label: "Read details", to: "/products/rubber-surround-cones" },
  },
  {
    title: "Foam Surround Cones",
    image: IMAGES.products.conesFoamSurround,
    blurb:
      "Lightweight surrounds for efficient systems where speed and transient detail matter most.",
    cta: { label: "Read details", to: "/products/foam-surround-cones" },
  },
  {
    title: "Dampers / Spiders",
    image: IMAGES.products.dampers,
    blurb:
      "Precision-formed compliance components ensuring controlled excursion and centering.",
    cta: { label: "Read details", to: "/products/dampers-spiders" },
  },
  {
    title: "Dustcaps",
    image: IMAGES.products.dustcaps,
    blurb:
      "Paper, fabric, composite and domed dustcaps engineered for rigidity and acoustic sealing.",
    cta: { label: "Read details", to: "/products/dustcaps" },
  },
  {
    title: "Tweeter / Whizzer / Dual Cones",
    image: IMAGES.products.tweeters,
    blurb:
      "Augmentation cones for wideband response and improved HF dispersion in compact systems.",
    cta: { label: "Read details", to: "/products/tweeter-whizzer-dual-cones" },
  },
];

const faqs = [
  {
    q: "Can you match different paper recipes to the same frame?",
    a: "Yes. We tune pulp mixes and forming parameters per application while keeping frame / coil geometry fixed.",
  },
  {
    q: "Do you support OEM/ODM with private labelling?",
    a: "Absolutely. We provide engineering collaboration, co-branding and confidentiality as standard practice.",
  },
  {
    q: "What’s your typical lead time for development lots?",
    a: "3–5 weeks for prototypes depending on tooling. Production lots ship after PPAP / approval.",
  },
  {
    q: "How do you ensure consistency across batches?",
    a: "Inline SPC, 100% visual QC, acoustic sampling and traceable raw-material lots ensure repeatability.",
  },
];

/* ----------------------------------------------
   SMALL UI PIECES
   ---------------------------------------------- */
const Pill = ({ children }) => (
  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 text-white px-3 py-1 text-[12px]">
    {children} <ChevronRight size={14} />
  </span>
);

const Section = ({ children, className = "" }) => (
  <section className={`max-w-[1180px] mx-auto px-5 ${className}`}>{children}</section>
);

/* ----------------------------------------------
   PAGE
   ---------------------------------------------- */
export default function Home() {
  return (
    <div className="bg-[#111] text-white ">
      {/* ---------------- HERO ---------------- */}
     <HeroSection/>
      
      {/* --- divider hairline --- */}
      <div className="border-t border-white/10" />

      {/* --------- DECADES STRIP (slider feel) --------- */}
     <SixDecadesSection/>

      {/* --- divider hairline --- */}
      <div className="border-t border-white/10" />

      {/* --------- PRODUCT CATALOG GRID --------- */}
     <PremiumSpeakerComponents/>

      {/* --- divider hairline --- */}
      <div className="border-t border-white/10" />

      {/* --------- TECHNICAL DRAWING --------- */}
   <SpeakerConeDrawing/>

      {/* --- divider hairline --- */}
      <div className="border-t border-white/10" />

      {/* --------- ADVANCED MANUFACTURING --------- */}
    <AdvancedManufacturingExcellence/>

      {/* --- divider hairline --- */}
      <div className="border-t border-white/10" />

      {/* --------- FAQ --------- */}
     <FaqSection/>
      {/* --- divider hairline --- */}
      <div className="border-t border-white/10" />

      {/* --------- PARTNER WITH US (contact mini-form look) --------- */}
      <PartnerForm/>
    
      {/* --------- Wizard Groups --------- */}
<WizardGroups/>
      
    </div>
  );
}
