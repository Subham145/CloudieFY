import React from "react";
import { motion } from "framer-motion";

const Loader = () => {

  return (

    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        filter: "blur(10px)",
      }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        fixed
        inset-0
        z-[9999]
        overflow-hidden
        bg-white
        dark:bg-[#050505]
        flex
        items-center
        justify-center
      "
    >

      {/* Glow */}
      <div className="
        absolute
        top-1/2
        left-1/2
        -translate-x-1/2
        -translate-y-1/2
        w-[600px]
        h-[600px]
        bg-[#ea005a]/10
        blur-[140px]
        rounded-full
      " />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Logo */}
        <motion.img
          animate={{
            rotate: [0, 8, -8, 0],
            y: [0, -4, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          src="/logo.png"
          alt="CloudieFY"
          className="h-20 w-auto object-contain mb-8"
        />

        {/* Text */}
        <h1 className="
          text-5xl
          md:text-6xl
          font-black
          tracking-[-3px]
          mb-6
        ">
          Cloudie<span className="text-[#ea005a]">FY</span>
        </h1>

        {/* Loading */}
        <p className="
          text-sm
          uppercase
          tracking-[5px]
          text-slate-500
          dark:text-gray-400
          font-semibold
          mb-8
        ">
          Loading Experience
        </p>

        {/* Bar */}
        <div className="
          relative
          w-[260px]
          h-[6px]
          rounded-full
          overflow-hidden
          bg-slate-200
          dark:bg-white/10
        ">

          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: 2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              absolute
              left-0
              top-0
              h-full
              rounded-full
              bg-gradient-to-r
              from-[#ea005a]
              via-pink-500
              to-violet-500
            "
          />

        </div>

      </div>

    </motion.div>
  );
};

export default Loader;