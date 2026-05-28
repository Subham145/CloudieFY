import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  ClipboardList,
  PenTool,
  Code2,
  Rocket,
  ShieldCheck,
} from "lucide-react";

/* ================= PROCESS DATA ================= */

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We understand your business goals, target audience, and technical requirements before planning the project.",
    icon: Search,
  },

  {
    number: "02",
    title: "Planning",
    description:
      "We create a strategic roadmap, project architecture, timelines, and execution plan for smooth delivery.",
    icon: ClipboardList,
  },

  {
    number: "03",
    title: "Design",
    description:
      "Modern UI/UX design focused on branding, user experience, responsiveness, and conversion optimization.",
    icon: PenTool,
  },

  {
    number: "04",
    title: "Development",
    description:
      "Scalable and high-performance development using modern technologies and clean architecture.",
    icon: Code2,
  },

  {
    number: "05",
    title: "Deployment",
    description:
      "Secure deployment, optimization, testing, and launch to ensure reliability and performance.",
    icon: Rocket,
  },

  {
    number: "06",
    title: "Support",
    description:
      "Continuous support, maintenance, upgrades, monitoring, and long-term technical assistance.",
    icon: ShieldCheck,
  },
];

/* ================= COMPONENT ================= */

const Process = () => {
  return (
    <section className="relative py-32 overflow-hidden">

      {/* ================= BACKGROUND GLOWS ================= */}

      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ea005a]/10 blur-3xl rounded-full pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ================= HEADER ================= */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24 relative"
        >

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="
              inline-flex
              items-center
              gap-2
              px-5
              py-2
              rounded-full
              bg-white/70
              dark:bg-white/[0.05]
              border
              border-slate-200
              dark:border-white/10
              backdrop-blur-xl
              mb-8
              shadow-lg
            "
          >
            <div className="w-2 h-2 rounded-full bg-[#ea005a]" />

            <span className="text-sm font-semibold tracking-[3px] uppercase text-[#ea005a]">
              Our Process
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="
              text-5xl
              md:text-7xl
              font-black
              tracking-[-4px]
              leading-[0.95]
              mb-8
              max-w-5xl
              mx-auto
            "
          >
            From Idea
            <br />

            <span className="gradient-text">
              To Scalable Product.
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="
              max-w-3xl
              mx-auto
              text-lg
              md:text-xl
              leading-relaxed
              text-slate-600
              dark:text-gray-400
            "
          >
            Our streamlined development process ensures
            fast delivery, scalable architecture, and
            high-quality digital experiences.
          </motion.p>

        </motion.div>

        {/* ================= TIMELINE ================= */}

        <div className="relative">

          {/* Center Line */}
          <div className="
            hidden lg:block
            absolute
            top-0
            bottom-0
            left-1/2
            w-px
            bg-gradient-to-b
            from-transparent
            via-[#ea005a]/30
            to-transparent
          " />

          <div className="space-y-12">

            {processSteps.map((step, index) => {

              const isLeft = index % 2 === 0;

              return (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.1,
                  }}
                  viewport={{ once: true }}
                  className={`
                    relative
                    flex
                    items-center
                    ${isLeft ? "lg:justify-start" : "lg:justify-end"}
                  `}
                >

                  {/* Timeline Dot */}
                  <div className="
                    hidden lg:flex
                    absolute
                    left-1/2
                    -translate-x-1/2
                    w-6
                    h-6
                    rounded-full
                    bg-[#ea005a]
                    border-4
                    border-white
                    dark:border-[#060606]
                    shadow-[0_0_30px_rgba(234,0,90,0.5)]
                    z-20
                  " />

                  {/* Card */}
                  <motion.div
                    whileHover={{
                      y: -5,
                      scale: 1.01,
                    }}
                    className="
                      relative
                      w-full
                      lg:w-[46%]
                      overflow-hidden
                      rounded-3xl
                      border
                      border-slate-200
                      dark:border-white/10
                      bg-white/70
                      dark:bg-white/[0.03]
                      backdrop-blur-xl
                      p-8
                      transition-all
                      duration-500
                      hover:border-[#ea005a]/30
                      hover:shadow-[0_20px_80px_rgba(234,0,90,0.12)]
                      group
                    "
                  >

                    {/* Glow */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-[#ea005a]/10 blur-3xl rounded-full" />

                    {/* Top */}
                    <div className="flex items-start justify-between mb-8 relative z-10">

                      {/* Icon */}
                      <div className="
                        w-16
                        h-16
                        rounded-2xl
                        bg-[#ea005a]/10
                        flex
                        items-center
                        justify-center
                        text-[#ea005a]
                        group-hover:bg-[#ea005a]
                        group-hover:text-white
                        transition-all
                        duration-500
                      ">
                        <step.icon size={30} />
                      </div>

                      {/* Number */}
                      <div className="
                        text-5xl
                        font-black
                        text-[#ea005a]/20
                        tracking-[-3px]
                      ">
                        {step.number}
                      </div>

                    </div>

                    {/* Content */}
                    <div className="relative z-10">

                      <h3 className="text-3xl font-bold tracking-tight mb-4">
                        {step.title}
                      </h3>

                      <p className="
                        text-lg
                        leading-relaxed
                        text-slate-600
                        dark:text-gray-400
                      ">
                        {step.description}
                      </p>

                    </div>

                  </motion.div>

                </motion.div>

              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Process;