import { Routes, Route } from "react-router-dom";
import Careers from "./pages/Careers";
import FAQ from "./pages/FAQ";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import Infrastructure from "./pages/Infrastructure";
import Partners from "./pages/Partners";
import ProductDetails from "./pages/ProductDetails";
import ProductEnquiry from "./pages/ProductEnquiry";
import ProductsGrid from "./pages/ProductsGrid";
import AutomotiveProducts from "./pages/AutomotiveProducts";
import ScrollToTop from "./components/ScrollToTop";
import Awards from "./pages/Awards";
import FullPaperCones from "./pages/products/FullPaperCones";
import FabricSurroundCones from "./pages/products/FabricSurroundCones";
import RubberSurroundCones from "./pages/products/RubberSurroundCones";
import FoamSurroundCones from "./pages/products/FoamSurroundCones";
import DampersSpiders from "./pages/products/DampersSpiders";
import Dustcaps from "./pages/products/Dustcaps";
import TweeterWhizzerDualCones from "./pages/products/TweeterWhizzerDualCones";

function App() {
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#1E1E1E] text-white">
        <Header />
        <main className="flex-grow">
          <Routes>
            {/* ✅ Product Routes */}
            <Route
              path="/products/full-paper-cones"
              element={<FullPaperCones />}
            />
            <Route
              path="/products/fabric-surround-cones"
              element={<FabricSurroundCones />}
            />

            <Route
              path="/products/rubber-surround-cones"
              element={<RubberSurroundCones />}
            />
            <Route
              path="/products/foam-surround-cones"
              element={<FoamSurroundCones />}
            />
            <Route
              path="/products/dampers-spiders"
              element={<DampersSpiders />}
            />
            <Route path="/products/dustcaps" element={<Dustcaps />} />

            <Route
              path="/products/tweeter-whizzer-dual-cones"
              element={<TweeterWhizzerDualCones />}
            />
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/product-details" element={<ProductDetails />} />
            <Route path="/product-enquiry" element={<ProductEnquiry />} />
            <Route path="/products-grid" element={<ProductsGrid />} />
            <Route
              path="/automotive-products"
              element={<AutomotiveProducts />}
            />
            <Route path="/awards" element={<Awards />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
