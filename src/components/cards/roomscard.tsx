import { RoomsAndAccomodationProps, RoomsCardProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import Link from "next/link";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const textContainerVariant = {
  initial: {
    transition: {
      staggerChildren: 0,
    },
  },

  show: {
    transition: {
      staggerChildren: 0.45,
    },
  },
};

const textVariant = {
  initial: {
    opacity: 0,
    y: 100,
  },

  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

function Roomscard({
  title,
  subtitle,
  link,
  images,
  accomodation,
  index,
}: RoomsCardProps) {
  return (
    <div
      className="grid lg:grid-cols-2 grid-cols-1 gap-6 bg-secondary items-center overflow-hidden md:sticky rounded-sm shadow-inner"
      style={{
        top: `${(index! + 1) * 0.8}%`,
      }}
    >
      <div className={`${index! % 2 != 0 ? "md:order-2" : ""} h-full`}>
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          speed={900}
          className="w-full h-full"
        >
          {images.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <div className="w-full h-full overflow-hidden shadow-xl">
                  <Image
                    src={item.src}
                    alt="test"
                    // fill
                    className="object-cover w-full h-full hover:scale-105 duration-500"
                  />
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <motion.div
        variants={textContainerVariant}
        initial="initial"
        whileInView="show"
        viewport={{
          once: true,
        }}
        className={`flex flex-col gap-6 px-4 py-6 ${index! % 2 == 0 ? "md:order-1" : ""
          }`}
      >
        <motion.h2
          variants={textVariant}
          viewport={{
            once: true,
          }}
          className="text-3xl font-semibold text-[#29422C]"
        >
          {title}
        </motion.h2>

        <motion.p
          variants={textVariant}
          viewport={{
            once: true,
          }}
          className="text-md text-[#063333]"
        >
          {subtitle}
        </motion.p>

        <div className="grid md:grid-cols-9 grid-cols-5 gap-6 border-y border-y-primary px-3 py-5">
          {accomodation.map(
            (item, index) =>
              item.isTrue && (
                <div
                  key={index}
                  className="hover:-translate-y-1 duration-300 transition-all"
                >
                  {item.icon}
                </div>
              )
          )}
        </div>

        <motion.div
          variants={textVariant}
          viewport={{
            once: true,
          }}
          className="flex"
        >
          <Link
            href={link.href}
            className="border border-primary bg-primary text-md px-8 py-2 text-white rounded-sm hover:bg-transparent hover:text-primary duration-300 active:scale-75 hover:scale-105"
          >
            {link.label}
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Roomscard;
