import React from "react";

import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { AnimatePresence } from "framer-motion";
/* ================= COMPONENTS ================= */

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ChatBot from "./components/ChatBot";
import InteractiveGridBackground from "./components/InteractiveGridBackground";


/* ================= PAGES ================= */

import Home from "./pages/Home";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import DataDeletion from "./pages/DataDeletion";

/* ================= ROUTES ================= */

const AnimatedRoutes = () => {

  const location = useLocation();

  return (
    <AnimatePresence mode="wait">

      <Routes
        location={location}
        key={location.pathname}
      >

        <Route path="/" element={<Home />} />

        <Route
          path="/services"
          element={<Services />}
        />

        <Route
          path="/portfolio"
          element={<Portfolio />}
        />

        <Route path="/about" element={<About />} />
        <Route path="/about-us" element={<About />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/data-deletion" element={<DataDeletion />} />

      </Routes>

    </AnimatePresence>
  );
};

/* ================= APP ================= */

function App() {

  return (
    <>

      {/* Scroll Top */}
      <ScrollToTop />

      {/* Main Wrapper */}
      <div
        className="
          relative
          min-h-screen
          bg-white
          dark:bg-[#050505]
          text-slate-900
          dark:text-white
          overflow-hidden
        "
      >

        {/* Floating Background */}
        <InteractiveGridBackground />
        

        {/* ChatBot */}
        <ChatBot />

        {/* Actual Website Content */}
        <div className="relative z-10">

          {/* Navbar */}
          <Navbar />

          {/* Pages */}
          <AnimatedRoutes />

          {/* Footer */}
          <Footer />

        </div>

      </div>

    </>
  );
}

export default App;