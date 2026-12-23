import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Target, Users, Zap, Award, Code, Shield, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

const About = () => {

  const values = [
    { icon: Target, title: 'Mission-Driven', description: 'Delivering enterprise solutions that create measurable business impact.' },
    { icon: Users, title: 'Customer First', description: 'Your success is our success - we are committed to your long-term growth.' },
    { icon: Zap, title: 'Innovation', description: 'Staying ahead with cutting-edge technologies and best practices.' },
    { icon: Award, title: 'Excellence', description: 'Highest standards of quality and reliability in everything we deliver.' }
  ];

  const lineStyle = "bg-[#ea005a]/20"; // Thin pink line for the grid

  return (
    <div className="bg-white dark:bg-[#0a0a0a] text-slate-900 dark:text-white pt-20 transition-colors duration-300">
      <Seo title="About Cloudiefy | Cloudiefy Innovations Pvt. Ltd." description="Learn about Cloudiefy Innovations Pvt. Ltd., an Indore-based technology company building business software, CRM, Jewellarify ERP integrations and WhatsApp Business automation solutions." path="/about-us" />
      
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
            Cloudiefy Innovations Pvt. Ltd. is an Indore-based technology company that builds business software, CRM and ERP platforms, e-commerce systems and automation solutions. Our work includes customer-authorised WhatsApp Business Platform / Cloud API integrations that help businesses connect messaging workflows with their operational systems.
          </p>
        </div>
      </section>

      {/* WhatsApp and Business Software */}
      <section className="py-24 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-[#ea005a] mb-3">Business technology and automation</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-5">Connected business workflows</h2>
            <p className="text-lg text-slate-600 dark:text-gray-400 leading-relaxed">
              We help businesses connect customer conversations, operational software and day-to-day workflows through custom integrations and automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <article className="p-7 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0a0a0a]">
              <MessageSquare className="text-[#ea005a] mb-5" size={30} />
              <h3 className="text-xl font-bold mb-3">WhatsApp Business Platform</h3>
              <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                Where included in the agreed project scope, we implement direct WhatsApp Business Platform / Cloud API connectivity, webhook processing, template messaging workflows and delivery-status handling using customer-authorised Meta assets.
              </p>
            </article>
            <article className="p-7 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0a0a0a]">
              <Users className="text-[#ea005a] mb-5" size={30} />
              <h3 className="text-xl font-bold mb-3">Business onboarding and authorisation</h3>
              <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                For projects that have it enabled, Meta Embedded Signup can help a business administrator connect its WhatsApp Business Account and grant the permissions needed by the integration. Availability depends on the relevant Meta app, permissions and onboarding configuration.
              </p>
            </article>
            <article className="p-7 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0a0a0a]">
              <Zap className="text-[#ea005a] mb-5" size={30} />
              <h3 className="text-xl font-bold mb-3">Messaging automation</h3>
              <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                Customer-authorised workflows can connect enquiries, reminders, notifications and service updates with business processes. Customers remain responsible for opt-in, recipient lists, message content and compliance with Meta messaging policies.
              </p>
            </article>
            <article className="p-7 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0a0a0a]">
              <Code className="text-[#ea005a] mb-5" size={30} />
              <h3 className="text-xl font-bold mb-3">CRM and ERP integration</h3>
              <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                We build and integrate CRM and ERP workflows so business teams can work with customer records, enquiries and operational information in a connected system.
              </p>
            </article>
            <article className="p-7 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0a0a0a]">
              <Award className="text-[#ea005a] mb-5" size={30} />
              <h3 className="text-xl font-bold mb-3">Jewellarify ERP</h3>
              <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                Jewellarify ERP is Cloudiefy's jewellery-business ERP product. Where separately agreed, integrations can connect customer communication and reminders with relevant jewellery retail workflows.
              </p>
            </article>
            <article className="p-7 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0a0a0a]">
              <Shield className="text-[#ea005a] mb-5" size={30} />
              <h3 className="text-xl font-bold mb-3">Customer-controlled access</h3>
              <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                Business administrators choose the assets and permissions they authorise. Integration scope, account eligibility and available features depend on the customer's setup and Meta's platform requirements.
              </p>
            </article>
          </div>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-8 text-center leading-relaxed">
            WhatsApp Business Platform and Meta are operated by Meta Platforms, Inc. Their terms, approval processes, pricing, availability and messaging policies apply independently of Cloudiefy.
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
              { icon: Code, title: 'Technical Expertise', desc: 'We build websites, business software, CRM, ERP and integrations around each project’s real operational needs.' },
              { icon: Shield, title: 'Security First', desc: 'We consider access, data handling, maintainability and operational needs as part of each agreed project scope.' },
              { icon: Award, title: 'Proven Results', desc: 'Our solutions are designed to support the day-to-day processes of growing businesses.' }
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