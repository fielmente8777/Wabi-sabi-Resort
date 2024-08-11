"use client";
import Sectionheading from "@/components/sectionheading/sectionheading";
import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

// import required modules
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";

import PreweddingEvents from "../../../../public/images/1 1289507549_1_11zon.avif";
import Engagement from "../../../../public/images/11 1_6_11zon.avif";
import Tilak from "../../../../public/images/2 1160819414_4_11zon.avif";
import Haldi from "../../../../public/images/22 1 (1)_8_11zon.avif";
import Mehandi from "../../../../public/images/1 1289507551_3_11zon.avif";
import Sangeet from "../../../../public/images/11 2_7_11zon.avif";
import Wedding from "../../../../public/images/1 1289507550_2_11zon.avif";
import Reception from "../../../../public/images/2 1160819415_5_11zon.avif";

const WeOffer = () => {
  const cImage = [
    { src: PreweddingEvents, width: 800, height: 600 },
    { src: Engagement, width: 800, height: 600 },
    { src: Tilak, width: 800, height: 600 },
    { src: Haldi, width: 800, height: 600 },
    { src: Mehandi, width: 800, height: 600 },
    { src: Sangeet, width: 800, height: 600 },
    { src: Wedding, width: 800, height: 600 },
    { src: Reception, width: 800, height: 600 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4">
      <Sectionheading title={"What We Offer"} />

      <div className="mt-10 flex flex-wrap w-full">
        <div className="w-full">
          <div
            className="wow fadeInUp mx-auto overflow-hidden rounded-md"
            data-wow-delay=".15s"
          >
            <Swiper
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              speed={1000}
              loop={true}
              effect={"coverflow"}
              pagination={{
                clickable: true,
                el: ".we-pagination",
              }}
              navigation={{
                nextEl: ".we-next",
                prevEl: ".we-prev",
              }}
              centeredSlides={true}
              slidesPerView={"auto"}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                  spaceBetween: 0,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 40,
                },
                1024: {
                  slidesPerView: 2,
                  spaceBetween: 50,
                },
              }}
              coverflowEffect={{
                rotate: 0,
                stretch: 100,
                depth: 600,
                modifier: 1,
                // slideShadows: false, // Disable default shadows
              }}
              modules={[Autoplay, EffectCoverflow, Navigation, Pagination]}
              className="mySwiper we-offer-slider"
            >
              {cImage.map((img, index) => (
                <SwiperSlide key={index} className="h-full swiper-slide">
                  <Image
                    priority={true}
                    
                    src={img.src}
                    alt={`image${index}`}
                    width={img.width}
                    height={img.height}
                    className="h-full w-full object-cover rounded-xl"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        <div className="w-full mt-5 text-[24px] font-semibold text-[#063333] text-center">
          Pre-Wedding Events
        </div>

        <div className="flex justify-center items-center gap-5 w-full mt-8">
          <button className="px-3 we-prev">
            <PrevBtnArrow />
          </button>
          <div className="flex gap-2 mt-1">
            <div className="we-pagination"></div>
          </div>
          <button className="px-3 we-next">
            <NextBtnArrow />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WeOffer;

export const PrevBtnArrow = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="29"
      height="16"
      viewBox="0 0 29 16"
      fill="none"
    >
      <path
        d="M0.292892 8.70711C-0.0976315 8.31658 -0.0976315 7.68342 0.292892 7.29289L6.65685 0.928932C7.04738 0.538408 7.68054 0.538408 8.07107 0.928932C8.46159 1.31946 8.46159 1.95262 8.07107 2.34315L2.41421 8L8.07107 13.6569C8.46159 14.0474 8.46159 14.6805 8.07107 15.0711C7.68054 15.4616 7.04738 15.4616 6.65685 15.0711L0.292892 8.70711ZM29 9H1V7H29V9Z"
        fill="#063333"
      />
    </svg>
  );
};

export const NextBtnArrow = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="29"
      height="16"
      viewBox="0 0 29 16"
      fill="none"
    >
      <path
        d="M28.7071 8.70711C29.0976 8.31658 29.0976 7.68342 28.7071 7.29289L22.3431 0.928932C21.9526 0.538408 21.3195 0.538408 20.9289 0.928932C20.5384 1.31946 20.5384 1.95262 20.9289 2.34315L26.5858 8L20.9289 13.6569C20.5384 14.0474 20.5384 14.6805 20.9289 15.0711C21.3195 15.4616 21.9526 15.4616 22.3431 15.0711L28.7071 8.70711ZM0 9H28V7H0V9Z"
        fill="#063333"
      />
    </svg>
  );
};
