import React from "react";
import { motion } from "framer-motion";
import logoImg from "../assets/logo.png";

const AnimatedLogo = () => {
  return (
    <div className="flex items-center space-x-2 group cursor-pointer overflow-hidden">
      
      {/* Logo Animation */}
      <motion.img
        src={logoImg}
        alt="Cloudiefy Logo"
        animate={{
          y: [0, -2, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="h-8 w-auto object-contain dark:invert"
      />

      {/* Text Section */}
      <div className="flex items-center space-x-1">
        
        <motion.span
          animate={{
            y: [0, -3, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0,
          }}
          className="text-xl font-bold text-slate-900 dark:text-white tracking-tight"
        >
          Cloudie
        </motion.span>

        <motion.span
          animate={{
            y: [0, 3, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.2,
          }}
          className="
            text-xl
            font-bold
            bg-gradient-to-r
            from-[#ea005a]
            to-[#ea005a]
            bg-clip-text
            text-transparent
            tracking-tight
          "
        >
          FY
        </motion.span>
      </div>
    </div>
  );
};

export default AnimatedLogo;