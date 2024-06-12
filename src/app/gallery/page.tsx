"use client";

import React from "react";
import Galler1 from "../../../public/images/Gallery_16_11zon.png";
import Galler2 from "../../../public/images/gallery2_17_11zon.png";
import Galler3 from "../../../public/images/Gallery3_18_11zon.png";

import HotelView1 from "../../../public/images/HotelView (1)_22_11zon.png";
import HotelView2 from "../../../public/images/HotelView (2)_23_11zon.png";
import HotelView3 from "../../../public/images/HotelView (3)_24_11zon.png";

import Banner from "@/components/banner/banner";
import OutsideView1 from "../../../public/images/outsideview (1)_31_11zon.png";
import OutsideView2 from "../../../public/images/outsideview (2)_32_11zon.png";
import OutsideView3 from "../../../public/images/outsideview (3)_33_11zon.png";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";

import Image from "next/image";
import { Autoplay, Navigation } from "swiper/modules";
import { motion } from "framer-motion";

import GalleryBackground from "../../../public/images/GalleryBackground_19_11zon.png";
import { CircleLeftArrow, CircleRightArrow, RightArrow } from "@/icons/icons";

const BannerData = {
  title: "OUR GALLERY",
  image: {
    src: GalleryBackground,
    alt: "event-bg-image",
  },
};

const GalleryData = [
  {
    title: "OutSide Views",
    images: [Galler1, Galler2, Galler3],
  },
  {
    title: "Hotel Views",
    images: [HotelView1, HotelView2, HotelView3],
  },
  {
    title: "Activities Area",
    images: [OutsideView1, OutsideView2, OutsideView3],
  },
];

function gallery() {
  return (
    <section>
      <div>
        <Banner {...BannerData} />
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:gap-16 gap-6 py-12">
        {GalleryData.map((item, index) => (
          <div key={index}>
            <h2 className="md:text-3xl text-2xl text-center text-primary font-bold">
              {item.title}
            </h2>
            <div className="md:mt-10 mt-4 overflow-hidden rounded-sm">
              <Swiper
                spaceBetween={10}
                slidesPerView={1}
                speed={700}
                loop={true}
                navigation={{
                  nextEl: `.next-${index}`,
                  prevEl: `.prev-${index}`,
                }}
                autoplay={{
                  delay: 1000 * (index + 1),
                }}
                modules={[Autoplay, Navigation]}
                breakpoints={{
                  768: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                  },
                }}
              >
                {item.images.map((itm, index) => {
                  return (
                    <SwiperSlide key={index}>
                      <div className="relative w-full aspect-[4/3.5]">
                        <Image
                          src={itm}
                          alt="image"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>

            {/* <div className="mt-4 flex justify-center gap-4">
              <div
                className={`active:scale-50 duration-300 cursor-pointer prev-${index}`}
              >
                <CircleLeftArrow />
              </div>
              <div
                className={`active:scale-50 duration-300 cursor-pointer next-${index}`}
              >
                <CircleRightArrow />
              </div>
            </div> */}
          </div>
        ))}
      </div>
    </section>
  );
}

export default gallery;
