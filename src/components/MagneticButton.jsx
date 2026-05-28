import React, { useRef } from "react";

import { motion } from "framer-motion";

/* ================= COMPONENT ================= */

const MagneticButton = ({
  children,
  className = "",
  strength = 40,
  glow = true,
  ...props
}) => {

  const buttonRef = useRef(null);

  /* ================= HANDLE MOVE ================= */

  const handleMouseMove = (e) => {

    const button = buttonRef.current;

    if (!button) return;

    const rect = button.getBoundingClientRect();

    const x =
      e.clientX - rect.left - rect.width / 2;

    const y =
      e.clientY - rect.top - rect.height / 2;

    button.style.transform = `
      translate3d(
        ${x / strength}px,
        ${y / strength}px,
        0
      )
    `;
  };

  /* ================= RESET ================= */

  const handleMouseLeave = () => {

    const button = buttonRef.current;

    if (!button) return;

    button.style.transform =
      "translate3d(0px, 0px, 0px)";
  };

  return (

    <motion.div

      ref={buttonRef}

      onMouseMove={handleMouseMove}

      onMouseLeave={handleMouseLeave}

      whileTap={{
        scale: 0.95,
      }}

      transition={{
        type: "spring",
        stiffness: 180,
        damping: 12,
        mass: 0.4,
      }}

      className={`
        relative
        inline-flex
        items-center
        justify-center
        will-change-transform
        transition-transform
        duration-300
        ease-out
        ${className}
      `}

      {...props}
    >

      {/* Glow */}

      {glow && (

        <div className="
          absolute
          inset-0
          rounded-[inherit]
          bg-[#ea005a]/20
          blur-2xl
          scale-75
          opacity-0
          transition-all
          duration-500
          group-hover:opacity-100
          group-hover:scale-100
          pointer-events-none
        " />

      )}

      {/* Content */}

      <div className="
        relative
        z-10
        w-full
      ">

        {children}

      </div>

    </motion.div>
  );
};

export default MagneticButton;