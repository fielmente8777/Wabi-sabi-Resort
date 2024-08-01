"use client";

import { NearbyPlacesProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import Image from "next/image";
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

function Nearby({ items, title }: NearbyPlacesProps) {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <Sectionheading title={title} />
      <div className="md:mt-10 mt-4">
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          speed={900}
          breakpoints={{
            1024: {
              slidesPerView: 4,
              spaceBetween: 10,
            },

            768: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
          }}
          className="w-full"
        >
          {items.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <div
                  className="relative rounded-sm overflow-hidden"
                  key={index}
                >
                  <div className="relative w-full aspect-[4/4]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="absolute bottom-5 left-0 flex justify-center w-full">
                    <p className=" bg-secondary/60 md:px-10 px-5 text-md font-semibold rounded-sm uppercase text-primary">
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

export default Nearby;
