"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";

const MorphingNavigation = ({
  links,
  onLinkClick,
  initialTop = 72,
  compactTop = 16,
  scrollThreshold = 80,
  className,
}) => {
  const navRef = useRef(null);

  const [isCompact, setIsCompact] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  /* MOBILE DETECTION */
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () =>
      window.removeEventListener("resize", checkMobile);
  }, []);

  /* SCROLL */
  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > scrollThreshold);
    };

    window.addEventListener("scroll", onScroll);

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, [scrollThreshold]);

  const showHamburger = isMobile || isCompact;

  return (
    <>
      {/* NAVBAR */}
      <motion.header
        className={cn(
          "fixed z-40 w-full flex justify-center",
          className
        )}
        animate={{
          top: showHamburger
            ? compactTop
            : initialTop,
        }}
      >
        <motion.nav
          ref={navRef}
          className="
            relative
            flex
            items-center
            justify-center
            backdrop-blur-xl
            border
            shadow-xl
            bg-white/80
            dark:bg-black/70
            border-slate-200
            dark:border-white/10
          "
          animate={{
            width: showHamburger ? 64 : 520,
            height: 64,
            borderRadius: 9999,
          }}
          transition={{
            duration: 0.35,
          }}
        >
          {/* DESKTOP NAV */}
          {!showHamburger &&
            links.map((link) => (
              <button
                key={link.id}
                onClick={() => onLinkClick?.(link)}
                className="
                  px-4 py-2
                  text-sm
                  font-semibold
                  text-slate-700
                  dark:text-white
                  hover:text-[#ea005a]
                  transition
                "
              >
                {link.label}
              </button>
            ))}

          {/* MOBILE BUTTON */}
          {showHamburger && (
            <button
              onClick={() => setIsOpen(true)}
              className="
                flex
                flex-col
                gap-1
                items-center
                justify-center
                w-full
                h-full
                text-slate-700
                dark:text-white
              "
            >
              <span className="w-5 h-[2px] bg-current"></span>
              <span className="w-5 h-[2px] bg-current"></span>
              <span className="w-5 h-[2px] bg-current"></span>
            </button>
          )}
        </motion.nav>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[9998]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* MENU */}
           <motion.div
  className="
    fixed
    top-24
    left-4
    right-4

    rounded-3xl
    p-8

    bg-white
    dark:bg-[#0a0a0a]

    border
    border-slate-200
    dark:border-white/10

    shadow-2xl

    z-[9999]
  "
              initial={{
                opacity: 0,
                y: -20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -20,
              }}
            >
              <div className="flex flex-col gap-6 items-center">
                {links.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setIsOpen(false);
                      onLinkClick?.(link);
                    }}
                    className="
                      text-lg
                      font-bold
                      text-slate-800
                      dark:text-white
                      hover:text-[#ea005a]
                      transition
                    "
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default MorphingNavigation;