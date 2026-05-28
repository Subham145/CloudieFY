import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Phone,
  Mail,
} from "lucide-react";

/* ================= FAQ RESPONSES ================= */

const faqResponses = {
  pricing:
    "Our pricing depends on your project requirements. We provide affordable custom solutions for websites, CRM systems, e-commerce, and automation platforms.",

  support:
    "Yes — CloudieFY provides ongoing support, maintenance, updates, optimization, and technical assistance after deployment.",

  technologies:
    "We work with React, Node.js, MongoDB, Express, Firebase, AWS, Tailwind CSS, Shopify, WordPress, and modern cloud-based technologies.",

  delivery:
    "Most projects are delivered within 2–6 weeks depending on complexity, features, and integrations.",

  crm:
    "Yes — we build fully custom CRM, ERP, and automation systems tailored to your business workflows.",

  ecommerce:
    "Yes — we develop scalable e-commerce platforms with Razorpay, PhonePe, inventory management, admin dashboards, and analytics.",

  contact:
    "You can contact us directly at cloudiefyy@gmail.com or call +91 7223039329.",
};

/* ================= INITIAL MESSAGES ================= */

const initialMessages = [
  {
    type: "bot",
    text: "Hi 👋 I'm CloudieFY AI Assistant. How can I help you today?",
  },
];

/* ================= COMPONENT ================= */

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState(initialMessages);

  const [input, setInput] = useState("");

  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  /* ================= AUTO SCROLL ================= */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  /* ================= BOT RESPONSE ================= */

  const getBotReply = (message) => {
    const msg = message.toLowerCase();

    if (msg.includes("price") || msg.includes("cost")) {
      return faqResponses.pricing;
    }

    if (msg.includes("support") || msg.includes("maintenance")) {
      return faqResponses.support;
    }

    if (
      msg.includes("tech") ||
      msg.includes("stack") ||
      msg.includes("technology")
    ) {
      return faqResponses.technologies;
    }

    if (
      msg.includes("time") ||
      msg.includes("delivery") ||
      msg.includes("deadline")
    ) {
      return faqResponses.delivery;
    }

    if (
      msg.includes("crm") ||
      msg.includes("erp") ||
      msg.includes("automation")
    ) {
      return faqResponses.crm;
    }

    if (
      msg.includes("shop") ||
      msg.includes("ecommerce") ||
      msg.includes("store")
    ) {
      return faqResponses.ecommerce;
    }

    if (
      msg.includes("contact") ||
      msg.includes("phone") ||
      msg.includes("email")
    ) {
      return faqResponses.contact;
    }

    return "Thanks for your message 👋 Our team will help you with this. You can also contact us directly on WhatsApp for faster assistance.";
  };

  /* ================= SEND MESSAGE ================= */

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      type: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    const userInput = input;

    setInput("");

    setIsTyping(true);

    setTimeout(() => {
      const botMessage = {
        type: "bot",
        text: getBotReply(userInput),
      };

      setMessages((prev) => [...prev, botMessage]);

      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* ================= FLOATING BUTTON ================= */}

      <motion.button
        whileHover={{
          scale: 1.08,
        }}
        whileTap={{
          scale: 0.95,
        }}
        onClick={() => setIsOpen(!isOpen)}
        className="
          fixed
          bottom-6
          right-6
          z-[100]
          w-16
          h-16
          rounded-2xl
          bg-[#ea005a]
          text-white
          shadow-[0_15px_50px_rgba(234,0,90,0.4)]
          flex
          items-center
          justify-center
          backdrop-blur-xl
        "
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>

      {/* ================= CHAT WINDOW ================= */}

      <AnimatePresence>

        {isOpen && (

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.95,
            }}
            transition={{
              duration: 0.25,
            }}
            className="
              fixed
              bottom-28
              right-6
              z-[100]
              w-[95vw]
              max-w-[420px]
              h-[650px]
              rounded-3xl
              overflow-hidden
              border
              border-slate-200
              dark:border-white/10
              bg-white/80
              dark:bg-[#0b0b0b]/90
              backdrop-blur-2xl
              shadow-[0_20px_80px_rgba(0,0,0,0.25)]
              flex
              flex-col
            "
          >

            {/* ================= HEADER ================= */}

            <div className="
              relative
              p-6
              border-b
              border-slate-200
              dark:border-white/10
              overflow-hidden
            ">

              {/* Glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#ea005a]/20 blur-3xl rounded-full" />

              <div className="relative z-10 flex items-center gap-4">

                <div className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-[#ea005a]
                  text-white
                  flex
                  items-center
                  justify-center
                  shadow-lg
                ">
                  <Bot size={28} />
                </div>

                <div>

                  <h3 className="text-xl font-bold">
                    CloudieFY AI
                  </h3>

                  <p className="text-sm text-slate-500 dark:text-gray-400 flex items-center gap-2">
                    <Sparkles size={14} />
                    Online & ready to help
                  </p>

                </div>

              </div>

            </div>

            {/* ================= MESSAGES ================= */}

            <div className="
              flex-1
              overflow-y-auto
              p-6
              space-y-5
            ">

              {messages.map((msg, index) => (

                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  className={`
                    flex
                    ${msg.type === "user"
                      ? "justify-end"
                      : "justify-start"}
                  `}
                >

                  <div
                    className={`
                      max-w-[80%]
                      rounded-3xl
                      px-5
                      py-4
                      text-sm
                      leading-relaxed
                      shadow-lg
                      ${
                        msg.type === "user"
                          ? "bg-[#ea005a] text-white rounded-br-md"
                          : "bg-white dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 rounded-bl-md"
                      }
                    `}
                  >
                    {msg.text}
                  </div>

                </motion.div>

              ))}

              {/* Typing */}
              {isTyping && (

                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  className="
                    flex
                    justify-start
                  "
                >

                  <div className="
                    bg-white
                    dark:bg-white/[0.05]
                    border
                    border-slate-200
                    dark:border-white/10
                    rounded-3xl
                    rounded-bl-md
                    px-5
                    py-4
                    text-slate-500
                  ">
                    Typing...
                  </div>

                </motion.div>

              )}

              <div ref={messagesEndRef} />

            </div>

            {/* ================= QUICK ACTIONS ================= */}

            <div className="px-6 pb-4 flex flex-wrap gap-2">

              {[
                "Pricing",
                "Support",
                "CRM",
                "Ecommerce",
              ].map((item, i) => (

                <button
                  key={i}
                  onClick={() => setInput(item)}
                  className="
                    px-4
                    py-2
                    rounded-full
                    text-sm
                    font-medium
                    bg-[#ea005a]/10
                    text-[#ea005a]
                    hover:bg-[#ea005a]
                    hover:text-white
                    transition-all
                  "
                >
                  {item}
                </button>

              ))}

            </div>

            {/* ================= INPUT ================= */}

            <div className="
              p-5
              border-t
              border-slate-200
              dark:border-white/10
            ">

              <div className="flex items-center gap-3">

                <input
                  type="text"
                  placeholder="Ask something..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && handleSend()
                  }
                  className="
                    flex-1
                    h-14
                    rounded-2xl
                    border
                    border-slate-200
                    dark:border-white/10
                    bg-white
                    dark:bg-white/[0.04]
                    px-5
                    outline-none
                  "
                />

                <button
                  onClick={handleSend}
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-[#ea005a]
                    text-white
                    flex
                    items-center
                    justify-center
                    hover:scale-105
                    transition-all
                    shadow-lg
                  "
                >
                  <Send size={20} />
                </button>

              </div>

              {/* Bottom Support */}
              <div className="
                flex
                items-center
                justify-between
                mt-4
                text-sm
                text-slate-500
                dark:text-gray-400
              ">

                <a
                  href="mailto:cloudiefyy@gmail.com"
                  className="flex items-center gap-2 hover:text-[#ea005a]"
                >
                  <Mail size={15} />
                  Email
                </a>

                <a
                  href="tel:+917223039329"
                  className="flex items-center gap-2 hover:text-[#ea005a]"
                >
                  <Phone size={15} />
                  Call Support
                </a>

                <a
                  href="https://wa.me/917223039329"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#ea005a]"
                >
                  WhatsApp
                </a>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
};

export default ChatBot;