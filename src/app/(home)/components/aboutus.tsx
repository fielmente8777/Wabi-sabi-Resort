"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef } from "react";

import { motion, useScroll, useTransform } from "framer-motion";
import { AboutProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";

function Aboutus({
  sectionHeading,
  title,
  subtitle,
  para,
  paraTwo,
  link,
  images,
}: AboutProps) {
  const imgContainer = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imgContainer,
    offset: ["center end", "end center"],
  });

  const textContainerVariant = {
    initial: {
      transition: {
        staggerChildren: 0,
      },
    },

    show: {
      transition: {
        staggerChildren: 0.75,
      },
    },
  };

  const textVariant = {
    initial: {
      opacity: 0,
      y: 200,
    },

    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.4,
        type: "spring",
        stiffness: 30,
      },
    },
  };

  const scale = useTransform(scrollYProgress, [0, 1], [0.75, 1]);

  return (
    <section>
      {sectionHeading && <Sectionheading title={sectionHeading} />}
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-6 mt-8 rounded-sm overflow-hidden">
        <motion.div
          transition={{
            duration: 5,
            delay: 8,
          }}
          style={{
            scale: scale,
          }}
          ref={imgContainer}
          className="relative w-full aspect-[4/2.6] overflow-hidden shadow-xl"
        >
          <Image
            src={images[0].src}
            alt={images[0].alt}
            fill
            className="object-cover hover:scale-105 duration-500"
          />
        </motion.div>

        <motion.div
          variants={textContainerVariant}
          initial="initial"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col gap-6 justify-center"
        >
          {title && (
            <motion.h2
              variants={textVariant}
              viewport={{
                once: true,
              }}
              className="md:text-3xl text-2xl font-semibold text-primary"
            >
              {title}
            </motion.h2>
          )}

          {subtitle && (
            <motion.p
              variants={textVariant}
              viewport={{
                once: true,
              }}
              className="text-md"
            >
              {subtitle}
            </motion.p>
          )}

          {para && (
            <motion.p
              variants={textVariant}
              viewport={{
                once: true,
              }}
              className="text-md"
            >
              {para}
            </motion.p>
          )}

          {paraTwo && (
            <motion.p
              variants={textVariant}
              viewport={{
                once: true,
              }}
              className="text-md"
            >
              {paraTwo}
            </motion.p>
          )}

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
    </section>
  );
}

export default Aboutus;
