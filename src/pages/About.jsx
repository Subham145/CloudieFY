import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Target, Users, Zap, Award, Code, Shield, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const teamMembers = [
    {
      name: 'Sujal rathore',
      role: 'Founder & Marketing Head',
      bio: 'With 1+ years of experience in enterprise cloud solutions, Sujal leads CloudieFY\'s strategic vision.'
    },
    {
      name: 'Hanuman Jogi',
      role: 'Technical Lead',
      bio: 'Experienced in designing scalable cloud architectures and optimizing cloud costs for enterprise clients.'
    },
    {
      name: 'Harsh Sen',
      role: 'Senior Cloud Engineer',
      bio: 'Specializing in DevOps and infrastructure automation with proven expertise across AWS and Kubernetes.'
    }
  ];

  const values = [
    { icon: Target, title: 'Mission-Driven', description: 'Delivering enterprise solutions that create measurable business impact.' },
    { icon: Users, title: 'Customer First', description: 'Your success is our success - we are committed to your long-term growth.' },
    { icon: Zap, title: 'Innovation', description: 'Staying ahead with cutting-edge technologies and best practices.' },
    { icon: Award, title: 'Excellence', description: 'Highest standards of quality and reliability in everything we deliver.' }
  ];

  const lineStyle = "bg-[#ea005a]/20"; // Thin pink line for the grid

  return (
    <div className="bg-white dark:bg-[#0a0a0a] text-slate-900 dark:text-white pt-20 transition-colors duration-300">
      
      {/* Hero Section with Animated Blobs */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden py-20">
        <motion.div
          animate={{ y: [0, 40, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-20 right-0 w-96 h-96 bg-[#ea005a] rounded-full blur-[120px] pointer-events-none"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="text-6xl md:text-8xl font-bold mb-6 tracking-tight"
          >
            About<br /><span className="text-[#ea005a]">CloudieFY</span>
          </motion.h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We simplify enterprise cloud transformation through strategic guidance and expert execution.
          </p>
        </div>
      </section>

      {/* Values Section - INTERSECTING GRID */}
      <section className="py-24 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-4xl font-bold mb-16 text-center">Our Values</h2>
          <div className="relative">
            {/* Grid Lines */}
            <div className={`absolute top-1/2 left-0 right-0 h-px ${lineStyle} hidden md:block`} />
            <div className={`absolute left-1/2 top-0 bottom-0 w-px ${lineStyle} hidden md:block`} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {values.map((value, index) => (
                <div key={index} className={`p-12 group hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors
                  ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div className="w-14 h-14 bg-[#ea005a]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <value.icon className="text-[#ea005a]" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                  <p className="text-lg text-slate-500 dark:text-gray-400 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us - 3 COLUMN GRID */}
      <section className="py-24 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-4xl font-bold mb-16 text-center">Why Work With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Code, title: 'Technical Expertise', desc: 'Hands-on architects with a proven enterprise track record across multi-cloud environments.' },
              { icon: Shield, title: 'Security First', desc: 'Implementing HIPAA, SOC 2, and ISO 27001 certified practices in every deployment.' },
              { icon: Award, title: 'Proven Results', desc: 'Over 150 successful implementations with measurable ROI and cost optimization.' }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-[#ea005a]/50 transition-colors bg-white dark:bg-[#0a0a0a]">
                <item.icon className="text-[#ea005a] mb-6" size={32} />
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-slate-100 dark:border-slate-900 bg-gradient-to-b from-transparent to-slate-50 dark:to-white/[0.02]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-8 italic">Ready to Partner?</h2>
          <p className="text-xl text-slate-600 dark:text-gray-400 mb-12">Let's discuss how we can help transform your enterprise cloud strategy.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/contact" className="bg-[#ea005a] text-white px-10 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-[#c4004c] transition-all shadow-xl shadow-[#ea005a]/20">
              Get In Touch <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;