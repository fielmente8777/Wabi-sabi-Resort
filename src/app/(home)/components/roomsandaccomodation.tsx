"use client";
import { RoomsAndAccomodationProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import Link from "next/link";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import Roomscard from "@/components/cards/roomscard";

function Roomsandaccomodation({
  title,
  subtitle,
  items,
  button,
}: RoomsAndAccomodationProps) {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-4">
        <Sectionheading title={title} subtitle={subtitle} />

        <div className="md:mt-16 mt-6 flex flex-col gap-6">
          {items.map((item, index) => (
            <Roomscard {...item} index={index} key={index} />
          ))}
        </div>

        {button && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,

              transition: {
                duration: 0.5,
              },
            }}
            viewport={{
              once: true,
            }}
            className="flex justify-center mt-10 "
          >
            <Link
              href={"/rooms"}
              className="border border-primary bg-primary text-md px-8 py-2 text-white rounded-sm hover:bg-transparent hover:text-primary duration-300 active:scale-75 hover:scale-105"
            >
              VIEW ALL ROOMS
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default Roomsandaccomodation;
