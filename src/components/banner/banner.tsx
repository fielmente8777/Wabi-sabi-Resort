"use client";
import Image from "next/image";
import React from "react";
import type { BannerProps } from "@/@types/types";
import SEOVideo from "./SEOVideo";
import Link from "next/link";
<<<<<<< HEAD
// import { motion } from "framer-motion";
// import ReactPlayer from "react-player/youtube";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

=======

>>>>>>> e151f6e7429c2a7c3b9de12ec62d5a124584ae3a
export default function Banner({
  title,
  image,
  video,
  embedVideo,
}: BannerProps) {
  const url = typeof video?.src === "string" ? video.src : undefined;

  return (
    <section className="max-w-[1600px] mx-auto">
      {image && (
        <div className="relative w-full lg:aspect-[4/1.67] aspect-[4/2.9] mt-4 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-black/20 before:z-10">
          <Image
            src={image?.src}
            alt={image?.alt}
            fill
            priority={true}
            className="object-cover"
          />
          {title && (
            <div className="absolute top-0 left-0 z-20 w-full h-full flex justify-center items-center">
              <div>
                <h2 className="text-white sm:text-6xl text-2xl font-bold uppercase drop-shadow-2xl drop-shadow-black">
                  {title}
                </h2>
              </div>
            </div>
          )}
        </div>
      )}

<<<<<<< HEAD
      {video && (
        <div className="relative w-full lg:aspect-[4/1.67] aspect-[4/2.9] mt-4 ">
          <ReactPlayer
            width={"100%"}
            height={"100%"}
            // className="w-[1030px] max-md:w-full h-[100%]"
            url={url}
            playing={true}
=======
      {embedVideo && (
        <div className={`relative w-full lg:aspect-[4/1.67] aspect-[4/2.9] ${embedVideo?.className ? embedVideo?.className : "mt-6"}`}>
          <SEOVideo
            src={embedVideo.src}
            title="riviera resort"
            autoPlay={true}
>>>>>>> e151f6e7429c2a7c3b9de12ec62d5a124584ae3a
            loop={true}
            controls={false}
            muted={true}
            poster={embedVideo.poster || " "}
          />
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="flex justify-center items-center w-full h-full">
              <Link
                href={embedVideo.link}
                target="_blank"
                className="text-white bg-transparent lg:text-base text-sm uppercase font-semibold border-2 border-white border-separate
            px-4 py-3 hover:bg-secondary hover:text-primary duration-700 active:scale-75 hover:scale-105 transition ease-in-out
            rounded-sm"
              >
                watch on youtube
              </Link>
            </div>
          </div>
        </div>
      )}
      {embedVideo && (
        <div className="relative w-full lg:aspect-[4/1.67] aspect-[4/2.9] mt-4">
          <SEOVideo
            src={embedVideo.src}
            title="riviera resort"
            autoPlay={true}
            loop={true}
            controls={false}
            muted={true}
          />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
            <div className="w-full h-full flex justify-center items-center">
              <Link
                href={embedVideo.hrefLink}
                target="_blank"
                className="text-white hover:text-primary hover:bg-secondary uppercase text-base hover:scale-90 duration-300 px-4 py-3 border-2 font-medium rounded-sm border-secondary hover:border-white overflow-hidden hover:border-[3px] shadow-inner"
              >
                watch on youtube
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
