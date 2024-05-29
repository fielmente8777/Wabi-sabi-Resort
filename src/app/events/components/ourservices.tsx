"use client";
import { OurServicesProps } from "@/@types/types";
import Image from "next/image";
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Sectionheading from "@/components/sectionheading/sectionheading";

function Ourservices({ items }: OurServicesProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <Sectionheading title="Our Services " />
      <div className="hidden md:grid grid-cols-3 gap-4 mt-6 overflow-hidden rounded-sm">
        {items.map((item, index) => (
          <div
            key={index}
            className={`${index == 0 && "row-span-2"
              } w-full relative overflow-hidden hover:-translate-y-2 duration-300`}
          >
            <Image
              src={item.image.src}
              alt={item.image.alt}
              className="object-cover w-full h-full hover:scale-125 duration-500 transition-all "
            />

            <div className="absolute bottom-4 left-0 w-full flex justify-center">
              <p className="bg-secondary/75 px-2 text-primary uppercase font-semibold text-md">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="md:hidden w-full mt-6">
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          speed={900}
          className="w-full h-full"
        >
          {items.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <div
                  key={index}
                  className={`w-full  relative aspect-[4/3] overflow-hidden hover:-translate-y-2 duration-300`}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    className="object-cover hover:scale-125 duration-500 transition-all "
                  />

                  <div className="absolute bottom-4 left-0 w-full flex justify-center">
                    <p className="bg-secondary/75 px-2 text-primary uppercase font-semibold text-md">
                      {item.title}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}

export default Ourservices;
