"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import React from "react";
import type { BannerProps } from "@/@types/types";
import SEOVideo from "./SEOVideo";
import Link from "next/link";
// import { motion } from "framer-motion";
// import ReactPlayer from "react-player/youtube";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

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
        <div className="relative w-full md:aspect-[3/1.5] aspect-[4/2.5] mt-4 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-black/20 before:z-10">
          <Image
            src={image?.src}
            alt={image?.alt}
            fill
            priority={true}
            className="object-cover"
          />
          {title && (
            <div className="absolute top-0 left-0 z-20 w-full h-full flex justify-center items-center bg-opacity-5 bg-slate-500">
              <div>
                <h2 className="text-white sm:text-6xl text-2xl font-bold uppercase drop-shadow-2xl drop-shadow-black">
                  {title}
                </h2>
              </div>
            </div>
          )}
        </div>
      )}

      {video && (
        <div className="relative w-full md:aspect-[3/1.5] aspect-[4/2.5] mt-4 ">
          <ReactPlayer
            width={"100%"}
            height={"100%"}
            // className="w-[1030px] max-md:w-full h-[100%]"
            url={url}
            playing={true}
            loop={true}
            controls={true}
            muted={true}
            autoplay={true}
          />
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
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="flex justify-center items-center w-full h-full">
              <Link
                href={embedVideo.link}
                target="_blank"
                className="text-white bg-transparent text-base uppercase font-semibold border-2 border-white border-separate
            px-4 py-3 hover:bg-secondary hover:text-primary duration-700 active:scale-75 hover:scale-105 transition ease-in-out
            rounded-sm"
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
