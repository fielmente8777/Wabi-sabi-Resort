"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { HotelFacilitiesProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import { Autoplay } from "swiper/modules";

function Hotelfacilities({ title, items }: HotelFacilitiesProps) {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <Sectionheading title={title} />

      <div className="mt-10 hidden md:grid lg:grid-cols-5 grid-cols-3 gap-16 ">
        {items.map((item, index) => (
          <div className="flex flex-col items-center gap-6 group" key={index}>
            <div className="group-hover:-translate-y-2 group-[&:hover_]:scale-110 duration-300 transition">
              {item.icon}
            </div>
            <p className="text-md uppercase font-semibold text-[#54647B] group-[&:hover_]:scale-95 group-[&:hover_]:-translate-y-1 duration-300 transition">
              {item.title}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 block md:hidden">
        <Swiper
          spaceBetween={50}
          slidesPerView={2}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          modules={[Autoplay]}
          speed={900}
        >
          {items.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <div className="flex flex-col items-center gap-6">
                  <div>{item.icon}</div>
                  <p className="text-md uppercase font-semibold text-center">
                    {item.title}
                  </p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}

export default Hotelfacilities;
