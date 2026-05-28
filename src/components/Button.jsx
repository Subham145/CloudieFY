import React from "react";

import MagneticButton from "./MagneticButton";

/* ================= COMPONENT ================= */

const Button = ({
  children,
  className = "",
  variant = "primary",
  ...props
}) => {

  /* ================= VARIANTS ================= */

  const variants = {

    primary: `
      bg-[#ea005a]
      hover:bg-[#d10052]
      text-white
      shadow-[0_10px_30px_rgba(234,0,90,0.25)]
      hover:shadow-[0_15px_40px_rgba(234,0,90,0.35)]
    `,

    secondary: `
      border
      border-[#ea005a]/30
      text-[#ea005a]
      hover:bg-[#ea005a]
      hover:text-white
      bg-white/60
      dark:bg-white/[0.03]
      backdrop-blur-xl
    `,
  };

  return (

    <MagneticButton>

      <button

        className={`

          group
          relative
          overflow-hidden
          inline-flex
          items-center
          justify-center

          px-8
          py-4

          rounded-2xl

          font-semibold
          tracking-wide

          transition-all
          duration-300

          hover:scale-105
          active:scale-95

          ${variants[variant]}

          ${className}

        `}

        {...props}
      >

        {/* Shine */}

        <span className="
          absolute
          inset-0
          overflow-hidden
          rounded-2xl
        ">

          <span className="
            absolute
            top-0
            left-[-120%]
            h-full
            w-[120%]
            rotate-12
            bg-gradient-to-r
            from-transparent
            via-white/20
            to-transparent
            transition-all
            duration-1000
            group-hover:left-[120%]
          " />

        </span>

        {/* Text */}

        <span className="
          relative
          z-10
        ">

          {children}

        </span>

      </button>

    </MagneticButton>
  );
};

export default Button;