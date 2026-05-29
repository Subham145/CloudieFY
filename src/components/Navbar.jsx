import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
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
  const navigate = useNavigate();

  return (
    <>
      {/* ================= LOGO ================= */}

      <div className="fixed top-3 left-3 sm:top-4 sm:left-4 md:top-6 md:left-6 z-[100]">
        <Link to="/">
          <div className="scale-75 sm:scale-90 md:scale-100 origin-left">
            <AnimatedLogo />
          </div>
        </Link>
      </div>

      {/* ================= RIGHT SECTION ================= */}

      <div className="fixed top-3 right-3 sm:top-4 sm:right-4 md:top-5 md:right-6 z-[100] flex items-center gap-2 md:gap-4">

        <ToggleTheme animationType="circle-spread" />

        <Link
          to="/contact"
          className="
            hidden md:flex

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

      {/* ================= NAVIGATION ================= */}

      <MorphingNavigation
        links={navLinks}
        scrollThreshold={120}
        onLinkClick={(link) => {
          if (link.href !== location.pathname) {
            navigate(link.href);
          }
        }}
      />
    </>
  );
};

export default Navbar;