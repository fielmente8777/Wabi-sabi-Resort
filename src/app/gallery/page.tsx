import React from "react";
// import Galler2 from "../../../public/images/galleryview (1).jpg";
import Galler1 from "../../../public/images/outsideViews.jpg";
import Galler2 from "../../../public/images/galleryview (2).jpg";
import Galler3 from "../../../public/images/outsideview.jpg";
import Galler4 from "../../../public/images/outside.jpg";

import HotelView1 from "../../../public/images/hotelViews.jpg";
import HotelView2 from "../../../public/images/deck.png";
import HotelView3 from "../../../public/images/HotelView (3)_24_11zon.png";
import HotelView4 from "../../../public/images/hotelview.jpg";

import Banner from "@/components/banner/banner";
import OutsideView1 from "../../../public/images/activities (1).jpg";
import OutsideView2 from "../../../public/images/outsideview (2)_32_11zon.png";
import OutsideView3 from "../../../public/images/activities (2).jpg";
import OutsideView4 from "../../../public/images/OutsideView4.jpg";

import Room1 from "../../../public/images/royal/royal (1).jpg";
import Room2 from "../../../public/images/tents/tents (3).png";
import Room3 from "../../../public/images/Sup/sup1_11zon.jpg";
import Room4 from "../../../public/images/yama/yama3_11zon.jpg";
import Room5 from "../../../public/images/pre/Room1_34_11zon.png";
import Room6 from "../../../public/images/royal/royal (2).jpg";
import Room7 from "../../../public/images/Sup/sup2_11zon.jpg";
import Room8 from "../../../public/images/pre/pre2_11zon.jpg";
import Room9 from "../../../public/images/yama/yama1_11zon.jpg";
import Room10 from "../../../public/images/royal/royal (3).jpg";
import Room11 from "../../../public/images/royal/royal (4).jpg";
import Room12 from "../../../public/images/royal/royal (5).jpg";

import rest1 from "../../../public/images/rest (1).jpg";
import rest2 from "../../../public/images/rest (2).jpg";
import rest3 from "../../../public/images/rest (3).jpg";
import rest4 from "../../../public/images/rest (4).jpg";

// import { motion } from "framer-motion";

import GalleryBackground from "../../../public/images/GalleryBackground_19_11zon.png";
import { CircleLeftArrow, CircleRightArrow, RightArrow } from "@/icons/icons";
import Link from "next/link";
import GallerySlider from "./components/GallerySlider";
import Image from "next/image";

const BannerData = {
  title: "OUR GALLERY",
  image: {
    src: GalleryBackground,
    alt: "event-bg-image",
  },
};

// const GalleryData = [
//   {
//     title: "Room Views",
//     images: [Room1, Room2, Room3, Room4, Room5, Room7, Room6, Room8, Room9, Room10, Room11, Room12,],
//   },

//   {
//     title: "Hotel Views",
//     images: [HotelView1, HotelView2, HotelView3, HotelView4],
//   },
//   {
//     title: "Exterior views",
//     images: [Galler2, Galler1, Galler3, Galler4],
//   },
//   {
//     title: "Restaurant Views",
//     images: [rest1, rest2, rest3, rest4],
//   },
//   {
//     title: "Activities Area",
//     images: [OutsideView1, OutsideView2, OutsideView3, OutsideView4],
//   },
//   {
//     title: "Nearby Areas",
//     images: [
//       "https://media-cdn.tripadvisor.com/media/photo-s/11/94/00/7d/vaitarna-dam.jpg",
//       "https://media-cdn.tripadvisor.com/media/photo-s/09/84/34/21/p-20150727-172844-largejpg.jpg",
//       "https://media-cdn.tripadvisor.com/media/photo-s/1f/60/02/d3/hi.jpg",
//       "https://media-cdn.tripadvisor.com/media/photo-s/11/d6/c1/40/complete-view-of-the.jpg"
//     ]
//   },

// ];

function gallery() {
  return (
    <section>
      <div>
        <Banner {...BannerData} />
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:gap-16 gap-6 py-12">
        {/* {GalleryData.map((item, index) => (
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
                  delay: 1000,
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
        {/* </div>
        ))} */}
        {/* desktop view */}
        <div className="lg:grid grid-cols-5 auto-rows-[224px] grid-flow-row gap-[.55rem] hidden">
          {GalleryData2.map((item, index) => (
            <div
              key={index}
              className={`${item.className} overflow-hidden hover:shadow-3xl shadow-2xl hover:-translate-y-1 hover:shadow-gray-600 duration-500 transition ease-in-out
                relative `}
            >
              <Image
                src={item.url}
                alt="view"
                fill
                className="w-full h-full object-cover hover:scale-110 duration-1000 transition ease-in-out"
              />
            </div>
          ))}
        </div>

        {/* mobile view */}

        <GallerySlider />
        <div className=" lg:flex justify-center items-center lg:-mt-10 hidden">
          <Link
            href="/"
            className="flex justify-center uppercase text-white text-base bg-primary w-max px-8 py-2 border border-primary hover:text-primary hover:bg-transparent duration-300 active:scale-75 hover:scale-105"
          >
            GO BACK TO HOME PAGE
          </Link>
        </div>
      </div>
    </section>
  );
}

export default gallery;

interface Gallery2Props {
  url: string;
  className?: string;
}

export const GalleryData2: Gallery2Props[] = [
  {
    url: "/images/gallery/1.png",
    className: "col-span-2 row-span-2",
  },
  {
    url: "/images/gallery/2.png",
    className: "col-span-1 row-span-2",
  },
  {
    url: "/images/gallery/3.png",
    className: "col-span-2 row-span-2",
  },
  {
    url: "/images/gallery/4.png",
    className: "col-span-3 row-span-3 -me-[5.3rem]",
  },
  {
    url: "/images/gallery/5.png",
    className: "col-span-2 row-span-2 ms-[5.3rem]",
  },
  {
    url: "/images/gallery/6.png",
    className: "col-span-2 row-span-1 ms-[5.3rem]",
  },
  {
    url: "/images/gallery/7.png",
    className: "col-span-2 row-span-2",
  },
  {
    url: "/images/gallery/8.png",
    className: "col-span-3 row-span-2",
  },
  {
    url: "/images/gallery/1.png",
    className: "col-span-2 row-span-2",
  },
  {
    url: "/images/gallery/2.png",
    className: "col-span-1 row-span-2",
  },
  {
    url: "/images/gallery/3.png",
    className: "col-span-2 row-span-2",
  },
  {
    url: "/images/gallery/4.png",
    className: "col-span-3 row-span-3 -me-[5.3rem]",
  },
  {
    url: "/images/gallery/5.png",
    className: "col-span-2 row-span-2 ms-[5.3rem]",
  },
  {
    url: "/images/gallery/6.png",
    className: "col-span-2 row-span-1 ms-[5.3rem]",
  },
  {
    url: "/images/gallery/7.png",
    className: "col-span-2 row-span-2",
  },
  {
    url: "/images/gallery/8.png",
    className: "col-span-3 row-span-2",
  },
  {
    url: "/images/gallery/1.png",
    className: "col-span-2 row-span-2",
  },
  {
    url: "/images/gallery/2.png",
    className: "col-span-1 row-span-2",
  },
  {
    url: "/images/gallery/3.png",
    className: "col-span-2 row-span-2",
  },
  {
    url: "/images/gallery/4.png",
    className: "col-span-3 row-span-3 -me-[5.3rem]",
  },
  {
    url: "/images/gallery/5.png",
    className: "col-span-2 row-span-2 ms-[5.3rem]",
  },
  {
    url: "/images/gallery/6.png",
    className: "col-span-2 row-span-1 ms-[5.3rem]",
  },
  {
    url: "/images/gallery/7.png",
    className: "col-span-2 row-span-2",
  },
  {
    url: "/images/gallery/8.png",
    className: "col-span-3 row-span-2",
  },
];
