"use client";
import Image from "next/image";
import React from "react";
import type { BannerProps } from "@/@types/types";
import SEOVideo from "./SEOVideo";
import Link from "next/link";
import LazyLoadedVideo from "./LazyLoadedVideo";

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

      {embedVideo && (
        <div className={`relative w-full lg:aspect-[4/1.67] aspect-[4/2.9] ${embedVideo?.className ? embedVideo?.className : "mt-6"}`}>
          <LazyLoadedVideo
            src={embedVideo.src}
            title="Wabi sabi resort"
            autoPlay={true}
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
    </section>
  );
}
