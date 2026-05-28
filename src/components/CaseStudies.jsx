import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  TrendingUp,
  ShoppingCart,
  Database,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";

/* ================= CASE STUDIES DATA ================= */

const caseStudies = [
  {
    company: "Pareek Group",
    category: "CRM + Automation System",
    result: "+240% Workflow Efficiency",
    description:
      "Developed a custom CRM and automation platform to streamline sales, inquiries, and client management operations.",
    icon: Database,
    gradient: "from-[#ea005a] to-pink-600",
    link: "https://pareekgroup.in",
  },

  {
    company: "Mobimart",
    category: "E-Commerce Platform",
    result: "+180% Online Orders",
    description:
      "Built a modern mobile e-commerce platform with Razorpay integration, inventory management, and analytics dashboard.",
    icon: ShoppingCart,
    gradient: "from-blue-500 to-cyan-600",
    link: "https://mobimartindia.com",
  },

  {
    company: "Printerwala",
    category: "Inventory + Payment System",
    result: "Automated Business Operations",
    description:
      "Created a scalable inventory and billing solution with online payments, order tracking, and automated invoicing.",
    icon: TrendingUp,
    gradient: "from-orange-500 to-red-600",
    link: "https://printerwalaindore.com",
  },

  {
    company: "Arihant Collection",
    category: "Brand Website + Growth",
    result: "+300% Better Online Presence",
    description:
      "Designed a premium fashion storefront optimized for conversions, branding, and mobile-first shopping experience.",
    icon: Globe,
    gradient: "from-violet-500 to-purple-700",
    link: "https://arihantcollection.tech",
  },
];

/* ================= COMPONENT ================= */

const CaseStudies = () => {
  return (
    <section className="relative py-32 overflow-hidden">

      {/* ================= BACKGROUND GLOW ================= */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#ea005a]/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ================= HEADER ================= */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24 relative"
        >

          {/* Glow */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-72 h-72 bg-[#ea005a]/10 blur-3xl rounded-full pointer-events-none" />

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
              Case Studies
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
            Real Projects.
            <br />

            <span className="gradient-text">
              Real Business Results.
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
            We design and develop scalable digital platforms that help
            businesses automate operations, improve customer experience,
            and accelerate long-term growth.
          </motion.p>

        </motion.div>

        {/* ================= GRID ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {caseStudies.map((study, index) => (

            <motion.a
              key={index}
              href={study.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.02
              }}
              className="
                relative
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
                hover:shadow-[0_20px_80px_rgba(234,0,90,0.15)]
                group
                cursor-pointer
                block
              "
            >

              {/* Gradient Glow */}
              <div
                className={`
                  absolute
                  top-0
                  right-0
                  w-40
                  h-40
                  bg-gradient-to-br
                  ${study.gradient}
                  opacity-10
                  blur-3xl
                  rounded-full
                `}
              />

              {/* Top Row */}
              <div className="flex items-start justify-between mb-8 relative z-10">

                <div
                  className={`
                    w-16
                    h-16
                    rounded-2xl
                    bg-gradient-to-br
                    ${study.gradient}
                    flex
                    items-center
                    justify-center
                    text-white
                    shadow-lg
                    group-hover:scale-110
                    transition-transform
                    duration-500
                  `}
                >
                  <study.icon size={30} />
                </div>

                <div className="flex items-center gap-2 text-[#ea005a] font-semibold">
                  View Project

                  <ArrowUpRight
                    size={18}
                    className="
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                      transition-transform
                    "
                  />
                </div>

              </div>

              {/* Content */}
              <div className="relative z-10">

                <p className="text-sm uppercase tracking-[3px] text-slate-500 dark:text-gray-500 mb-3">
                  {study.category}
                </p>

                <h3 className="text-3xl font-bold tracking-tight mb-4">
                  {study.company}
                </h3>

                <div
                  className="
                    inline-flex
                    items-center
                    px-4
                    py-2
                    rounded-full
                    bg-[#ea005a]/10
                    text-[#ea005a]
                    font-semibold
                    mb-6
                  "
                >
                  {study.result}
                </div>

                <p className="text-slate-600 dark:text-gray-400 leading-relaxed text-lg">
                  {study.description}
                </p>

              </div>

            </motion.a>

          ))}

        </div>

        {/* ================= CTA ================= */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >

          <Link
            to="/portfolio"
            className="
              inline-flex
              items-center
              gap-2
              px-10
              py-5
              rounded-2xl
              bg-[#ea005a]
              text-white
              font-bold
              hover:bg-[#c4004c]
              transition-all
              duration-300
              hover:scale-105
              shadow-[0_15px_50px_rgba(234,0,90,0.35)]
            "
          >
            Explore More Projects

            <ArrowUpRight size={20} />
          </Link>

        </motion.div>

      </div>
    </section>
  );
};

export default CaseStudies;