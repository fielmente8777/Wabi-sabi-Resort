import { RoomsAndAccomodationProps, RoomsCardProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import Link from "next/link";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/navigation";

function Roomscard({
  title,
  subtitle,
  link,
  images,
  accomodation,
  index,
}: RoomsCardProps) {
  return (
    <div className=" bg-secondary items-center overflow-hidden rounded-sm shadow-inner">
      <div className={`${index! % 2 != 0 ? "md:order-2" : ""} h-full`}>
        <Swiper
          // loop={true}
          // autoplay={{
          //   delay: 2000,
          // }}
          speed={1000}
          slidesPerView={1}
          spaceBetween={0}
          navigation={true}
<<<<<<< HEAD
          modules={[Pagination, Autoplay, Navigation]}
          className="w-full h-full rooms_swiper"
=======
          pagination={true}
          modules={[Autoplay, Navigation, Pagination]}
          className="w-full h-full room_swiper"
>>>>>>> e151f6e7429c2a7c3b9de12ec62d5a124584ae3a
        >
          {images.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <div className="w-full lg:h-[33.875rem] overflow-hidden shadow-xl relative aspect-[4/4]">
                  <Image
                    src={item.src}
                    alt="test"
                    priority={true}
                    fill
                    className="object-cover w-full h-full hover:scale-105 duration-500"
                  />
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <div
        className={`flex flex-col gap-6 lg:px-10 lg:py-12 px-3 py-6 ${
          index! % 2 == 0 ? "md:order-1" : ""
        }`}
      >
        <h2 className="text-3xl text-center font-semibold text-[#29422C]">
          {title}
        </h2>
        <p className="text-md text-center text-[#063333]">{subtitle}</p>
        <h2 className="text-3xl text-center font-semibold text-[#29422C]">
          Amenities
        </h2>

        <div className="flex max-md:hidden flex-wrap items-center justify-center gap-x-20 gap-y-11 border-y border-y-white px-8 py-5">
          {accomodation.map(
            (item, index) =>
              item.isTrue && <AmenitiesCard key={index} item={item} />
          )}
        </div>
        <div className="lg:hidden border-y-white border-y py-5">
          <Swiper
            spaceBetween={10}
            slidesPerView={2}
            loop={true}
            speed={1000}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            modules={[Autoplay]}
          >
            {accomodation.map((item, index) => (
              <SwiperSlide key={index}>
                {item.isTrue && <AmenitiesCard item={item} />}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="flex justify-center">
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

interface AmenitiesCardProps {
  item: {
    icon: React.ReactNode;
    label: string;
  };
}

export const AmenitiesCard: React.FC<AmenitiesCardProps> = ({ item }) => {
  return (
    <div className="flex flex-col items-center gap-3 justify-between max-md:min-h-[5rem] group">
      <span className="group-hover:-translate-y-1 group-[&:hover_]:scale-110 duration-300 transition max-md:pt-4">
        {" "}
        {item.icon}
      </span>
      <span className="text-sm lg:text-base text-primary w-[7rem] text-center group-[&:hover_]:scale-95 group-[&:hover_]:-translate-y-1 duration-300 transition">
        {item.label}
      </span>
    </div>
  );
};
