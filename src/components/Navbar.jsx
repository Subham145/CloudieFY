import React from "react";
import { useLocation, Link } from "react-router-dom";
import MorphingNavigation from "./MorphingNavigation";
import ToggleTheme from "./ToggleTheme";

const navLinks = [
  { id: "home", label: "Home", href: "/" },
  { id: "services", label: "Services", href: "/services" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <>
      {/* ================= LOGO SECTION (TOP LEFT) ================= */}
      {/* Added 'fixed' and z-index to ensure it stays on top of the background */}
      <div className="fixed top-6 left-6 z-[60]">
        <Link to="/" className="flex items-center space-x-2 group">
          <img 
            src="/logo.png"
            alt="Cloudiefy Logo" 
            className="h-8 w-auto object-contain transition-all duration-300 dark:invert"
          />
          {/* Fix: Ensure text is 'slate-900' in light and white/light in dark. 
             Changed 'dark:text-text-light' to 'dark:text-white' for standard safety.
          */}
          <span className="text-xl font-bold text-slate-900 dark:text-white">
            Cloudie<span className="text-[#ea005a]">FY</span>
          </span>
        </Link>
      </div>

      {/* ================= THEME TOGGLE + CTA (TOP RIGHT) ================= */}
      <div className="fixed top-5 right-6 z-[60] flex items-center gap-4">
        <ToggleTheme animationType="circle-spread" />
        <Link
          to="/contact"
          className="
            bg-[#ea005a]
            text-white
            px-5 py-2.5
            rounded-xl
            font-semibold
            shadow-lg
            hover:shadow-[#ea005a]/20
            hover:scale-105
            transition-all
            active:scale-95
          "
        >
          Get Started
        </Link>
      </div>

      {/* ================= MORPHING NAV (CENTER) ================= */}
      <MorphingNavigation
        links={navLinks}
        theme="glass"
        enablePageBlur
        scrollThreshold={120}
        enableSmoothTransitions={false}
        onLinkClick={(link) => {
          if (link.href !== location.pathname) {
             // Use React Router navigation if possible, but keeping your logic:
             window.location.href = link.href;
          }
        }}
      />
    </>
  );
};

export default Navbar;