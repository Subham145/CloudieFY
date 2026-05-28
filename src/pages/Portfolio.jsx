import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import projectsData from '../data/projects.json';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Categories
  const categories = [
    'All',
    ...new Set(
      projectsData.projects.map((p) => p.category.split(' ')[0])
    ),
  ];

  // Filtered Projects
  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData.projects
      : projectsData.projects.filter((p) =>
          p.category.includes(selectedCategory)
        );

  // Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className="bg-white dark:bg-[#060606] text-slate-900 dark:text-white pt-20 transition-colors duration-300">

      {/* ================= HERO ================= */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden py-20">
        <motion.div
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute -top-40 right-0 w-80 h-80 bg-gradient-to-br from-[#ea005a] to-orange-500 rounded-full mix-blend-multiply blur-3xl opacity-20"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Our Latest{' '}
              <span className="text-[#ea005a]">Projects</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
              Explore the websites, apps, and software solutions we've built for our clients across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= FILTERS ================= */}
      <section className="py-12 bg-slate-50 dark:bg-white/[0.01] border-y border-slate-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 flex-wrap"
          >
            <Filter size={20} className="text-[#ea005a]" />

            <div className="flex gap-3 flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-[#ea005a] text-white shadow-lg'
                      : 'bg-white dark:bg-white/10 border border-slate-200 dark:border-white/20 hover:border-[#ea005a] dark:hover:border-[#ea005a]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= PROJECT GRID ================= */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111111] shadow-lg hover:shadow-2xl hover:border-[#ea005a] transition-all duration-500"
              >

                {/* IMAGE */}
                <div className="relative w-full h-56 overflow-hidden bg-slate-200 dark:bg-slate-800">

                  <img
                    src={project.image}
                    alt={project.name}
                    onError={(e) => {
                      e.target.src = '/projects/default-project.png';
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* CONTENT */}
                <div className="p-6">

                  {/* CATEGORY */}
                  <p className="text-xs font-semibold text-[#ea005a] uppercase tracking-widest mb-3">
                    {project.category}
                  </p>

                  {/* TITLE */}
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-[#ea005a] transition-colors">
                    {project.name}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-sm text-slate-600 dark:text-gray-400 mb-5 leading-relaxed">
                    {project.description}
                  </p>

                  {/* CLIENT */}
                  <div className="mb-5">
                    <p className="text-xs text-slate-500 dark:text-gray-500 mb-1 uppercase tracking-wider">
                      Client
                    </p>

                    <p className="text-sm font-semibold text-slate-800 dark:text-gray-200">
                      {project.client}
                    </p>
                  </div>

                  {/* TECH STACK */}
                  <div className="mb-6">
                    <p className="text-xs text-slate-500 dark:text-gray-500 mb-2 uppercase tracking-wider">
                      Tech Stack
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* BUTTON */}
                  <motion.a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-2 text-[#ea005a] font-bold hover:gap-4 transition-all"
                  >
                    Visit Website
                    <ExternalLink size={16} />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-20 bg-slate-50 dark:bg-white/[0.01] border-t border-slate-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

            {[
              {
                number: '14+',
                label: 'Projects Completed',
              },
              {
                number: '100%',
                label: 'Client Satisfaction',
              },
              {
                number: '10+',
                label: 'Technologies',
              },
              {
                number: '2+',
                label: 'Years Experience',
              },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-bold text-[#ea005a] mb-3">
                  {stat.number}
                </p>

                <p className="text-slate-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>

            <p className="text-lg text-slate-600 dark:text-gray-400 mb-8">
              Let's build something amazing together for your business.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#ea005a] text-white font-bold rounded-2xl hover:bg-[#c4004c] transition-all hover:scale-105 shadow-xl"
            >
              Get Started
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;