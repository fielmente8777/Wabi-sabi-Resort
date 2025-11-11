"use client";

import { EventsProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import Videocard from "@/components/Video/Videocard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import SwiperCarousel from "@/components/SwiperCarousel";

function Events({
  title,
  subtitle,
  para,
  description,
  image,
  link,
  items,
  activities,
  bgImg,
  video,
  images,
}: EventsProps) {
  interface VideocardProps {
    src: string;
    href: string;
    label: string;
    thumbnail: string;
  }
  const videoData: VideocardProps[] = [
    {
      src: "https://eazotel-client-webp-images.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Things-to-do-in-Nashik.mp4",
      href: "https://www.youtube.com/watch?v=7p0lmiou0Tg",
      label:
        "Things to do in Nashik | Wabi Sabi Resort - Igatpuri | Sula Vineyards | Sadhana Chulivarchi Misal",
      thumbnail:
        "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/youtube/1.png",
    },
    {
      src: "https://eazotel-client-webp-images.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/youtube.mp4",
      href: "https://www.youtube.com/watch?v=_7CwSEzi2wc",
      label:
        "Wabi Sabi Resort, Igatpuri (The best Resort). Full room Tour. Budget friendly Resort.",
      thumbnail:
        "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/youtube/2.png",
    },
    {
      src: "https://eazotel-client-webp-images.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Dayout.mp4",
      href: "https://www.youtube.com/watch?v=pMK-8iyaS8c",
      label:
        "Dayout || wabi sabi || resort || anniversary special || husband wife || couple || 5th anniversary",
      thumbnail:
        "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/youtube/3.png",
    },
    {
      src: "https://eazotel-client-webp-images.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/WeekendGetawayMumbai.mp4",
      href: "https://www.youtube.com/watch?v=HdKul1ViDLg",
      label:
        "Weekend Getaway near Mumbai | Wabi Sabi Resort | Luxury resorts | Igatpuri Villas | Kasara Ghat",
      thumbnail:
        "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/youtube/4.png",
    },
  ];

  return (
    <div className="">
      <div className="max-w-7xl px-4 mx-auto">
        <Sectionheading title={title} subtitle={subtitle} para={para} />
      </div>

      {image && (
        <div className="px-4 max-w-7xl mx-auto relative w-full md:aspect-[4/1.5] aspect-[4/2.5] md:mt-10 mt-6 overflow-hidden rounded-sm ">
          <Image
            src={image.src}
            alt={image.alt}
            priority={true}
            fill
            className="object-cover hover:scale-110 duration-500 rounded-sm"
          />
        </div>
      )}
      {images && (
        <SwiperCarousel
          className="max-w-7xl mx-auto w-full"
          data={images || []}
          slidesPerView={1}
          spaceBetween={0}
          modules={[Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          speed={3000}
          loop={true}
          renderSlide={(src) => (
            <div className="px-4  relative w-full md:aspect-[4/1.8] aspect-[4/2.5] md:mt-10 mt-6 overflow-hidden rounded-sm ">
              <Image
                src={src}
                alt={title || ""}
                priority={true}
                fill
                className="object-cover hover:scale-110 duration-500 rounded-sm"
              />
            </div>
          )}
        />
      )}

      <div className="max-w-7xl px-4 mx-auto">
        <p className="text-center text-md mt-6">{description}</p>
      </div>

      <div className="flex px-4 justify-center mt-6">
        <Link
          href={link.href}
          className="border border-primary bg-primary text-md px-8 py-2 text-white rounded-sm hover:bg-transparent hover:text-primary duration-300 active:scale-75 hover:scale-105"
        >
          {link.label}
        </Link>
      </div>

      {video && (
        <div className="md:pt-12 pt-6">
          <div className="max-w-7xl mx-auto max-md:px-5">
            <Sectionheading title={"Featured In"} />
            <div className="lg:mt-9 mt-6 max-md:hidden pb-8 grid grid-cols-4 gap-4">
              {videoData.map((item, index) => (
                <Videocard key={index} {...item} />
              ))}
            </div>
            <div className="lg:hidden pt-8">
              <Swiper
                slidesPerView={1}
                spaceBetween={0}
                navigation={true}
                // autoplay={{ delay: 3000, disableOnInteraction: false }}
                modules={[Autoplay, Navigation]}
                className="w-full h-full room_swiper"
              >
                {videoData.map((item, index) => (
                  <SwiperSlide key={index}>
                    <Videocard {...item} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="flex px-4 justify-center lg:mt-7 mt-6">
              <Link
                href="/contact"
                className="border border-primary bg-primary text-md px-8 py-2 text-white rounded-sm hover:bg-transparent hover:text-primary duration-300 active:scale-75 hover:scale-105"
              >
                GET IN TOUCH
              </Link>
            </div>
          </div>
        </div>
      )}

      {bgImg && (
        <div className="max-w-[1700px] mx-auto !px-0 mt-10 relative aspect-[17/9]">
          <Image
            src="https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/q+1.webp"
            priority={true}
            alt="bg"
            fill
            className="object-cover"
          />
        </div>
      )}
      {items && (
        <div className="max-w-7xl px-4 mx-auto grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-10 ">
          {items.map((item, index) => (
            <div key={index} className="w-full">
              <div className="w-full h-full relative aspect-square">
                <Image
                  priority={true}
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover rounded-sm w-full h-full"
                />
              </div>
            </div>
          ))}

          {activities && (
            <div className="bg-secondary p-4 md:p-8 rounded-sm">
              <div className="flex flex-col gap-4">
                <h2 className="text-3xl font-semibold text-primary">
                  {activities.title}
                </h2>

                <p className="text-md text-primary">{activities.subtitle}</p>

                <div className="flex">
                  <Link
                    href={activities.link.href}
                    className="border border-primary bg-primary text-md px-8 py-2 text-white rounded-sm hover:bg-transparent hover:text-primary duration-300 active:scale-75 hover:scale-105"
                  >
                    {activities.link.label}
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Events;
