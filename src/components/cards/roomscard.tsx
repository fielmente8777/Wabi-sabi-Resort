import { RoomsAndAccomodationProps, RoomsCardProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import Link from "next/link";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

function Roomscard({
  title,
  subtitle,
  link,
  images,
  accomodation,
  index,
}: RoomsCardProps) {
  return (
    <div className="grid lg:grid-cols-2 grid-cols-1 bg-secondary items-center overflow-hidden rounded-sm shadow-inner">
      <div className={`${index! % 2 != 0 ? "md:order-2" : ""} h-full`}>
        <Swiper
          loop={true}
          autoplay={{
            delay: 2000,
          }}
          speed={1000}
          pagination={{
            el: "#bullets-Portfolio",
          }}
          slidesPerView={1}
          spaceBetween={0}
          navigation={{
            prevEl: ".prev-btn",
            nextEl: ".next-btn",
          }}
          modules={[Pagination, Autoplay, Navigation]}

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

      <div
        className={`flex flex-col gap-6 lg:px-10 lg:py-12 px-3 py-6 ${index! % 2 == 0 ? "md:order-1" : ""
          }`}
      >
        <h2 className="text-3xl font-semibold text-[#29422C]">{title}</h2>

        <p className="text-md text-[#063333] text-justify">{subtitle}</p>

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

        <div className="flex">
          <Link
            href={link.href}
            target="_blank"
            className="border border-primary bg-primary text-md px-8 py-2 text-white rounded-sm hover:bg-transparent hover:text-primary duration-300 active:scale-75 hover:scale-105"
          >
            {link.label}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Roomscard;
