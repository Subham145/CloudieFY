import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  MessageCircle,
  CheckCircle,
  Linkedin,
  MessageSquare
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading || isSubmitted) return;
    setIsLoading(true);
    
    // Logic for submission...
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
    }, 1500);
  };

  const contactInfo = [
    { icon: Mail, title: 'Email Us', primary: 'cloudiefyy@gmail.com', description: 'Get in touch for consultations and support' },
    { icon: Phone, title: 'Call Us', primary: '7223039329', secondary: '9009499992', description: '24/7 customer support available' },
    { icon: MapPin, title: 'Visit Us', primary: '108, Orange Business Park, Bhawarkua, Indore, Madhya Pradesh - 452001', description: 'Located in the heart of Indore' },
    { icon: Clock, title: 'Business Hours', primary: 'Mon - Sat: 9:00 AM - 6:00 PM IST', secondary: 'Emergency: 24/7', description: 'Always available for your needs' }
  ];

  // Refined Input Style for perfect Light/Dark visibility
  const inputStyle = "w-full px-4 py-3 bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-slate-800 rounded-lg focus:ring-2 focus:ring-[#ea005a] focus:border-transparent text-slate-900 dark:text-white placeholder-slate-400 transition-all duration-300 outline-none";

  return (
    <div className="pt-16 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      
      {/* Hero Section */}
      <section className="py-20 bg-slate-50 dark:bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6"
          >
            Let's Start Your <span className="text-[#ea005a]">Transformation</span>
          </motion.h1>
          <p className="text-xl text-slate-600 dark:text-gray-400 max-w-4xl mx-auto">
            Ready to transform your enterprise technology landscape? Our experts are here to help.
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative">
            
            {/* Form Section */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="p-8 rounded-3xl bg-white dark:bg-[#111111] border border-slate-100 dark:border-slate-800 shadow-xl">
                <div className="flex items-center mb-8">
                  <div className="bg-[#ea005a] p-3 rounded-xl mr-4"><MessageCircle className="text-white" /></div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Get in Touch</h2>
                </div>

                {isSubmitted ? (
                  <div className="text-center py-20">
                    <CheckCircle size={60} className="text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold dark:text-white">Thank You!</h3>
                    <p className="dark:text-gray-400">Your message has been received.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">Full Name *</label>
                        <input name="name" value={formData.name} onChange={handleInputChange} required className={inputStyle} placeholder="Your name" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">Business Email *</label>
                        <input name="email" type="email" value={formData.email} onChange={handleInputChange} required className={inputStyle} placeholder="your@company.com" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">Phone Number</label>
                        <input name="phone" type="tel" value={formData.phone} onChange={handleInputChange} className={inputStyle} placeholder="+1 (555) 000-0000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">Subject</label>
                        <input name="subject" value={formData.subject} onChange={handleInputChange} className={inputStyle} placeholder="How can we help?" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">Message *</label>
                      <textarea name="message" rows={5} value={formData.message} onChange={handleInputChange} required className={inputStyle} placeholder="Tell us about your project requirements..." />
                    </div>

                    <button type="submit" className="w-full bg-[#ea005a] hover:bg-[#c4004c] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all">
                      {isLoading ? "Sending..." : "Send Message"} <Send size={20} />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info Section */}
            <div className="space-y-12 relative">
              {/* Vertical Thin Pink Line Separator */}
              <div className="absolute left-[-32px] top-0 bottom-0 w-px bg-[#ea005a]/20 hidden lg:block" />

              {contactInfo.map((info, index) => (
                <motion.div key={index} className="flex items-start space-x-6">
                  <div className="bg-[#ea005a]/10 p-4 rounded-2xl text-[#ea005a] shadow-sm"><info.icon size={28} /></div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{info.title}</h3>
                    <p className="text-[#ea005a] font-semibold text-lg">{info.primary}</p>
                    {info.secondary && <p className="text-slate-500 dark:text-gray-400">{info.secondary}</p>}
                    <p className="text-sm text-slate-400 mt-1">{info.description}</p>
                  </div>
                </motion.div>
              ))}

              {/* Checkmark List Section */}
              <div className="p-8 rounded-3xl bg-slate-50 dark:bg-[#111111] border border-slate-100 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Enterprise Commitment</h3>
                <div className="space-y-4">
                  {['Enterprise-grade security', '24/7 expert support', 'Fortune 500 partner', 'Strategic partnership approach'].map((text, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-600 dark:text-gray-300">
                      <CheckCircle className="text-[#ea005a]" size={18} />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Links Footer Section */}
      <section className="py-20 border-t border-slate-100 dark:border-slate-800 text-center">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-10">Connect With <span className="text-[#ea005a]">Us</span></h2>
        <div className="flex justify-center space-x-6">
          <a href="https://wa.me/917223039329" target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-50 dark:bg-[#111111] rounded-full text-slate-400 hover:text-[#25D366] hover:bg-[#25D366]/10 transition-all" title="WhatsApp">
            <MessageSquare size={24} />
          </a>
          <a href="https://linkedin.com/company/cloudiefy" target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-50 dark:bg-[#111111] rounded-full text-slate-400 hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 transition-all" title="LinkedIn">
            <Linkedin size={24} />
          </a>
          <a href="mailto:cloudiefyy@gmail.com" className="p-4 bg-slate-50 dark:bg-[#111111] rounded-full text-slate-400 hover:text-[#ea005a] hover:bg-[#ea005a]/10 transition-all" title="Email">
            <Mail size={24} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;