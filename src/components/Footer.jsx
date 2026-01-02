import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

// Import your logo asset
import logoImg from '../assets/logo.png'; 

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Solutions',
      links: [
        { label: 'DevOps & Platform Engineering', path: '/solutions' },
        { label: 'Cloud Engineering & AWS Migration', path: '/solutions' },
        { label: 'Business Automation', path: '/solutions' },
        { label: 'Cloud Cost Optimization', path: '/solutions' }
      ]
    },
    {
      title: 'Products',
      links: [
        { label: 'CloudDeploy Pro', path: '/products' },
        { label: 'SecureVault AWS', path: '/products' },
        { label: 'CostOptimizer Suite', path: '/products' },
        { label: 'AutoScale Engine', path: '/products' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Cloudiefy', path: '/about' },
        { label: 'Our Team', path: '/about' },
        { label: 'Careers', path: '/contact' },
        { label: 'Contact Us', path: '/contact' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com/cloudiefy', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com/company/cloudiefy', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/cloudiefy', label: 'GitHub' }
  ];

  return (
    <footer className="bg-slate-100 dark:bg-dark-surface border-t border-gray-300 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-1">
            
            {/* UPDATED LOGO SECTION */}
            <Link to="/" className="flex items-center space-x-2 mb-4 group">
              <img 
                src={logoImg} 
                alt="Cloudiefy Logo" 
                className="h-8 w-auto object-contain transition-all duration-300 dark:invert dark:brightness-200"
              />
              <span className="text-xl font-bold text-slate-900 dark:text-text-light">
                Cloudie<span className="text-[#ea005a]">FY</span>
              </span>
            </Link>
            
            <p className="text-slate-600 dark:text-gray-400 mb-6 text-sm leading-relaxed">
              Powering digital products and enterprise cloud platforms with enterprise-grade security, 
              compliance, and scalable technology solutions.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm text-slate-600 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>contact@cloudiefy.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index} className="col-span-1">
              <h3 className="text-slate-900 dark:text-text-light font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.path}
                      className="text-slate-600 dark:text-gray-400 hover:text-[#ea005a] transition-colors duration-300 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-slate-700 dark:border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-slate-600 dark:text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Cloudiefy. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 dark:text-gray-400 hover:text-[#ea005a] transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>
          
          {/* Additional Links */}
          <div className="mt-4 flex flex-wrap justify-center md:justify-start space-x-6 text-sm text-slate-600 dark:text-gray-400">
            <Link to="/privacy" className="hover:text-[#ea005a] transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#ea005a] transition-colors duration-300">
              Terms of Service
            </Link>
            <Link to="/security" className="hover:text-[#ea005a] transition-colors duration-300">
              Security
            </Link>
            <Link to="/compliance" className="hover:text-[#ea005a] transition-colors duration-300">
              Compliance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;