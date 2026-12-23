import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Seo from '../components/Seo';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle,
  Linkedin,
  MessageSquare,
  Navigation
} from 'lucide-react';

const Contact = () => {

  /* ================= OFFICE LOCATION ================= */

  const officeAddress =
    '108, Orange Business Park, Bhawarkua, Indore, Madhya Pradesh - 452001';

  const googleMapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    officeAddress
  )}`;

  const googleMapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    officeAddress
  )}&output=embed`;

  /* ================= STATES ================= */

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  /* ================= INPUT CHANGE ================= */

  const handleInputChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  /* ================= FORM SUBMIT ================= */

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (isLoading || isSubmitted) return;

    setIsLoading(true);
    setSubmitError('');

    try {

      const response = await fetch(
        "/api/contact",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {

        setIsSubmitted(true);

        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });

      } else {

        setSubmitError(data.message || "Something went wrong. Please try again.");
      }

    } catch (error) {

      setSubmitError(error.message || "Server Error. Please try again later.");

    } finally {

      setIsLoading(false);
    }
  };

  /* ================= CONTACT INFO ================= */

  const contactInfo = [

    {
      icon: Mail,
      title: 'Email Us',
      primary: 'info@cloudiefy.com',
      description: 'Get in touch for consultations and support'
    },

    {
      icon: Phone,
      title: 'Call Us',
      primary: '7223039329',
      secondary: '9009499992',
      description: 'Call our team for business enquiries'
    },

    {
      icon: MapPin,
      title: 'Visit Us',
      primary: officeAddress,
      description: 'Located in the heart of Indore',
      href: googleMapsDirectionsUrl
    },

    {
      icon: Clock,
      title: 'Business Hours',
      primary: 'Email us anytime',
      secondary: 'info@cloudiefy.com',
      description: 'Our team will respond as soon as possible'
    }
  ];

  /* ================= INPUT STYLE ================= */

  const inputStyle = `
    w-full
    px-4
    py-3
    bg-white
    dark:bg-[#0a0a0a]
    border
    border-slate-200
    dark:border-slate-800
    rounded-xl
    focus:ring-2
    focus:ring-[#ea005a]
    focus:border-transparent
    text-slate-900
    dark:text-white
    placeholder-slate-400
    transition-all
    duration-300
    outline-none
  `;

  return (

    <div className="pt-16 bg-white dark:bg-[#0a0a0a] transition-colors duration-300 overflow-hidden">
      <Seo title="Contact Cloudiefy | WhatsApp Business API & Technical Support" description="Contact Cloudiefy Innovations Pvt. Ltd. in Indore for WhatsApp Business Platform integrations, CRM, ERP, software development and technical support." path="/contact" />
      <Seo title="Contact Cloudiefy | WhatsApp Business API & Technical Support" description="Contact Cloudiefy Innovations Pvt. Ltd. in Indore for WhatsApp Business Platform integrations, CRM, ERP, software and technical support enquiries." path="/contact" />

      {/* ================= HERO ================= */}

      <section className="py-24 bg-slate-50 dark:bg-[#0f0f0f] relative">

        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#ea005a]/10 blur-3xl rounded-full" />

        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-500/10 blur-3xl rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="
              text-5xl
              md:text-7xl
              font-black
              text-slate-900
              dark:text-white
              mb-6
              tracking-[-4px]
              leading-[0.95]
            "
          >
            Let's Start Your
            <br />

            <span className="text-[#ea005a]">
              Transformation
            </span>

          </motion.h1>

          <p className="
            text-xl
            text-slate-600
            dark:text-gray-400
            max-w-4xl
            mx-auto
            leading-relaxed
          ">
            Ready to transform your enterprise technology landscape?
            Our experts are here to help.
          </p>

        </div>

      </section>

      {/* ================= MAIN ================= */}

      <section className="py-24 relative">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative">

            {/* ================= FORM ================= */}

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >

              <div className="
                p-8
                md:p-10
                rounded-3xl
                bg-white/90
                dark:bg-[#111111]/90
                backdrop-blur-xl
                border
                border-slate-100
                dark:border-slate-800
                shadow-2xl
              ">

                <div className="flex items-center mb-8">

                  <div className="
                    bg-[#ea005a]
                    p-4
                    rounded-2xl
                    mr-4
                    shadow-lg
                  ">
                    <MessageCircle className="text-white" />
                  </div>

                  <h2 className="
                    text-3xl
                    font-bold
                    text-slate-900
                    dark:text-white
                  ">
                    Get in Touch
                  </h2>

                </div>

                {submitError && <p role="alert" className="mb-5 text-sm text-red-600">{submitError}</p>}

                {isSubmitted ? (

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-20"
                  >

                    <CheckCircle
                      size={70}
                      className="text-green-500 mx-auto mb-6"
                    />

                    <h3 className="
                      text-3xl
                      font-bold
                      dark:text-white
                      mb-4
                    ">
                      Thank You!
                    </h3>

                    <p className="
                      dark:text-gray-400
                      text-lg
                    ">
                      Your message has been received successfully.
                    </p>

                  </motion.div>

                ) : (

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >

                    {/* ================= ROW 1 ================= */}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                      <div>

                        <label className="
                          block
                          text-sm
                          font-medium
                          text-slate-700
                          dark:text-gray-300
                          mb-2
                        ">
                          Full Name *
                        </label>

                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className={inputStyle}
                          placeholder="Your name"
                        />

                      </div>

                      <div>

                        <label className="
                          block
                          text-sm
                          font-medium
                          text-slate-700
                          dark:text-gray-300
                          mb-2
                        ">
                          Business Email *
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className={inputStyle}
                          placeholder="your@company.com"
                        />

                      </div>

                    </div>

                    {/* ================= ROW 2 ================= */}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                      <div>

                        <label className="
                          block
                          text-sm
                          font-medium
                          text-slate-700
                          dark:text-gray-300
                          mb-2
                        ">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={inputStyle}
                          placeholder="+91 9876543210"
                        />

                      </div>

                      <div>

                        <label className="
                          block
                          text-sm
                          font-medium
                          text-slate-700
                          dark:text-gray-300
                          mb-2
                        ">
                          Subject
                        </label>

                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className={inputStyle}
                          placeholder="How can we help?"
                        />

                      </div>

                    </div>

                    {/* ================= MESSAGE ================= */}

                    <div>

                      <label className="
                        block
                        text-sm
                        font-medium
                        text-slate-700
                        dark:text-gray-300
                        mb-2
                      ">
                        Message *
                      </label>

                      <textarea
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        className={inputStyle}
                        placeholder="Tell us about your project requirements..."
                      />

                    </div>

                    {/* ================= BUTTON ================= */}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="
                        w-full
                        bg-[#ea005a]
                        hover:bg-[#c4004c]
                        text-white
                        font-bold
                        py-4
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        gap-2
                        transition-all
                        duration-300
                        hover:scale-[1.02]
                        shadow-[0_15px_50px_rgba(234,0,90,0.25)]
                      "
                    >

                      {isLoading ? "Sending..." : "Send Message"}

                      <Send size={20} />

                    </button>

                  </form>

                )}

              </div>

            </motion.div>

            {/* ================= CONTACT INFO ================= */}

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10 relative"
            >

              <div className="
                absolute
                left-[-32px]
                top-0
                bottom-0
                w-px
                bg-[#ea005a]/20
                hidden
                lg:block
              " />

              {contactInfo.map((info, index) => {

                const cardClassName = `
                  flex
                  items-start
                  space-x-6
                  p-6
                  rounded-3xl
                  bg-white/70
                  dark:bg-[#111111]/80
                  border
                  border-slate-100
                  dark:border-slate-800
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-[#ea005a]/20
                  hover:shadow-[0_20px_60px_rgba(234,0,90,0.08)]
                `;

                const cardContent = (
                  <>

                    <div className="
                      bg-[#ea005a]/10
                      p-4
                      rounded-2xl
                      text-[#ea005a]
                      shadow-sm
                    ">
                      <info.icon size={28} />
                    </div>

                    <div className="flex-1">

                      <h3 className="
                        text-xl
                        font-bold
                        text-slate-900
                        dark:text-white
                        mb-2
                      ">
                        {info.title}
                      </h3>

                      <p className="
                        text-[#ea005a]
                        font-semibold
                        text-lg
                      ">
                        {info.primary}
                      </p>

                      {info.secondary && (
                        <p className="
                          text-slate-500
                          dark:text-gray-400
                        ">
                          {info.secondary}
                        </p>
                      )}

                      <p className="
                        text-sm
                        text-slate-400
                        mt-2
                      ">
                        {info.description}
                      </p>

                    </div>

                  </>
                );

                if (info.href) {

                  return (
                    <motion.a
                      key={index}
                      href={info.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{
                        y: -5,
                      }}
                      className={cardClassName}
                    >
                      {cardContent}
                    </motion.a>
                  );
                }

                return (

                  <motion.div
                    key={index}
                    whileHover={{
                      y: -5,
                    }}
                    className={cardClassName}
                  >
                    {cardContent}
                  </motion.div>

                );

              })}

              {/* ================= SOCIALS ================= */}

              <div className="
                p-8
                rounded-3xl
                bg-white/70
                dark:bg-[#111111]/80
                border
                border-slate-100
                dark:border-slate-800
                backdrop-blur-xl
              ">

                <h3 className="
                  text-2xl
                  font-bold
                  text-slate-900
                  dark:text-white
                  mb-6
                ">
                  Connect With Us
                </h3>

                <div className="flex items-center gap-4">

                  <a
                    href="https://wa.me/917223039329"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-[#25D366]/10
                      text-[#25D366]
                      flex
                      items-center
                      justify-center
                      hover:scale-110
                      transition-all
                    "
                  >
                    <MessageSquare size={24} />
                  </a>

                  <a
                    href="https://linkedin.com/company/cloudiefy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-[#0A66C2]/10
                      text-[#0A66C2]
                      flex
                      items-center
                      justify-center
                      hover:scale-110
                      transition-all
                    "
                  >
                    <Linkedin size={24} />
                  </a>

                  <a
                    href="mailto:info@cloudiefy.com"
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-[#ea005a]/10
                      text-[#ea005a]
                      flex
                      items-center
                      justify-center
                      hover:scale-110
                      transition-all
                    "
                  >
                    <Mail size={24} />
                  </a>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* ================= WHATSAPP API SUPPORT ================= */}
      <section className="pb-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] p-7 md:p-10">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold tracking-widest uppercase text-[#ea005a] mb-3">Business messaging support</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">WhatsApp Business API enquiries</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-7 mb-6">
                For enquiries about a customer-authorised WhatsApp Business Platform / Cloud API integration, API onboarding, webhooks, message templates, CRM or ERP workflows, contact our team using the official email or phone details below. Please do not send Meta passwords, access tokens or secret keys by email or through this form.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="mailto:info@cloudiefy.com?subject=WhatsApp%20Business%20API%20Technical%20Support" className="inline-flex justify-center items-center gap-2 rounded-xl bg-[#ea005a] px-5 py-3 text-white font-semibold hover:bg-[#c4004c] transition-colors">
                  <Mail size={18} /> Email technical support
                </a>
                <a href="tel:+917223039329" className="inline-flex justify-center items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 px-5 py-3 text-slate-800 dark:text-white font-semibold hover:border-[#ea005a] transition-colors">
                  <Phone size={18} /> Call +91 7223039329
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAP ================= */}

      <section className="pb-24 relative">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="
              rounded-3xl
              overflow-hidden
              border
              border-slate-100
              dark:border-slate-800
              shadow-2xl
              relative
            "
          >

            <iframe
              title="CloudieFY Office Location"
              src={googleMapsEmbedUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full grayscale-0 dark:grayscale dark:opacity-80"
            />

            <a
              href={googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                absolute
                bottom-6
                left-6
                right-6
                sm:left-auto
                sm:right-6
                sm:w-auto
                bg-[#ea005a]
                hover:bg-[#c4004c]
                text-white
                font-bold
                px-6
                py-4
                rounded-2xl
                flex
                items-center
                justify-center
                gap-2
                shadow-[0_15px_50px_rgba(234,0,90,0.35)]
                transition-all
                duration-300
                hover:scale-[1.02]
              "
            >
              <Navigation size={20} />
              Get Directions
            </a>

          </motion.div>

        </div>

      </section>

    </div>
  );
};

export default Contact;