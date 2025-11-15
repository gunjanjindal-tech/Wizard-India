import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const navigate = useNavigate();

  const products = [
    {
      name: "Full Paper Cones / Guitar Cones",
      image: "/images/full-paper-cones-2.png",
      link: "/products/full-paper-cones",
    },
    {
      name: "Fabric Surround Cones",
      image: "/images/fabric-surround-cones.png",
      link: "/products/fabric-surround-cones",
    },
    {
      name: "Rubber Surround Cones",
      image: "/images/rubber-surround-cones.png",
      link: "/products/rubber-surround-cones",
    },
    {
      name: "Foam Surround Cones",
      image: "/images/foam-surround-cones.png",
      link: "/products/foam-surround-cones",
    },
    {
      name: "Dampers / Spiders",
      image: "/images/dampers-spiders.png",
      link: "/products/dampers-spiders",
    },
    {
      name: "Dustcaps",
      image: "/images/dustcaps.png",
      link: "/products/dustcaps",
    },
    {
      name: "Tweeter / Whizzer / Dual Cones",
      image: "/images/tweeter-whizzer-dual-cones.png",
      link: "/products/tweeter-whizzer-dual-cones",
    },
  ];

  const handleProductClick = (e) => {
    // ✅ Only redirect for small screens
    if (window.innerWidth < 768) {
      navigate("/products-grid");
    } else {
      // Prevent redirect for md and lg screens
      e.preventDefault();
    }
  };

  const handleMobileProductClick = () => {
    navigate("/products-grid");
    setMenuOpen(false);
    setShowProducts(false);
  };

  return (
    <header className="bg-black text-white sticky top-0 z-100 ">
      {/* 🌐 DESKTOP / LARGE VIEW */}
      <div
        className="hidden lg:grid max-w-7xl mx-auto grid-cols-[1fr_auto_1fr] items-center 
                   px-6 relative transition-all duration-300 
                   py-4 xl:py-6"
      >
        {/* LEFT NAV */}
        <nav
          className="flex items-center justify-start 
                     gap-4 xl:gap-5 
                     text-[12px] xl:text-[12px] 
                     uppercase tracking-[0.05em] 
                     "
        >
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/about" className="hover:text-gray-300 whitespace-nowrap">About Us</Link>

{/* PRODUCTS DROPDOWN */}
<div
  className="relative"
  onMouseEnter={() => window.innerWidth >= 768 && setShowProducts(true)}
  onMouseLeave={() => window.innerWidth >= 768 && setShowProducts(false)}
>
  <Link
    to="/products-grid"
    onClick={(e) => {
      if (window.innerWidth < 768) {
        // ✅ On small screens: go to grid
        navigate("/products-grid");
      } else {
        // ✅ On md+ screens: prevent navigation, toggle dropdown
        e.preventDefault();
        setShowProducts((prev) => !prev);
      }
    }}
    className="hover:text-gray-300 flex items-center gap-1"
  >
    Products <ChevronDown size={12} className="hidden md:inline" />
  </Link>

  {/* ✅ Dropdown visible on md and lg screens */}
  <div
    className={`absolute left-0 top-full mt-4 bg-white rounded-xl shadow-xl border border-gray-100 
    md:w-[700px] lg:w-[850px] xl:w-[1100px] p-6 md:p-8 z-50 transition-all duration-300 ease-out transform
    ${showProducts ? "opacity-100 visible translate-y-[4px]" : "opacity-0 invisible -translate-y-2"}
    hidden md:block`}
  >
   <div className="grid grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-8">

      {products.map((product, i) => (
        <Link
          key={i}
          to={product.link}
          className="flex items-center group cursor-pointer"
        >
          {/* Image */}
          <div className="flex-shrink-0 w-[80px] h-[80px] lg:w-[100px] lg:h-[100px] bg-[#202020] overflow-hidden rounded-md">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Text */}
          <div className="flex flex-col justify-center pl-3 sm:pl-4">
            <h3 className="text-[13px] sm:text-[14px] lg:text-[15px] text-[#202020] font-medium leading-snug whitespace-normal group-hover:underline">
              {product.name}
            </h3>
          </div>
        </Link>
      ))}
    </div>
  </div>
</div>



          <Link to="/automotive-products" className="hover:text-gray-300">Automotive</Link>
          <Link to="/awards" className="hover:text-gray-300">Awards</Link>

        </nav>

        {/* ✅ CENTER LOGO — clickable on all screens */}
        <div className="justify-self-center cursor-pointer" onClick={() => navigate("/")}>
          <img
            src="/images/wiz-logo.png"
            alt="Wizard India"
            className="object-contain w-[220px] max-[1399px]:w-[260px] xl:w-[360px] transition-all duration-300"
          />
        </div>

        {/* RIGHT NAV */}
        <nav
          className="flex items-center justify-end 
                     gap-2 xl:gap-5 
                     text-[12px] xl:text-[12px] 
                     uppercase tracking-[0.05em] 
                     "
        >
          <Link to="/infrastructure" className="hover:text-gray-300 whitespace-nowrap">
            Infrastructure and R&D
          </Link>
<a
  href="/images/WizardIndia-PPT.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-gray-300 whitespace-nowrap"
>
  E-Catalogue
</a>





          <Link
            to="/contact"
            className="border border-white/80 rounded-full 
                       px-4 py-[6px] xl:px-5 xl:py-2 
                       hover:bg-white hover:text-black transition-colors duration-300"
          >
            Contact Us
          </Link>
        </nav>
      </div>

      {/* 📱 MOBILE / TABLET VIEW */}
      <div className="flex lg:hidden items-center justify-between px-4 py-4 relative">
        {/* Hamburger */}
        <button
          aria-label="Menu"
          className="text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* ✅ Center Logo (redirects to homepage) */}
        <div className="flex flex-col items-center text-center cursor-pointer" onClick={() => navigate("/")}>
          <img
            src="/images/wiz-logo.png"
            alt="Wizard India"
            className="w-[160px] h-auto object-contain"
          />
          <span className="text-[10px] tracking-[0.25em] mt-1 opacity-80">
            Credibility Since 1963
          </span>
        </div>

        <div className="w-6" />

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-black text-white text-sm py-4 shadow-lg z-50">
            <div className="flex flex-col items-center gap-4 uppercase tracking-wider">
              <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-gray-300">Home</Link>
              <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-gray-300">About Us</Link>

              {/* ✅ No dropdown on mobile, just redirect */}
              <button
                onClick={handleMobileProductClick}
                className="hover:text-gray-300"
              >
                Products
              </button>

              <Link to="/automotive-products" onClick={() => setMenuOpen(false)} className="hover:text-gray-300">
              Automotive
              </Link>
          <Link to="/awards" onClick={() => setMenuOpen(false)}  className="hover:text-gray-300">Awards</Link>

              <Link to="/infrastructure" onClick={() => setMenuOpen(false)} className="hover:text-gray-300">
                Infrastructure and R&D
              </Link>
              
<a
  href="/images/WizardIndia-PPT.pdf"
  target="_blank"
  rel="noopener noreferrer"
  onClick={() => setMenuOpen(false)}
  className="hover:text-gray-300"
>
  E-Catalogue
</a>



           
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="border border-white/80 rounded-full px-5 py-2 hover:bg-white hover:text-black transition-colors duration-300 "
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
