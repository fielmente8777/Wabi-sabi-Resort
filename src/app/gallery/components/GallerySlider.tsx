"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";

import Image from "next/image";
import { Autoplay, Navigation } from "swiper/modules";
import { GalleryData2 } from "../page";

const GallerySlider: React.FC = () => {
  return (
    <div className="lg:hidden block gallery_slider">
      <Swiper
        spaceBetween={50}
        slidesPerView={1}
        navigation={true}
        autoplay={{
          delay: 4000,
        }}
        speed={1000}
        loop
        modules={[Autoplay, Navigation]}
        
        className="mySwiper"
      >
        {GalleryData2.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full aspect-[4/3.5]">
              <Image src={item.url} alt="image" fill className="object-cover" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default GallerySlider;
