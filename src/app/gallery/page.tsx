import React from "react";
import Banner from "@/components/banner/banner";
// import { CircleLeftArrow, CircleRightArrow } from "@/icons/icons";
import Link from "next/link";
import GallerySlider from "./components/GallerySlider";
import Grid from "./components/Grid";

const BannerData = {
  title: "OUR GALLERY",
  image: {
    src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/outsideview.webp",
    alt: "Wabi Sabi Resort, Igatpuri",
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

const allImages = [

  "/1.jpg",
  "/3.jpg",
  "/_DSC8137.jpg",
  "/5.jpg",
  "/6.jpg",
  "/7.jpg",
  "/_DSC8157.jpg",
  "/9.jpg",
  "/10.jpg",
  "/11.jpg",
  "/12.jpg",
  "/IMG-20251111-WA0011.jpg",
  "/IMG-20251111-WA0006.jpg",
  "/IMG-20251111-WA0007.jpg",
  "/IMG-20251111-WA0008.jpg",
  "/IMG-20251111-WA0010.jpg",
  "/IMG-20251111-WA0012.jpg",
  "/IMG-20251111-WA0013.jpg",

  "/14.jpg",
  "/15.jpg",

  "/19.jpg",
  "/20.jpg",
  "/21.jpg",
  "/22.jpg",
  "/23.jpg",
  "/24.jpg",
  "/25.jpg",
  "/26.jpg",
  "/27.jpg",
  "/28.jpg",
  "/29.jpg",
  "/accomodation/5.jpg",
  "/room/bg.jpg",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Event_13_11zon.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/rest+(2).webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Superior+Suite+bathroom+1.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Premium+Suite+1.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/yama/yama4.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/05-dining-area.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/00-Cover-pool+1.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/gallery/7.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/outsideview.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC8189+copy.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC8052+copy.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC7892+copy.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC8137+copy.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC8477+copy.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC8554+copy.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC7863+copy+(1).webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/outside.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/tents/tents+(2).webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC8052+copy+(1).webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC7892+copy.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/pre/pre1_11zon.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/tents/tents+(2).webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/pre/pre2_11zon.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC7863+copy+(2).webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/tents/tents+(1).webp",
  // "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251111-WA0014.webp",
  // "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251111-WA0018.webp",
  // "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251111-WA0019.webp",
  // "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251111-WA0020.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0019.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0021.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0024.webp",
  // "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0025.webp",
  // "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0026.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0028.webp",
  // "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0030.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0031.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0036.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0042.webp",
  "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/wab-sabi-new-images/IMG-20251113-WA0044.webp",
];

// Each photo once, in the order listed.
const gDatas = Array.from(new Set(allImages));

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
