"use client";

import { FairytaleProps } from "@/@types/types";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";

function Fairytale({ title, subtitle, image, link }: FairytaleProps) {
  return (
    <div
      style={{
        backgroundImage: `url(${image.src})`,
      }}
      className="flex justify-center items-center bg-no-repeat bg-cover min-h-[520px] px-4 md:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 200 }}
        whileInView={{
          opacity: 1,
          y: 0,
          transition: {
            delay: 0.2,
            duration: 1,
            type: "spring",
            bounce: 0.45,
          },
        }}
        viewport={{
          once: true,
        }}
        className="bg-secondary/85 p-4 md:p-6 max-w-4xl mx-auto rounded-md flex flex-col gap-4"
      >
        <h2 className="text-center text-primary md:text-3xl text-2xl font-bold">
          {title}
        </h2>
        <p className="text-center text-md">{subtitle}</p>

        <div className="flex justify-center">
          <Link
            href={link.href}
            className="border border-primary bg-primary text-md px-8 py-2 text-white rounded-sm hover:bg-transparent hover:text-primary duration-300 active:scale-75 hover:scale-105 uppercase"
          >
            {link.label}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default Fairytale;
