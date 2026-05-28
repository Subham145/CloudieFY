import React from "react";

import { motion } from "framer-motion";

import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiFirebase,
  SiGooglecloud,
  SiShopify,
  SiDocker,
  SiRazorpay,
} from "react-icons/si";

/* ================= DATA ================= */

const techs = [
  {
    name: "React",
    icon: SiReact,
    color: "text-cyan-400",
  },

  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "text-green-500",
  },

  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "text-green-600",
  },

  {
    name: "Express",
    icon: SiExpress,
    color: "text-gray-400",
  },

  {
    name: "Tailwind",
    icon: SiTailwindcss,
    color: "text-sky-400",
  },

  {
    name: "Firebase",
    icon: SiFirebase,
    color: "text-yellow-500",
  },

  {
    name: "AWS",
    icon: SiGooglecloud,
    color: "text-orange-400",
  },

  {
    name: "Shopify",
    icon: SiShopify,
    color: "text-green-500",
  },

  {
    name: "Docker",
    icon: SiDocker,
    color: "text-blue-400",
  },

  {
    name: "Razorpay",
    icon: SiRazorpay,
    color: "text-blue-500",
  },
];

/* ================= COMPONENT ================= */

const TechMarquee = () => {

  return (
    <section className="
      relative
      py-24
      overflow-hidden
    ">

      {/* ================= TOP FADE ================= */}

      <div className="
        absolute
        left-0
        top-0
        w-40
        h-full
        z-20
        bg-gradient-to-r
        from-white
        dark:from-[#050505]
        to-transparent
      " />

      {/* ================= RIGHT FADE ================= */}

      <div className="
        absolute
        right-0
        top-0
        w-40
        h-full
        z-20
        bg-gradient-to-l
        from-white
        dark:from-[#050505]
        to-transparent
      " />

      {/* ================= HEADER ================= */}

      <motion.div

        initial={{
          opacity: 0,
          y: 30,
        }}

        whileInView={{
          opacity: 1,
          y: 0,
        }}

        transition={{
          duration: 0.7,
        }}

        viewport={{
          once: true,
        }}

        className="
          text-center
          mb-16
          px-6
        "
      >

        <p className="
          text-sm
          uppercase
          tracking-[4px]
          text-[#ea005a]
          font-semibold
          mb-4
        ">
          Technologies
        </p>

        <h2 className="
          section-title
          mb-5
        ">
          Powered By
          <br />

          <span className="gradient-text">
            Modern Tech Stack
          </span>
        </h2>

        <p className="
          section-subtitle
          max-w-3xl
          mx-auto
        ">
          We build scalable digital solutions
          using cutting-edge technologies,
          cloud infrastructure, and modern frameworks.
        </p>

      </motion.div>

      {/* ================= MARQUEE ================= */}

      <div className="
        relative
        flex
        overflow-hidden
      ">

        <motion.div

          animate={{
            x: ["0%", "-50%"],
          }}

          transition={{
            duration: 18,
            ease: "linear",
            repeat: Infinity,
          }}

          className="
            flex
            gap-8
            min-w-max
          "
        >

          {[...techs, ...techs].map(
            (tech, index) => {

              const Icon = tech.icon;

              return (
                <div
                  key={index}
                  className="
                    flex
                    items-center
                    gap-4
                    px-8
                    py-5
                    rounded-3xl
                    border
                    border-slate-200
                    dark:border-white/10
                    bg-white/70
                    dark:bg-white/[0.03]
                    backdrop-blur-xl
                    hover:border-[#ea005a]/30
                    transition-all
                    duration-300
                    min-w-[220px]
                    hover:-translate-y-1
                    hover:shadow-[0_10px_40px_rgba(234,0,90,0.12)]
                  "
                >

                  <div className={tech.color}>
                    <Icon size={34} />
                  </div>

                  <div>

                    <h3 className="
                      text-lg
                      font-bold
                    ">
                      {tech.name}
                    </h3>

                    <p className="
                      text-sm
                      text-slate-500
                      dark:text-gray-400
                    ">
                      Enterprise Ready
                    </p>

                  </div>

                </div>
              );

            }
          )}

        </motion.div>

      </div>

    </section>
  );
};

export default TechMarquee;