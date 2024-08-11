import React from "react";
import Galler1 from "../../../public/images/outsideViews.avif";
import Galler2 from "../../../public/images/galleryview (2).avif";
import Galler3 from "../../../public/images/outsideview.avif";
import Galler4 from "../../../public/images/outside.avif";

import HotelView1 from "../../../public/images/hotelViews.avif";
import HotelView2 from "../../../public/images/deck.avif";
import HotelView3 from "../../../public/images/HotelView (3)_24_11zon.avif";
import HotelView4 from "../../../public/images/hotelview.avif";

import Banner from "@/components/banner/banner";
import OutsideView1 from "../../../public/images/activities (1).avif";
import OutsideView2 from "../../../public/images/outsideview (2)_32_11zon.avif";
import OutsideView3 from "../../../public/images/activities (2).avif";
import OutsideView4 from "../../../public/images/OutsideView4.avif";

import Room1 from "../../../public/images/royal/royal (1).avif";
import Room2 from "../../../public/images/tents/tents (3).avif";
import Room3 from "../../../public/images/Sup/sup1_11zon.avif";
import Room4 from "../../../public/images/yama/yama3_11zon.avif";
import Room5 from "../../../public/images/pre/Room1_34_11zon.avif";
import Room6 from "../../../public/images/royal/royal (2).avif";
import Room7 from "../../../public/images/Sup/sup2_11zon.avif";
import Room8 from "../../../public/images/pre/pre2_11zon.avif";
import Room9 from "../../../public/images/yama/yama1_11zon.avif";
import Room10 from "../../../public/images/royal/royal (3).avif";
import Room11 from "../../../public/images/royal/royal (4).avif";
import Room12 from "../../../public/images/royal/royal (5).avif";

import rest1 from "../../../public/images/rest (1).avif";
import rest2 from "../../../public/images/rest (2).avif";
import rest3 from "../../../public/images/rest (3).avif";
import rest4 from "../../../public/images/rest (4).avif";

import GalleryBackground from "../../../public/images/GalleryBackground_19_11zon.avif";
// import { CircleLeftArrow, CircleRightArrow } from "@/icons/icons";
import Link from "next/link";
import GallerySlider from "./components/GallerySlider";
import { StaticImageData } from "next/image";
import Grid from "./components/Grid";

const BannerData = {
  title: "OUR GALLERY",
  image: {
    src: GalleryBackground,
    alt: "event-bg-image",
  },
};

const gridPattern = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-2",
  "col-span-2 row-span-2",
  "col-span-3 row-span-3 -me-[5.3rem]",
  "col-span-2 row-span-2 ms-[5.3rem]",
  "col-span-2 row-span-1 ms-[5.3rem]",
  "col-span-2 row-span-2",
  "col-span-3 row-span-2",
];

const gDatas: string[] | StaticImageData[] = [
  Galler1,
  Galler2,
  Galler3,
  Galler4,
  OutsideView1,
  OutsideView2,
  OutsideView3,
  OutsideView4,
  Room1,
  Room2,
  Room3,
  Room4,
  Room5,
  Room6,
  Room7,
  Room8,
  Room9,
  Room10,
  Room11,
  Room12,
  rest1,
  rest2,
  rest3,
  rest4,
];

function gallery() {
  return (
    <section>
      <div>
        <Banner {...BannerData} />
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:gap-16 gap-6 py-12">
        {/* desktop view */}
        <Grid gridPattern={gridPattern} gDatas={gDatas} />
        {/* mobile view */}
        <GallerySlider gDatas={gDatas} />
        <div className="lg:flex justify-center items-center lg:-mt-10 hidden">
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
