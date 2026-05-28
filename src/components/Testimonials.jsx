import React from "react";

import { motion } from "framer-motion";

import {
  Star,
  Quote,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

/* ================= TESTIMONIALS DATA ================= */

const testimonials = [
  {
    name: "Aditi Goyal",
    company: "ClubTara",
    role: "Founder",
    review:
      "CloudieFY completely transformed our online presence. The team delivered a modern platform that improved customer engagement and streamlined operations.",
  },

  {
    name: "Pareek Ji",
    company: "Pareek Group",
    role: "Director",
    review:
      "Their CRM and automation system helped us organize inquiries, leads, and workflow management efficiently. Excellent support and execution.",
  },

  {
    name: "Rajesh Pal Ji",
    company: "Mobimart",
    role: "Business Owner",
    review:
      "The e-commerce platform built by CloudieFY significantly improved our online sales and customer experience. Highly recommended for modern businesses.",
  },

  {
    name: "Sumit Business",
    company: "Printerwala",
    role: "Operations Head",
    review:
      "CloudieFY automated our inventory and payment workflow beautifully. The platform feels premium, fast, and reliable.",
  },
];

/* ================= COMPONENT ================= */

const Testimonials = () => {

  return (
    <section className="
      relative
      py-32
      overflow-hidden
    ">

      {/* ================= BACKGROUND GLOW ================= */}

      <div className="
        absolute
        top-0
        right-0
        w-[500px]
        h-[500px]
        bg-[#ea005a]/10
        blur-3xl
        rounded-full
        pointer-events-none
      " />

      <div className="
        absolute
        bottom-0
        left-0
        w-[500px]
        h-[500px]
        bg-violet-500/10
        blur-3xl
        rounded-full
        pointer-events-none
      " />

      {/* ================= CONTAINER ================= */}

      <div className="
        max-w-7xl
        mx-auto
        px-6
        relative
        z-10
      ">

        {/* ================= HEADER ================= */}

        <motion.div

          initial={{
            opacity: 0,
            y: 40,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.8,
          }}

          viewport={{
            once: true,
          }}

          className="
            text-center
            mb-24
            relative
          "
        >

          {/* Badge */}

          <motion.div

            initial={{
              opacity: 0,
              scale: 0.8,
            }}

            whileInView={{
              opacity: 1,
              scale: 1,
            }}

            transition={{
              delay: 0.2,
            }}

            viewport={{
              once: true,
            }}

            className="
              inline-flex
              items-center
              gap-2
              px-5
              py-2
              rounded-full
              bg-white/70
              dark:bg-white/[0.05]
              border
              border-slate-200
              dark:border-white/10
              backdrop-blur-xl
              mb-8
              shadow-lg
            "
          >

            <div className="
              w-2
              h-2
              rounded-full
              bg-[#ea005a]
            " />

            <span className="
              text-sm
              font-semibold
              tracking-[3px]
              uppercase
              text-[#ea005a]
            ">
              Testimonials
            </span>

          </motion.div>

          {/* Heading */}

          <motion.h2

            initial={{
              opacity: 0,
              y: 20,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              delay: 0.3,
            }}

            viewport={{
              once: true,
            }}

            className="
              text-5xl
              md:text-7xl
              font-black
              tracking-[-4px]
              leading-[0.95]
              mb-8
              max-w-5xl
              mx-auto
            "
          >

            Trusted By
            <br />

            <span className="gradient-text">
              Growing Businesses.
            </span>

          </motion.h2>

          {/* Subtitle */}

          <motion.p

            initial={{
              opacity: 0,
              y: 20,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              delay: 0.5,
            }}

            viewport={{
              once: true,
            }}

            className="
              max-w-3xl
              mx-auto
              text-lg
              md:text-xl
              leading-relaxed
              text-slate-600
              dark:text-gray-400
            "
          >

            Businesses trust CloudieFY to build
            scalable, high-performance digital
            products that drive growth and improve
            operations.

          </motion.p>

        </motion.div>

        {/* ================= SWIPER ================= */}

        <Swiper

          modules={[
            Autoplay,
            Pagination,
          ]}

          spaceBetween={30}

          slidesPerView={1}

          loop={true}

          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}

          pagination={{
            clickable: true,
          }}

          breakpoints={{
            768: {
              slidesPerView: 2,
            },
          }}

          className="pb-16"
        >

          {testimonials.map((item, index) => (

            <SwiperSlide key={index}>

              <motion.div

                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}

                className="
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-slate-200
                  dark:border-white/10
                  bg-white/70
                  dark:bg-white/[0.03]
                  backdrop-blur-xl
                  p-8
                  h-full
                  min-h-[340px]
                  transition-all
                  duration-500
                  hover:border-[#ea005a]/30
                  hover:shadow-[0_20px_80px_rgba(234,0,90,0.15)]
                  group
                "
              >

                {/* Glow */}

                <div className="
                  absolute
                  top-0
                  right-0
                  w-40
                  h-40
                  bg-[#ea005a]/10
                  blur-3xl
                  rounded-full
                " />

                {/* TOP */}

                <div className="
                  flex
                  items-start
                  justify-between
                  mb-8
                  relative
                  z-10
                ">

                  {/* Stars */}

                  <div className="flex gap-1">

                    {[...Array(5)].map((_, i) => (

                      <Star
                        key={i}
                        size={18}
                        className="
                          fill-[#ea005a]
                          text-[#ea005a]
                        "
                      />

                    ))}

                  </div>

                  {/* Quote */}

                  <div className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-[#ea005a]/10
                    flex
                    items-center
                    justify-center
                    text-[#ea005a]
                    group-hover:bg-[#ea005a]
                    group-hover:text-white
                    transition-all
                    duration-500
                  ">

                    <Quote size={24} />

                  </div>

                </div>

                {/* REVIEW */}

                <p className="
                  text-lg
                  leading-relaxed
                  text-slate-700
                  dark:text-gray-300
                  mb-10
                  relative
                  z-10
                ">

                  “{item.review}”

                </p>

                {/* USER */}

                <div className="
                  flex
                  items-center
                  gap-4
                  relative
                  z-10
                ">

                  {/* Avatar */}

                  <div className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-gradient-to-br
                    from-[#ea005a]
                    to-pink-500
                    flex
                    items-center
                    justify-center
                    text-white
                    font-bold
                    text-lg
                    shadow-lg
                  ">

                    {item.name.charAt(0)}

                  </div>

                  {/* Info */}

                  <div>

                    <h4 className="
                      text-xl
                      font-bold
                      tracking-tight
                    ">
                      {item.name}
                    </h4>

                    <p className="
                      text-slate-500
                      dark:text-gray-400
                      mt-1
                    ">
                      {item.role} • {item.company}
                    </p>

                  </div>

                </div>

              </motion.div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
};

export default Testimonials;