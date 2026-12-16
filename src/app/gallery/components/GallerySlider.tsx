"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";

import Image from "next/image";
import { Autoplay, Navigation } from "swiper/modules";
import { useState } from "react";
import FullScreenImageViewPopUP from "./FullScreenImageViewPopUP";

const GallerySlider: React.FC<{ gDatas: string[] }> = ({ gDatas }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
        {gDatas.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full aspect-[4/3.5]">
              <Image
                priority={index < 2}
                src={item}
                alt={`Wabi Sabi Resort photo ${index + 1}`}
                fill
                sizes="100vw"
                className="object-cover cursor-pointer"
                onClick={() => setOpenIndex(index)}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {openIndex !== null && (
        <FullScreenImageViewPopUP
          images={gDatas}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
};

export default GallerySlider;
