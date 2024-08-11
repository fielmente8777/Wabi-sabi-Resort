"use client";

import { CustomerReviewsProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";

import { Autoplay, Navigation } from "swiper/modules";
import { BtnNext, BtnPrev } from "@/icons/icons";

function CustomerReviews({ title, items }: CustomerReviewsProps) {
  return (
    <section className="max-w-7xl mx-auto px-4">
      <Sectionheading title={title} />

      <div className="md:mt-10 mt-4">
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          loop={true}
          speed={1000}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Navigation]}
          navigation={{
            nextEl: ".button-next",
            prevEl: ".button-prev",
          }}
          // breakpoints={{
          //   1024: {
          //     slidesPerView: 4,
          //     spaceBetween: 10,
          //   },

          //   768: {
          //     slidesPerView: 2,
          //     spaceBetween: 10,
          //   },
          // }}
          className="w-full"
        >
          {items.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <div
                  className="flex flex-col gap-4 max-w-5xl mx-auto"
                  key={index}
                >
                  <p className="text-md text-primary text-center">
                    {item.subheading}
                  </p>

                  <h2 className="text-2xl font-bold text-primary text-center">
                    {item.heading}
                  </h2>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
        <div className="flex justify-center gap-3 lg:mt-10 mt-6">
          <button className="button-prev active:scale-50 hover:scale-110 transition duration-700 ease-in-out">
            <BtnPrev /> <span className="sr-only">buttun prev</span>
          </button>
          <button className="button-next active:scale-50 hover:scale-110 transition duration-700 ease-in-out">
            <BtnNext /> <span className="sr-only">button next</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default CustomerReviews;
