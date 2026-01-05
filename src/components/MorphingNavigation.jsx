"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";

export const MorphingNavigation = ({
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

  /* ================= SCROLL BEHAVIOUR ================= */
  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > scrollThreshold);
      setIsOpen(false);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollThreshold]);

  /* ================= CLOSE ON OUTSIDE CLICK ================= */
  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <>
      {/* ===== BACKDROP BLUR ===== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      {/* ================= NAV BAR ================= */}
      <motion.header
        className={cn(
          "fixed z-50 w-full flex justify-center",
          className
        )}
        animate={{ top: isCompact ? compactTop : initialTop }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <motion.nav
          ref={navRef}
          className={cn(
            "relative flex items-center justify-center gap-2 px-6 backdrop-blur-xl",
            "border shadow-lg",
            "bg-white/70 dark:bg-black/60",
            "border-slate-200 dark:border-white/10",
          )}
          animate={{
            width: isCompact ? 72 : 520,
            height: isCompact ? 72 : 64,
            borderRadius: isCompact ? 9999 : 9999,
          }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          {/* ===== DESKTOP LINKS ===== */}
          <AnimatePresence>
            {!isCompact &&
              links.map((link, i) => (
                <motion.button
                  key={link.id}
                  onClick={() => onLinkClick?.(link)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.05 }}
                  className="
                    px-4 py-2 text-sm font-semibold
                    text-slate-700 dark:text-gray-200
                    hover:text-[#ea005a]
                    transition-colors
                  "
                >
                  {link.label}
                </motion.button>
              ))}
          </AnimatePresence>

          {/* ===== COMPACT MENU BUTTON ===== */}
          {isCompact && (
            <motion.button
              onClick={() => setIsOpen((v) => !v)}
              className="
                absolute inset-0 flex items-center justify-center
                rounded-full
                text-slate-700 dark:text-white
                hover:text-[#ea005a]
              "
              whileTap={{ scale: 0.9 }}
            >
              <div className="flex flex-col gap-1">
                <span className="w-5 h-[2px] bg-current" />
                <span className="w-5 h-[2px] bg-current" />
                <span className="w-5 h-[2px] bg-current" />
              </div>
            </motion.button>
          )}
        </motion.nav>
      </motion.header>

      {/* ================= FULLSCREEN MENU ================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="
                w-[90%] max-w-sm rounded-3xl p-8
                bg-white dark:bg-[#0a0a0a]
                border border-slate-200 dark:border-white/10
                shadow-2xl
              "
            >
              <div className="flex flex-col gap-5 text-center">
                {links.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setIsOpen(false);
                      onLinkClick?.(link);
                    }}
                    className="
                      text-xl font-bold
                      text-slate-800 dark:text-white
                      hover:text-[#ea005a]
                      transition-colors
                    "
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MorphingNavigation;
