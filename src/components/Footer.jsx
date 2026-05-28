import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Instagram,
} from "lucide-react";

/* ================= DATA ================= */

const services = [
  "Web Development",
  "CRM Systems",
  "E-Commerce",
  "Mobile Apps",
  "Business Automation",
  "Cloud Solutions",
];

const technologies = [
  "React",
  "Node.js",
  "MongoDB",
  "AWS",
  "Firebase",
  "Tailwind CSS",
];

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/cloudiefy",
  },

  {
    icon: Github,
    href: "https://github.com/cloudiefy",
  },

  {
    icon: Instagram,
    href: "https://instagram.com/cloudiefy",
  },
];

/* ================= COMPONENT ================= */

const Footer = () => {
  return (
    <footer
      className="
        relative
        isolate
        overflow-hidden
        border-t
        border-slate-100
        dark:border-white/10
      "
    >

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 bg-white dark:bg-[#050505]" />

      {/* Gradient Background */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-white
          via-slate-50
          to-pink-50/30
          dark:from-[#050505]
          dark:via-[#080808]
          dark:to-[#12060b]
        "
      />

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#ea005a]/5 blur-3xl rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-violet-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* ================= TOP SECTION ================= */}

        <div className="py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 border-b border-slate-100 dark:border-white/10">

          {/* ================= LEFT ================= */}

          <div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="
                inline-flex
                items-center
                gap-2
                px-5
                py-2
                rounded-full
                bg-white/90
                dark:bg-white/[0.05]
                border
                border-slate-100
                dark:border-white/10
                backdrop-blur-xl
                mb-8
                shadow-lg
              "
            >
              <div className="w-2 h-2 rounded-full bg-[#ea005a]" />

              <span className="text-sm font-semibold tracking-[3px] uppercase text-[#ea005a]">
                CloudieFY
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="
                text-5xl
                md:text-7xl
                font-black
                tracking-[-4px]
                leading-[0.95]
                mb-8
                text-slate-900
                dark:text-white
              "
            >
              Building Scalable
              <br />

              <span className="gradient-text">
                Digital Experiences.
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="
                text-lg
                md:text-xl
                leading-relaxed
                text-slate-700
                dark:text-gray-400
                max-w-2xl
                mb-10
              "
            >
              CloudieFY helps startups and businesses build
              modern websites, scalable software systems,
              e-commerce platforms, and automation solutions
              that drive real growth.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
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
                  px-8
                  py-4
                  rounded-2xl
                  bg-[#ea005a]
                  text-white
                  font-bold
                  hover:bg-[#c4004c]
                  transition-all
                  duration-300
                  hover:scale-105
                  shadow-[0_15px_50px_rgba(234,0,90,0.25)]
                "
              >
                Start Your Project

                <ArrowUpRight size={20} />

              </Link>

            </motion.div>

          </div>

          {/* ================= RIGHT ================= */}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">

            {/* Services */}
            <div>

              <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
                Services
              </h3>

              <div className="space-y-4">

                {services.map((service, index) => (

                  <motion.div
                    key={index}
                    whileHover={{
                      x: 5,
                    }}
                    className="
                      text-slate-600
                      dark:text-gray-400
                      hover:text-[#ea005a]
                      transition-all
                      duration-300
                      cursor-pointer
                    "
                  >
                    {service}
                  </motion.div>

                ))}

              </div>

            </div>

            {/* Technologies */}
            <div>

              <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
                Technologies
              </h3>

              <div className="space-y-4">

                {technologies.map((tech, index) => (

                  <motion.div
                    key={index}
                    whileHover={{
                      x: 5,
                    }}
                    className="
                      text-slate-600
                      dark:text-gray-400
                      hover:text-[#ea005a]
                      transition-all
                      duration-300
                      cursor-pointer
                    "
                  >
                    {tech}
                  </motion.div>

                ))}

              </div>

            </div>

            {/* Quick Links */}
            <div>

              <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
                Quick Links
              </h3>

              <div className="space-y-4">

                {quickLinks.map((link, index) => (

                  <Link
                    key={index}
                    to={link.path}
                  >

                    <motion.div
                      whileHover={{
                        x: 5,
                      }}
                      className="
                        text-slate-600
                        dark:text-gray-400
                        hover:text-[#ea005a]
                        transition-all
                        duration-300
                        cursor-pointer
                      "
                    >
                      {link.label}
                    </motion.div>

                  </Link>

                ))}

              </div>

            </div>

          </div>

        </div>

        {/* ================= CONTACT CARDS ================= */}

        <div className="py-14 grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-slate-100 dark:border-white/10">

          {/* Email */}
          <motion.a
            href="mailto:cloudiefyy@gmail.com"
            whileHover={{
              y: -5,
            }}
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-slate-100
              dark:border-white/10
              bg-white/90
              dark:bg-white/[0.03]
              backdrop-blur-xl
              p-6
              flex
              items-center
              gap-5
              transition-all
              duration-500
              hover:border-[#ea005a]/20
              hover:shadow-[0_20px_60px_rgba(234,0,90,0.08)]
            "
          >

            <div className="
              w-14
              h-14
              rounded-2xl
              bg-[#ea005a]/10
              text-[#ea005a]
              flex
              items-center
              justify-center
            ">
              <Mail size={24} />
            </div>

            <div>
              <p className="text-sm text-slate-500 dark:text-gray-400 mb-1">
                Email Us
              </p>

              <h4 className="font-bold text-slate-900 dark:text-white">
                cloudiefyy@gmail.com
              </h4>
            </div>

          </motion.a>

          {/* Phone */}
          <motion.a
            href="tel:+917223039329"
            whileHover={{
              y: -5,
            }}
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-slate-100
              dark:border-white/10
              bg-white/90
              dark:bg-white/[0.03]
              backdrop-blur-xl
              p-6
              flex
              items-center
              gap-5
              transition-all
              duration-500
              hover:border-[#ea005a]/20
              hover:shadow-[0_20px_60px_rgba(234,0,90,0.08)]
            "
          >

            <div className="
              w-14
              h-14
              rounded-2xl
              bg-[#ea005a]/10
              text-[#ea005a]
              flex
              items-center
              justify-center
            ">
              <Phone size={24} />
            </div>

            <div>
              <p className="text-sm text-slate-500 dark:text-gray-400 mb-1">
                Call Us
              </p>

              <h4 className="font-bold text-slate-900 dark:text-white">
                +91 7223039329
              </h4>
            </div>

          </motion.a>

          {/* Location */}
          <motion.div
            whileHover={{
              y: -5,
            }}
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-slate-100
              dark:border-white/10
              bg-white/90
              dark:bg-white/[0.03]
              backdrop-blur-xl
              p-6
              flex
              items-center
              gap-5
              transition-all
              duration-500
              hover:border-[#ea005a]/20
              hover:shadow-[0_20px_60px_rgba(234,0,90,0.08)]
            "
          >

            <div className="
              w-14
              h-14
              rounded-2xl
              bg-[#ea005a]/10
              text-[#ea005a]
              flex
              items-center
              justify-center
            ">
              <MapPin size={24} />
            </div>

            <div>
              <p className="text-sm text-slate-500 dark:text-gray-400 mb-1">
                Location
              </p>

              <h4 className="font-bold text-slate-900 dark:text-white">
                Indore, India
              </h4>
            </div>

          </motion.div>

        </div>

        {/* ================= BOTTOM ================= */}

        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Copyright */}
          <p className="text-slate-500 dark:text-gray-400 text-sm text-center md:text-left">
            © {new Date().getFullYear()} CloudieFY. All rights reserved.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-4">

            {socialLinks.map((social, index) => (

              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  y: -4,
                  scale: 1.08,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="
                  w-12
                  h-12
                  rounded-2xl
                  border
                  border-slate-100
                  dark:border-white/10
                  bg-white/90
                  dark:bg-white/[0.03]
                  backdrop-blur-xl
                  flex
                  items-center
                  justify-center
                  text-slate-700
                  dark:text-gray-300
                  hover:text-[#ea005a]
                  hover:border-[#ea005a]/20
                  hover:shadow-[0_10px_30px_rgba(234,0,90,0.15)]
                  transition-all
                  duration-300
                "
              >
                <social.icon size={20} />
              </motion.a>

            ))}

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;