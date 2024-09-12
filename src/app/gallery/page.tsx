import React from "react";
import Banner from "@/components/banner/banner";
import GalleryBackground from "../../../public/images/GalleryBackground_19_11zon.avif";
// import { CircleLeftArrow, CircleRightArrow } from "@/icons/icons";
import Link from "next/link";
import GallerySlider from "./components/GallerySlider";
import { StaticImageData } from "next/image";
import Grid from "./components/Grid";

// out side view images

import outside01 from "../../../public/images/HomeBackground_20_11zon.avif";
import outside02 from "../../../public/images/_DSC7841 copy 2.avif";
import outside03 from "../../../public/images/06-Lawn 1.avif";
import outside04 from "../../../public/images/GalleryBackground_19_11zon.avif";
import outside05 from "../../../public/images/outsideview (2)_32_11zon.avif";
import outside07 from "../../../public/images/_DSC8359copy.avif";
import outside08 from "../../../public/images/_DSC7863 copy.avif";
import outside09 from "../../../public/images/wabisabi-aboutus.avif";
import outside10 from "../../../public/images/24 1.avif";
import outside11 from "../../../public/images/_DSC7883 copy.avif";
import outside12 from "../../../public/images/facade.avif";
import outside13 from "../../../public/images/07-Garden 1.avif";
import outside14 from "../../../public/images/Event_13_11zon.avif";
import outside15 from "../../../public/images/00-Cover-pool 1.avif";
import outside16 from "../../../public/images/gallery/7.avif";
import outside17 from "../../../public/images/outsideview.avif";
import outside18 from "../../../public/images/_DSC8052 copy.avif";
import outside19 from "../../../public/images/outside.avif";
import outside20 from "../../../public/images/_DSC8052 copy (1).avif";

// inside view images
import inside01 from "../../../public/images/_DSC7972 copy.avif";
import inside02 from "../../../public/images/activities (2).avif";
import inside03 from "../../../public/images/rest (2).avif";
import inside04 from "../../../public/images/Superior Suite bathroom 1.avif";
import inside05 from "../../../public/images/Premium Suite 1.avif";
import inside06 from "../../../public/images/yama/yama4.avif";
import inside07 from "../../../public/images/05-dining-area.avif";
import inside08 from "../../../public/images/_DSC8189 copy.avif";
import inside09 from "../../../public/images/_DSC7892 copy.avif";
import inside10 from "../../../public/images/_DSC8137 copy.avif";
import inside11 from "../../../public/images/_DSC8477 copy.avif";
import inside12 from "../../../public/images/_DSC8554 copy.avif";
import inside13 from "../../../public/images/_DSC7863 copy (1).avif";
import inside14 from "../../../public/images/tents/tents (2).avif";
import inside15 from "../../../public/images/pre/pre1_11zon.avif";
import inside16 from "../../../public/images/pre/pre2_11zon.avif";
import inside17 from "../../../public/images/_DSC7863 copy (2).avif";
import inside18 from "../../../public/images/tents/tents (1).avif";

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

const gDatas = [
  outside01,
  outside02,
  outside03,
  outside04,
  outside05,
  outside07,
  outside08,
  outside09,
  outside10,
  inside01,
  outside11,
  outside12,
  outside13,
  inside02,
  outside13,
  outside14,
  inside03,
  inside04,
  inside05,
  inside06,
  inside07,
  outside15,
  outside16,
  outside17,
  inside08,
  outside18,
  inside09,
  inside10,
  inside11,
  inside12,
  inside13,
  outside19,
  inside14,
  outside20,
  inside09,
  inside15,
  inside14,
  inside16,
  inside17,
  inside18,
];
function gallery() {
  return (
    <section>
      <div>
        <Banner {...BannerData} />
      </div>
      <div className="max-w-[1300px] mx-auto px-4 md:px-6 flex flex-col md:gap-16 gap-6 py-12">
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
