import React from "react";

import CountUp from "react-countup";

import { motion } from "framer-motion";

import {
  Briefcase,
  Users,
  Rocket,
  Star,
} from "lucide-react";

/* ================= DATA ================= */

const stats = [
  {
    icon: Briefcase,
    number: 50,
    suffix: "+",
    label: "Projects Delivered",
  },

  {
    icon: Users,
    number: 80,
    suffix: "+",
    label: "Happy Clients",
  },

  {
    icon: Rocket,
    number: 5,
    suffix: "+",
    label: "Years Experience",
  },

  {
    icon: Star,
    number: 99,
    suffix: "%",
    label: "Client Satisfaction",
  },
];

/* ================= COMPONENT ================= */

const StatsSection = () => {

  return (
    <section className="
      relative
      py-28
      overflow-hidden
    ">

      {/* ================= BACKGROUND ================= */}

      <div className="
        absolute
        inset-0
        bg-grid
        opacity-30
      " />

      <div className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[600px]
        h-[600px]
        bg-[#ea005a]/10
        blur-[140px]
        rounded-full
      " />

      {/* ================= CONTAINER ================= */}

      <div className="
        max-w-7xl
        mx-auto
        px-6
        relative
        z-10
      ">

        {/* ================= HEADER ================= */}

        <motion.div

          initial={{
            opacity: 0,
            y: 40,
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
            mb-20
          "
        >

          <p className="
            text-sm
            uppercase
            tracking-[4px]
            text-[#ea005a]
            font-semibold
            mb-5
          ">
            Our Impact
          </p>

          <h2 className="
            section-title
            mb-6
          ">
            Delivering Digital
            <br />

            <span className="gradient-text">
              Success Stories
            </span>
          </h2>

          <p className="
            section-subtitle
            max-w-3xl
            mx-auto
          ">
            We help businesses scale faster
            with modern technology, automation,
            and high-performance digital solutions.
          </p>

        </motion.div>

        {/* ================= STATS GRID ================= */}

        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-8
        ">

          {stats.map((item, index) => (

            <motion.div
              key={index}

              initial={{
                opacity: 0,
                y: 50,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}

              viewport={{
                once: true,
              }}

              whileHover={{
                y: -10,
              }}

              className="
                relative
                overflow-hidden
                rounded-3xl
                p-8
                border
                border-slate-200
                dark:border-white/10
                bg-white/70
                dark:bg-white/[0.03]
                backdrop-blur-2xl
                transition-all
                duration-500
                hover:border-[#ea005a]/30
                hover:shadow-[0_20px_60px_rgba(234,0,90,0.15)]
                group
              "
            >

              {/* Glow */}
              <div className="
                absolute
                top-0
                right-0
                w-40
                h-40
                bg-[#ea005a]/10
                blur-3xl
                rounded-full
              " />

              {/* Icon */}
              <div className="
                relative
                z-10
                w-16
                h-16
                rounded-2xl
                bg-[#ea005a]/10
                flex
                items-center
                justify-center
                text-[#ea005a]
                mb-8
                group-hover:scale-110
                transition-transform
                duration-500
              ">

                <item.icon size={30} />

              </div>

              {/* Number */}
              <h3 className="
                relative
                z-10
                text-5xl
                font-black
                tracking-[-3px]
                mb-3
              ">

                <CountUp
                  end={item.number}
                  duration={3}
                  enableScrollSpy
                  scrollSpyOnce
                />

                {item.suffix}

              </h3>

              {/* Label */}
              <p className="
                relative
                z-10
                text-lg
                text-slate-600
                dark:text-gray-400
                font-medium
              ">
                {item.label}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default StatsSection;