"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";

import Image, { StaticImageData } from "next/image";
import { Autoplay, Navigation } from "swiper/modules";
import { useState } from "react";
import FullScreenImageViewPopUP from "./FullScreenImageViewPopUP";

const GallerySlider: React.FC<{ gDatas: string[] | StaticImageData[] }> = ({
  gDatas,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<
    string | StaticImageData | null
  >(null);

  const handleImageClick = (src: string | StaticImageData) => {
    setSelectedImage(src);
    setShowModal(true);
  };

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
        {gDatas.map((item: any, index: any) => (
          <SwiperSlide key={index}>
            <div className="relative w-full aspect-[4/3.5]">
              <Image
                priority={true}
                
                src={item}
                alt="image"
                fill
                className="object-cover"
                onClick={() => handleImageClick(item)}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {showModal && selectedImage && (
        <FullScreenImageViewPopUP
          setShowModal={setShowModal}
          src={selectedImage}
          showModal={showModal}
        />
      )}
    </div>
  );
};

export default GallerySlider;
