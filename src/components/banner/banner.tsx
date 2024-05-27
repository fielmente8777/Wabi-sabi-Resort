"use client";

import Image from "next/image";
import React from "react";
import type { BannerProps } from "@/@types/types";
import { motion } from "framer-motion";
import { PlayIcon } from "@/icons/icons";
import ReactPlayer from 'react-player/youtube'

export default function Banner({ title, image, video }: BannerProps) {


  const url = typeof video?.src === 'string' ? video.src : undefined;

  return (
    <section className="max-w-[1600px] mx-auto">
      {image && (
        <div className="relative w-full md:aspect-[3/1.5] aspect-[4/2.5] mt-4 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-black/20 before:z-10">
          <Image
            src={image?.src}
            alt={image?.alt}
            fill
            className="object-cover"
          />
          {title && (
            <div className="absolute top-0 left-0 z-20 w-full h-full flex justify-center items-center">
              <div>
                <h2 className="text-white sm:text-6xl text-2xl font-bold uppercase">
                  {title.split("").map((item, index) => (
                    <motion.span
                      initial={{
                        y: -50,
                        opacity: 0,
                      }}
                      animate={{
                        y: 0,
                        opacity: 1,
                      }}
                      transition={{
                        delay: 0.1 * index,
                        duration: 0.5,
                      }}
                      key={index}
                    >
                      {item}
                    </motion.span>
                  ))}
                </h2>
              </div>
            </div>
          )}
        </div>
      )}

      {video && (
        <div className="relative w-full md:aspect-[3/1.5] aspect-[4/2.5] mt-4 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:z-10">

          <ReactPlayer
            width={"100%"}
            height={"100%"}
            // className="w-[1030px] max-md:w-full h-[100%]"
            url={url}
            playing={true}
            loop={true}
            controls={true}
            muted={true}
            Autoplay={true}
          />

          {/* <div className="absolute top-0 left-0 z-20 w-full h-full flex justify-center items-center">
            <PlayIcon />
          </div> */}
        </div>
      )}
    </section>
  );
}
