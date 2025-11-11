"use client";

import { NearbyPlacesProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import Image from "next/image";

import { BtnNext, BtnPrev } from "@/icons/icons";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

function Nearby({ items, title }: NearbyPlacesProps) {

  const data = items.length < 5 ? [...items, ...items] : items
  return (
    <div className="max-w-7xl mx-auto px-4">
      <Sectionheading title={title} />
      <div className="md:mt-10 mt-4">
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          speed={900}
          loop={true}
          navigation={{
            nextEl: ".Nearby-button-next",
            prevEl: ".Nearby-button-prev",
          }}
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
          modules={[Navigation, Autoplay]}
          className="w-full"
        >
          {data.map((item, index) => {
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
                      priority={true}
                      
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
        <div className="flex justify-center gap-3 lg:mt-10 mt-6">
          <button className="Nearby-button-prev active:scale-50 hover:scale-110 transition duration-700 ease-in-out">
            <span className="sr-only">button icon prev</span>
            <BtnPrev />
          </button>
          <button className="Nearby-button-next active:scale-50 hover:scale-110 transition duration-700 ease-in-out">
            <BtnNext /> <span className="sr-only">button icon prev</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Nearby;
