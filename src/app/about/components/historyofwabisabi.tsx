import { HistoryProps } from "@/@types/types";
import Sectionheading from "@/components/sectionheading/sectionheading";
import { link } from "fs";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function Historyofwabisabi({
  title,
  subtitle,
  image,
  paraone,
  paratwo,
  link,
}: HistoryProps) {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <Sectionheading title={title} subtitle={subtitle} />

      <div className="relative w-full aspect-[4/2.5] mt-6 overflow-hidden rounded-sm ">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={true}
          
          className="object-cover hover:scale-110 duration-500"
        />
      </div>

      <div className="flex flex-col gap-5 mt-4">
        {paraone && <p className="text-center">{paraone}</p>}
        {paratwo && <p className="text-center">{paratwo}</p>}
      </div>

      <div className="flex justify-center mt-10 ">
        <Link
          href={link.href}
          className="border border-primary bg-primary text-md px-8 py-2 text-white rounded-sm hover:bg-transparent hover:text-primary duration-300 active:scale-75 hover:scale-105 uppercase"
        >
          {link.label}
        </Link>
      </div>
    </div>
  );
}

export default Historyofwabisabi;
