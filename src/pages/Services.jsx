import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Globe, 
  Code, 
  ShoppingCart, 
  Smartphone, 
  TrendingUp, 
  Database, 
  Megaphone, 
  Cloud, 
  CreditCard, 
  Package, 
  CheckCircle,
  DollarSign
} from 'lucide-react';
import { Link } from 'react-router-dom';
import servicesData from '../data/services.json';

const Services = () => {
  const iconMap = {
    Globe: Globe,
    Code: Code,
    ShoppingCart: ShoppingCart,
    Smartphone: Smartphone,
    TrendingUp: TrendingUp,
    Database: Database,
    Megaphone: Megaphone,
    Cloud: Cloud,
    CreditCard: CreditCard,
    Package: Package,
    DollarSign: DollarSign
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="bg-white dark:bg-[#0a0a0a] text-slate-900 dark:text-white pt-20 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden py-20">
       {/* Premium Background */}
<div className="absolute inset-0 -z-10 overflow-hidden">

  {/* Soft Base Gradient */}
  <div className="
    absolute
    inset-0
    bg-gradient-to-br
    from-white
    via-[#fff7fb]
    to-[#fdf2f8]
    dark:from-[#0a0a0a]
    dark:via-[#111111]
    dark:to-[#140811]
  " />

  {/* Pink Glow */}
  <motion.div
    animate={{
      y: [0, 30, 0],
      x: [0, 20, 0],
    }}
    transition={{
      duration: 12,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      absolute
      top-[-150px]
      right-[-120px]
      w-[500px]
      h-[500px]
      bg-[#ea005a]/20
      rounded-full
      blur-3xl
    "
  />

  {/* Purple Glow */}
  <motion.div
    animate={{
      y: [20, 0, 20],
      x: [-20, 0, -20],
    }}
    transition={{
      duration: 14,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="
      absolute
      bottom-[-180px]
      left-[-120px]
      w-[450px]
      h-[450px]
      bg-violet-500/15
      rounded-full
      blur-3xl
    "
  />

  {/* Grid Overlay */}
  <div
    className="
      absolute
      inset-0
      opacity-[0.03]
      dark:opacity-[0.05]
      bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)]
      bg-[size:60px_60px]
    "
  />
</div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl md:text-7xl font-bold mb-6 leading-tight"
            >
              Professional Digital<br />
              <span className="text-[#ea005a]">Solutions for Your Business</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-2xl text-slate-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Web development, e-commerce, mobile apps, CRM systems, and business automation all in one place.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }}>
              <Link to="/contact" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2 group">
                <span>Get Consultation</span>
                <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400 }}>
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services List - Horizontal Lines Only */}
      <section className="py-24 bg-white dark:bg-dark-bg relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-slate-600 dark:text-gray-400">Specialized expertise across cloud, infrastructure, and digital transformation</p>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="relative space-y-0">
            {/* Top border */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ea005a]/30 to-transparent" />
            
            {servicesData.services.map((service, index) => {
              const IconComponent = iconMap[service.icon];
              return (
                <motion.div key={service.id} variants={itemVariants} className="group relative">
                  <motion.div
                    whileHover={{ paddingLeft: 20, paddingRight: 20 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="py-8 px-0 hover:bg-slate-50/50 dark:hover:bg-dark-surface/50 transition-colors rounded-lg cursor-pointer"
                  >
                    <div className="flex items-start gap-6">
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: 10 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center text-white flex-shrink-0 mt-1`}
                      >
                        {IconComponent && <IconComponent className="h-8 w-8" />}
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-2xl font-bold mb-3 group-hover:text-[#ea005a] transition-colors">{service.title}</h3>
                        <p className="text-lg text-slate-600 dark:text-gray-400 leading-relaxed mb-6">{service.description}</p>

                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} className="space-y-3">
                          {service.features.map((feature, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              className="flex items-center gap-3"
                            >
                              <CheckCircle className="h-5 w-5 text-[#ea005a] flex-shrink-0" />
                              <span className="text-slate-700 dark:text-gray-300">{feature}</span>
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* Horizontal divider */}
                  {index < servicesData.services.length - 1 && (
                    <div className="h-px bg-gradient-to-r from-transparent via-[#ea005a]/30 to-transparent" />
                  )}
                </motion.div>
              );
            })}

            {/* Bottom border */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ea005a]/30 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Section - Grid with Cross Lines */}
      <section className="py-24 bg-slate-50 dark:bg-dark-surface relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4">Why Partner With Us</h2>
            <p className="text-xl text-slate-600 dark:text-gray-400">Proven expertise and commitment to your success</p>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="relative">
            {/* Horizontal line at top */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ea005a]/30 to-transparent" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
              {[
                { icon: Code, title: 'Expert Teams', description: 'Senior architects and engineers with 10+ years enterprise experience' },
                { icon: Cloud, title: 'Technology Agnostic', description: 'Multi-cloud strategy supporting AWS, Azure, GCP, and on-premises' },
                { icon: CheckCircle, title: 'Guaranteed Results', description: 'SLA-backed delivery with measurable KPIs and outcomes' },
                { icon: DollarSign, title: 'Cost Efficient', description: 'Optimize spending while maximizing performance and scalability' }
              ].map((item, index) => (
                <motion.div key={index} variants={itemVariants} className="group relative">
                  {/* Vertical lines */}
                  {index < 3 && <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#ea005a]/30 to-transparent" />}
                  {index === 1 && <div className="hidden md:block lg:hidden absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#ea005a]/30 to-transparent" />}
                  
                  <motion.div className="p-6 hover:bg-white/50 dark:hover:bg-dark-bg/50 rounded-lg transition-colors cursor-pointer">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: "spring", stiffness: 400 }}
                      className="w-12 h-12 bg-gradient-to-br from-[#ea005a]/20 to-red-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-[#ea005a]/30 group-hover:to-red-600/30 transition-colors"
                    >
                      <item.icon className="h-6 w-6 text-[#ea005a]" />
                    </motion.div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-[#ea005a] transition-colors">{item.title}</h3>
                    <p className="text-slate-600 dark:text-gray-400 text-sm">{item.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Bottom horizontal line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ea005a]/30 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Process Section - Grid with Cross Lines */}
      <section className="py-24 bg-white dark:bg-dark-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-slate-600 dark:text-gray-400">Structured approach for maximum impact</p>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="relative">
            {/* Horizontal line at top */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ea005a]/30 to-transparent" />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
              {[
                { num: '01', title: 'Discovery & Assessment', desc: 'Understand your requirements and current state' },
                { num: '02', title: 'Strategy & Planning', desc: 'Develop tailored roadmap and implementation plan' },
                { num: '03', title: 'Execution', desc: 'Deploy solutions with agile methodology' },
                { num: '04', title: 'Optimization & Support', desc: 'Continuous improvement and ongoing support' }
              ].map((step, index) => (
                <motion.div key={index} variants={itemVariants} className="group relative">
                  {/* Vertical lines */}
                  {index < 3 && <div className="hidden md:block absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#ea005a]/30 to-transparent" />}
                  
                  <motion.div className="p-6 hover:bg-slate-50/50 dark:hover:bg-dark-surface/50 rounded-lg transition-colors">
                    <div className="text-4xl font-bold text-[#ea005a] mb-4 opacity-20">{step.num}</div>
                    <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                    <p className="text-slate-600 dark:text-gray-400 text-sm">{step.desc}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Bottom horizontal line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ea005a]/30 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-50 dark:bg-dark-surface relative overflow-hidden">
        <motion.div
          animate={{ y: [30, 0, 30], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20"
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Ready to Transform Your Enterprise?</h2>
            <p className="text-xl text-slate-600 dark:text-gray-400 mb-12">Let's discuss how our comprehensive services can accelerate your digital journey and drive measurable business outcomes.</p>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} viewport={{ once: true }} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/contact" className="btn-primary text-lg px-10 py-4 inline-flex items-center space-x-2 group">
                <span>Start Your Journey</span>
                <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400 }}>
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
