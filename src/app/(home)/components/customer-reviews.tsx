"use client";

import { CustomerReviewsProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";

import { Autoplay } from "swiper/modules";

function CustomerReviews({ title, items }: CustomerReviewsProps) {
  return (
    <section className="max-w-7xl mx-auto px-4">
      <Sectionheading title={title} />

      <div className="md:mt-10 mt-4">
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          loop={true}
          speed={900}
          autoplay={{
            delay: 4000,
          }}
          modules={[Autoplay]}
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
      </div>
    </section>
  );
}

export default CustomerReviews;
