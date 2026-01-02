import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Shield, Zap, Users, TrendingUp, Cloud, 
  Code, Database, Lock, Rocket, BarChart3 
} from 'lucide-react';

// --- Configuration & Data ---
const CONTENT = {
  strategicChoices: [
    { icon: Cloud, title: 'Cloud Foundation', description: 'Enterprise-grade infrastructure with zero-trust architecture and compliance-aligned frameworks.' },
    { icon: Code, title: 'Custom Development', description: 'Tailored solutions built to specifications with predictable delivery and governance-driven processes.' },
    { icon: Lock, title: 'Security & Compliance', description: 'Industry-leading standards with HIPAA, SOC 2, and ISO 27001 certifications included.' }
  ],
  capabilities: [
    { icon: Database, label: 'Data Management' },
    { icon: Shield, label: 'Security & Compliance' },
    { icon: Zap, label: 'Performance Optimization' },
    { icon: Users, label: 'Team Scaling' },
    { icon: Rocket, label: 'Rapid Deployment' },
    { icon: BarChart3, label: 'Analytics & Insights' }
  ]
};

// --- Animation Variants ---
const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const SectionHeader = ({ title, subtitle }) => (
  <motion.div 
    variants={FADE_UP} 
    initial="hidden" 
    whileInView="visible" 
    viewport={{ once: true }} 
    className="text-center mb-16 relative z-10"
  >
    <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-tighter">{title}</h2>
    <p className="text-xl text-slate-500 dark:text-gray-400 font-medium">{subtitle}</p>
  </motion.div>
);
const Home = () => {
  return (
    <div className="bg-white dark:bg-[#060606] text-slate-900 dark:text-white selection:bg-[#ea005a]/30 transition-colors duration-500">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div initial="hidden" animate="visible" variants={STAGGER_CONTAINER}>
            
            <motion.h1
              variants={FADE_UP}
              className="
                text-3xl
                sm:text-4xl
                md:text-6xl
                lg:text-7xl
                font-bold
                mb-8
                tracking-tight
                leading-tight
              "
            >
              Driving Enterprise Growth Through,<br />
              <span className="text-[#ea005a]">
                Cloud, DevOps & Automation.
              </span>
            </motion.h1>
            
            <motion.p
              variants={FADE_UP}
              className="
                max-w-2xl
                mx-auto
                text-base
                sm:text-lg
                md:text-xl
                text-slate-500
                dark:text-gray-400
                mb-12
                font-medium
                leading-relaxed
              "
            >
              High-performance infrastructure for leaders who prioritize{" "}
              <span className="text-slate-900 dark:text-white">
                security and scale.
              </span>
            </motion.p>

            <motion.div
              variants={FADE_UP}
              className="flex flex-wrap justify-center gap-6"
            >
              <Link
                to="/contact"
                className="bg-[#ea005a] text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-2 hover:bg-[#c4004c] transition-all hover:scale-105 shadow-2xl shadow-[#ea005a]/20"
              >
                Explore Solutions <ArrowRight size={20} />
              </Link>

              <button className="bg-white/10 backdrop-blur-md border border-slate-200 dark:border-white/10 px-10 py-5 rounded-2xl font-bold hover:bg-white/20 transition-all">
                Book Consultation
              </button>
            </motion.div>

          </motion.div>
        </div>
      </section> 
      
            {/* 2. Strategic Choices */}
      <section className="py-32 relative z-10 border-t border-slate-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader 
            title="Strategic Pathways" 
            subtitle="Align your cloud transformation with business outcomes." 
          />
          
          <div className="relative grid grid-cols-1 md:grid-cols-3">
            <div className="hidden md:block absolute left-1/3 top-0 bottom-0 w-px bg-[#ea005a]/20" />
            <div className="hidden md:block absolute left-2/3 top-0 bottom-0 w-px bg-[#ea005a]/20" />

            {CONTENT.strategicChoices.map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ backgroundColor: 'rgba(234, 0, 90, 0.03)' }}
                className="p-14 relative group transition-colors duration-500"
              >
                <div className="mb-10 inline-flex items-center justify-center w-16 h-16 bg-[#ea005a]/10 rounded-2xl text-[#ea005a] group-hover:scale-110 group-hover:bg-[#ea005a] group-hover:text-white transition-all duration-500 shadow-lg shadow-[#ea005a]/10">
                  <item.icon size={32} />
                </div>
                <h3 className="text-3xl font-bold mb-6 tracking-tight">{item.title}</h3>
                <p className="text-lg text-slate-500 dark:text-gray-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Capability Grid */}
      <section className="py-32 relative z-10 bg-slate-50/50 dark:bg-white/[0.01] border-y border-slate-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader title="The Capability Stack" subtitle="Enterprise tools for the modern era." />
          
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-[#ea005a]/20 -translate-y-1/2 hidden lg:block" />
            <div className="absolute top-0 bottom-0 left-1/3 w-px bg-[#ea005a]/20 hidden lg:block" />
            <div className="absolute top-0 bottom-0 left-2/3 w-px bg-[#ea005a]/20 hidden lg:block" />

            <div className="grid grid-cols-2 lg:grid-cols-3 relative">
              {CONTENT.capabilities.map((cap, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -5 }}
                  className="p-16 flex flex-col items-center text-center group transition-all"
                >
                  <div className="mb-6 p-5 rounded-full bg-white dark:bg-white/5 shadow-xl group-hover:shadow-[#ea005a]/20 group-hover:text-[#ea005a] transition-all">
                    <cap.icon size={36} />
                  </div>
                  <span className="font-bold text-xl tracking-tight uppercase opacity-60 group-hover:opacity-100 transition-opacity">
                    {cap.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Final CTA */}
      <section className="py-32 relative z-10">
  <div className="max-w-5xl mx-auto px-6 text-center">

    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="
        text-4xl
        md:text-6xl
        font-bold
        tracking-tight
        mb-8
        text-slate-900
        dark:text-white
      "
    >
      Ready to move faster?
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      className="
        max-w-xl
        mx-auto
        text-lg
        md:text-xl
        text-slate-600
        dark:text-gray-400
        mb-12
      "
    >
      Join 150+ enterprises building the future on{" "}
      <span className="text-[#ea005a] font-semibold">
        CloudieFY
      </span>.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      viewport={{ once: true }}
    >
      <Link
        to="/contact"
        className="
          inline-flex
          items-center
          justify-center
          px-12
          py-5
          rounded-2xl
          font-bold
          text-lg
          bg-[#ea005a]
          text-white
          hover:scale-105
          transition-all
          shadow-xl
          shadow-[#ea005a]/30
        "
      >
        Get Started Now
      </Link>
    </motion.div>

  </div>
</section>

    </div>
  );
};

export default Home;