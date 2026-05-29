import React, { useState, useEffect } from 'react';
import VantaGlobe from "../components/VantaGlobe";
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CaseStudies from "../components/CaseStudies";
import StatsSection from "../components/StatsSection";
import TechMarquee from "../components/TechMarquee";
import Testimonials from "../components/Testimonials";
import {
  ArrowRight,
  Shield,
  Zap,
  Users,
  Cloud,
  Code,
  Database,
  Rocket,
  BarChart3,
  CheckCircle
} from 'lucide-react';

/* ================= CONTENT ================= */

const CONTENT = {
  strategicChoices: [
    {
      icon: Rocket,
      title: 'Fast Delivery',
      description:
        'Quick project turnaround without compromising on quality. Agile development methodology ensures your project launches on time.'
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description:
        'Round-the-clock technical support and maintenance. Our team stays committed to your project success long after launch.'
    },
    {
      icon: Zap,
      title: 'Scalable Architecture',
      description:
        'Future-proof solutions built to grow with your business from startup to enterprise.'
    }
  ],

  techStack: [
    { name: 'React', color: 'from-blue-400 to-blue-600' },
    { name: 'Node.js', color: 'from-green-400 to-green-600' },
    { name: 'MongoDB', color: 'from-green-500 to-emerald-700' },
    { name: 'Express', color: 'from-gray-600 to-gray-800' },
    { name: 'AWS', color: 'from-orange-400 to-orange-600' },
    { name: 'Docker', color: 'from-blue-400 to-cyan-600' },
    { name: 'Firebase', color: 'from-yellow-400 to-red-500' },
    { name: 'Shopify', color: 'from-cyan-400 to-blue-600' },
    { name: 'Tailwind CSS', color: 'from-cyan-400 to-blue-500' },
    { name: 'Razorpay', color: 'from-blue-600 to-blue-800' },
    { name: 'PhonePe', color: 'from-purple-500 to-purple-700' },
    { name: 'WordPress', color: 'from-blue-500 to-blue-700' }
  ]
};

/* ================= ANIMATIONS ================= */

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

/* ================= SECTION HEADER ================= */

const SectionHeader = ({ title, subtitle }) => (
  <motion.div
    variants={FADE_UP}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="text-center mb-20 relative z-10"
  >
    <h2 className="section-title mb-5">
      {title}
    </h2>

    <p className="section-subtitle max-w-3xl mx-auto">
      {subtitle}
    </p>
  </motion.div>
);

/* ================= HOME ================= */

const Home = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));

    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative overflow-hidden bg-white dark:bg-[#060606] text-slate-900 dark:text-white transition-colors duration-500">

      {/* ================= PREMIUM GLOBAL BACKGROUND ================= */}

      <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">

        <div className="absolute inset-0 bg-white dark:bg-[#060606]" />

        <div className="absolute top-[-200px] right-[-150px] w-[500px] h-[500px] bg-[#ea005a]/10 rounded-full blur-3xl" />

        <div className="absolute bottom-[-200px] left-[-150px] w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-3xl" />

        <div className="absolute inset-0 opacity-[0.03] bg-grid" />

      </div>

      {/* ================= HERO ================= */}

      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">

        <VantaGlobe darkMode={isDark} />

        <div
          className="
            absolute inset-0 z-[1]
            bg-white/10 dark:bg-black/55
            backdrop-blur-[0.5px]
          "
        />

        <div className="relative z-[2] max-w-7xl mx-auto px-6 text-center">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={STAGGER_CONTAINER}
          >

            <motion.div
              variants={FADE_UP}
              className="
                inline-flex
                items-center
                gap-2
                px-5
                py-2
                rounded-full
                bg-white/70
                dark:bg-white/[0.06]
                border
                border-slate-300
                dark:border-white/10
                backdrop-blur-xl
                mb-8
                text-sm
                font-semibold
              "
            >
              <CheckCircle size={16} className="text-[#ea005a]" />
              Trusted by businesses across India
            </motion.div>

            <motion.h1
              variants={FADE_UP}
              className="
                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-7xl
                font-black
                mb-8
                tracking-[-1px]

                leading-[1.15]
                md:leading-[1]
                max-w-6xl
                mx-auto
              "
            >
              Build Powerful Digital Solutions
              <br />

              <span className="gradient-text">
                For Modern Businesses
              </span>
            </motion.h1>

            <motion.p
              variants={FADE_UP}
              className="
                max-w-3xl
                mx-auto
                text-lg
                md:text-xl
                text-slate-600
                dark:text-gray-400
                mb-14
                leading-relaxed
              "
            >
              We help startups and businesses scale with
              high-performance websites, CRM systems,
              e-commerce platforms, mobile applications,
              and cloud-based automation solutions.
            </motion.p>

            <motion.div
              variants={FADE_UP}
              className="flex flex-wrap justify-center gap-5 mb-12"
            >

              <Link
                to="/portfolio"
                className="
                  bg-[#ea005a]
                  text-white
                  px-10
                  py-5
                  rounded-2xl
                  font-bold
                  flex
                  items-center
                  gap-2
                  hover:bg-[#c4004c]
                  transition-all
                  duration-300
                  hover:scale-105
                  shadow-[0_15px_50px_rgba(234,0,90,0.35)]
                  hover:shadow-[0_20px_60px_rgba(234,0,90,0.5)]
                "
              >
                View Portfolio
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/contact"
                className="
                  bg-white/70
                  dark:bg-white/[0.06]
                  backdrop-blur-xl
                  border
                  border-slate-300
                  dark:border-white/10
                  px-10
                  py-5
                  rounded-2xl
                  font-bold
                  hover:bg-white/90
                  dark:hover:bg-white/[0.1]
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                Book Consultation
              </Link>

            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ================= STATS ================= */}

      <section className="py-20 border-y border-slate-200 dark:border-white/5 bg-white/50 dark:bg-white/[0.02] backdrop-blur-xl">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

            {[
              { value: "50+", label: "Projects Delivered" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "24/7", label: "Technical Support" },
              { value: "5+", label: "Years Experience" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-5xl md:text-6xl font-black text-[#ea005a] tracking-[-3px] mb-2">
                  {item.value}
                </h3>

                <p className="text-slate-600 dark:text-gray-400 font-medium">
                  {item.label}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= TRUSTED COMPANIES ================= */}

      <section className="py-20 overflow-hidden">

        <div className="max-w-7xl mx-auto px-6">

          <p className="text-center text-sm uppercase tracking-[4px] text-slate-500 dark:text-gray-500 mb-12">
            Trusted by Growing Businesses Across India
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">

            {[
              "Pareek Group",
              "Mobimart",
              "Printerwala",
              "Arihant Collection"
            ].map((company, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="
                  h-24
                  rounded-2xl
                  border
                  border-slate-200
                  dark:border-white/5
                  bg-white/60
                  dark:bg-white/[0.03]
                  backdrop-blur-xl
                  flex
                  items-center
                  justify-center
                  text-lg
                  font-bold
                  text-slate-700
                  dark:text-gray-300
                  hover:border-[#ea005a]/30
                  transition-all
                "
              >
                {company}
              </motion.div>
            ))}

          </div>
        </div>
      </section>


      {/* ================= WHY CHOOSE US ================= */}

      <section className="py-32 relative z-10 border-t border-slate-100 dark:border-white/5">

        <div className="max-w-7xl mx-auto px-6">

          <SectionHeader
            title="Why Choose CloudieFY"
            subtitle="Enterprise-grade solutions with a personal touch."
          />

          <div className="relative grid grid-cols-1 md:grid-cols-3">

            <div className="hidden md:block absolute left-1/3 top-0 bottom-0 w-px bg-[#ea005a]/20" />

            <div className="hidden md:block absolute left-2/3 top-0 bottom-0 w-px bg-[#ea005a]/20" />

            {CONTENT.strategicChoices.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{
                  backgroundColor: 'rgba(234,0,90,0.03)'
                }}
                className="p-14 relative group transition-colors duration-500"
              >

                <div className="
                  mb-10
                  inline-flex
                  items-center
                  justify-center
                  w-16
                  h-16
                  bg-[#ea005a]/10
                  rounded-2xl
                  text-[#ea005a]
                  group-hover:scale-110
                  group-hover:bg-[#ea005a]
                  group-hover:text-white
                  transition-all
                  duration-500
                  shadow-lg
                ">
                  <item.icon size={32} />
                </div>

                <h3 className="text-3xl font-bold mb-6 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-lg text-slate-500 dark:text-gray-400 leading-relaxed">
                  {item.description}
                </p>

              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= TECH STACK ================= */}

      <section className="py-32 relative z-10 bg-slate-50/50 dark:bg-white/[0.01] border-y border-slate-100 dark:border-white/5">

        <div className="max-w-7xl mx-auto px-6">

          <SectionHeader
            title="Our Technology Stack"
            subtitle="Built with modern, scalable technologies."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            {CONTENT.techStack.map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className={`
                  p-6
                  rounded-2xl
                  border
                  border-white/10
                  bg-gradient-to-br
                  ${tech.color}
                  text-white
                  font-bold
                  text-center
                  shadow-lg
                  hover:shadow-2xl
                  transition-all
                  group
                  cursor-pointer
                `}
              >
                <p className="text-sm md:text-base">
                  {tech.name}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>
{/* ================= CASE STUDIES ================= */}
<CaseStudies />
<StatsSection />
<TechMarquee />
      {/* ================= FINAL CTA ================= */}

      <section className="py-32 relative z-10 overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#ea005a]/10 blur-3xl rounded-full" />

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="
              text-5xl
              md:text-7xl
              font-black
              mb-8
              tracking-[-4px]
              leading-[0.95]
            "
          >
            Ready to Scale
            <br />
            Your Business?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="
              text-xl
              text-slate-600
              dark:text-gray-400
              mb-12
              max-w-3xl
              mx-auto
            "
          >
            Let's build modern digital experiences that drive growth,
            automate operations, and help your business scale faster.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >

            <Link
              to="/contact"
              className="
                inline-flex
                items-center
                gap-2
                px-12
                py-5
                bg-[#ea005a]
                text-white
                rounded-2xl
                font-bold
                shadow-[0_15px_50px_rgba(234,0,90,0.35)]
                hover:bg-[#c4004c]
                transition-all
                duration-300
                hover:scale-105
              "
            >
              Get Started Now
              <ArrowRight size={20} />
            </Link>

          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Home;