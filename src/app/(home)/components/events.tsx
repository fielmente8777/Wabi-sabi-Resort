"use client";

import { EventsProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import bgImage from "../../../../public/images/q 1.avif";
import Banner from "@/components/banner/banner";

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
}: EventsProps) {
  const BannerDataTwo = {
    embedVideo: {
      src: "https://eazotel-client-images.s3.ap-south-1.amazonaws.com/Things-to-do-in-Nashik.mp4",
      link: "https://www.youtube.com/watch?v=7p0lmiou0Tg",
    },
  };
  return (
    <div className="">
      <div className="max-w-7xl px-4 mx-auto">
        <Sectionheading title={title} subtitle={subtitle} para={para} />
      </div>

      <div className="px-4 max-w-7xl mx-auto relative w-full md:aspect-[4/1.5] aspect-[4/2.5] md:mt-10 mt-6 overflow-hidden rounded-sm ">
        <Image
          src={image.src}
          alt={image.alt}
          priority={true}
          fill
          className="object-cover hover:scale-110 duration-500 rounded-sm"
        />
      </div>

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
            <div className="lg:mt-9 mt-6">
              <Banner {...BannerDataTwo} />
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
            src={bgImage}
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
              <div className="w-full h-full">
                <Image
                  priority={true}
                  src={item.src}
                  alt={item.alt}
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
