import React from "react";
import { useLocation, Link } from "react-router-dom";
import MorphingNavigation from "./MorphingNavigation";
import ToggleTheme from "./ToggleTheme";
import AnimatedLogo from "./AnimatedLogo";
const navLinks = [
  { id: "home", label: "Home", href: "/" },
  { id: "services", label: "Services", href: "/services" },
  { id: "portfolio", label: "Portfolio", href: "/portfolio" },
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
       <Link to="/">
  <AnimatedLogo />
</Link>
      </div>

      {/* ================= THEME TOGGLE + CTA (TOP RIGHT) ================= */}
      <div className="fixed top-5 right-6 z-[60] flex items-center gap-4">
        <ToggleTheme animationType="circle-spread" />
        <Link
          to="/contact"
         className="
  relative
  overflow-hidden

  bg-[#ea005a]
  text-white

  px-6
  py-3

  rounded-2xl
  font-semibold

  shadow-[0_15px_50px_rgba(234,0,90,0.35)]

  hover:shadow-[0_20px_60px_rgba(234,0,90,0.45)]
  hover:scale-105

  transition-all
  duration-300

  active:scale-95

  before:absolute
  before:top-0
  before:left-[-120%]
  before:w-full
  before:h-full
  before:bg-gradient-to-r
  before:from-transparent
  before:via-white/20
  before:to-transparent
  before:transition-all
  before:duration-700

  hover:before:left-[120%]
"
        >
          Get Started
        </Link>
      </div>

      {/* ================= MORPHING NAV (CENTER) ================= */}
      <MorphingNavigation
        links={navLinks}
        theme="minimal"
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