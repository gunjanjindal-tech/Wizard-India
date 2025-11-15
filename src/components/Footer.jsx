import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1E1E1E] text-white text-sm">
      {/* --- MAIN FOOTER --- */}
      <div className="max-w-[1800px] mx-auto px-10 xl:px-24 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-x-24 gap-y-16">
        
      {/* LEFT SECTION */}
<div className="lg:ml-20">
  <img
    src="/images/wiz-logo.png"
    alt="Wizard India Logo"
    className="w-[450px] mb-1 lg:ml-[-12px]"
  />
  <p className="font-semibold uppercase tracking-wide mb-8 text-[12px] whitespace-nowrap">
    MANUFACTURER OF SPEAKER'S SOFT COMPONENTS
  </p>

  <div className="text-[13px] leading-relaxed space-y-2">
    <p className="font-semibold text-[15px]">
      WIZARD INDIA PRIVATE LIMITED
    </p>
    <p>Dadabari, Sanganer - 303902 Jaipur (India)</p>

    <p className="mt-4">
      <span className="font-semibold">Contact Person:</span> Mr. S.A. Sajid
    </p>
    <p>
      <span className="font-semibold">Mobile:</span> +91-9829255551
    </p>
    <p>
      <span className="font-semibold">Tel:</span> +91-141-2731 531 / 532 / 533
    </p>
    <p>
      <span className="font-semibold">Fax:</span> +91-141-2732 521
    </p>
    <p>
      <span className="font-semibold">Email:</span>{" "}
      <a
        href="mailto:wizard@wizardindia.com"
        className="text-[#F4B23D] hover:underline"
      >
        wizard@wizardindia.com
      </a>
    </p>
  </div>

  <div className="mt-8 text-[13px] leading-relaxed">
    <p className="font-semibold text-white mb-2 text-[14px]">
      Business Hours
    </p>
    <p>Monday - Friday : 9:00 AM - 6:00 PM</p>
    <p>Saturday : 9:00 AM - 2:00 PM</p>
    <p>Sunday : Closed</p>
  </div>
</div>


        {/* COMPANY LINKS */}
        <div>
          <h3 className="font-semibold uppercase mb-5 tracking-wide text-[14px]">
            Company
          </h3>
          <ul className="space-y-2 text-[13px]">
            <li><Link to="/about" className="hover:text-gray-100">About Us</Link></li>
            {/* <li><Link to="/history" className="hover:text-gray-100">History</Link></li> */}
            {/* <li><Link to="/partners" className="hover:text-gray-100">Partners</Link></li> */}
            <li><Link to="/infrastructure" className="hover:text-gray-100">Infrastructure and R&D</Link></li>
            <li>
              <a
                href="/images/WizardIndia-PPT.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-100"
              >
                E-Catalogue
              </a>
            </li>
            <li><Link to="/faq" className="hover:text-gray-100">FAQs</Link></li>
            <li><Link to="/careers" className="hover:text-gray-100">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-gray-100">Contact Us</Link></li>
          </ul>
        </div>

        {/* PRODUCTS LINKS */}
        <div>
          <h3 className="font-semibold uppercase mb-5 tracking-wide text-[14px]">
            Products
          </h3>
          <ul className="space-y-2 text-[13px]">
            <li><Link to="/products/full-paper-cones" className="hover:text-gray-100">Full Paper Cones / Guitar Cones</Link></li>
            <li><Link to="/products/fabric-surround-cones" className="hover:text-gray-100">Fabric Surround Cones</Link></li>
            <li><Link to="/products/rubber-surround-cones" className="hover:text-gray-100">Rubber Surround Cones</Link></li>
            <li><Link to="/products/foam-surround-cones" className="hover:text-gray-100">Foam Surround Cones</Link></li>
            <li><Link to="/products/dampers-spiders" className="hover:text-gray-100">Dampers / Spiders</Link></li>
            <li><Link to="/products/dustcaps" className="hover:text-gray-100">Dustcaps</Link></li>
            <li><Link to="/products/tweeter-whizzer-dual-cones" className="hover:text-gray-100">Tweeter / Whizzer / Dual Cones</Link></li>
          </ul>
        </div>

        {/* FOLLOW US */}
        <div>
          <h3 className="font-semibold uppercase mb-5 tracking-wide text-[14px]">
            Follow Us
          </h3>
          <ul className="space-y-3 text-[13px]">
            <li>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gray-100"
              >
                <FaFacebookF /> Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gray-100"
              >
                <FaInstagram /> Instagram
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gray-100"
              >
                <FaYoutube /> YouTube
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gray-100"
              >
                <FaLinkedinIn /> LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* --- DIVIDER LINE --- */}
      <div className="border-t border-white/20 w-full"></div>

      {/* --- BOTTOM BAR --- */}
      <div className="max-w-[1800px] mx-auto px-10 xl:px-24 text-white py-4 text-xs flex flex-col lg:flex-row justify-between items-center gap-3">
        <p>© 2025 Wizard India Private Limited. All Rights Reserved.</p>

        {/* <p>
          Crafted and Powered by:{" "}
          <a
            href="https://www.kontentkraftdigital.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            kontentkraftdigital.com
          </a>
        </p> */}

        <p className="text-white whitespace-nowrap">
          PRIVACY POLICY | TERMS OF SERVICE
        </p>
      </div>
    </footer>
  );
};

export default Footer;
