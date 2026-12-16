"use client";
import Image from "next/image";
import { useState } from "react";
import FullScreenImageViewPopUP from "./FullScreenImageViewPopUP";
import Link from "next/link";

interface GridProps {
  gridPattern: string[];
  gDatas: string[];
}

const Grid: React.FC<GridProps> = ({ gridPattern, gDatas }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="lg:grid grid-cols-5 auto-rows-[240px] grid-flow-row gap-[.55rem] hidden">
      {gDatas.map((src, index) => (
        <div
          key={index}
          className={`${
            gridPattern[index % gridPattern.length]
          } overflow-hidden hover:border-4 border-white hover:shadow-3xl shadow-2xl hover:-translate-y-1 hover:shadow-gray-600 duration-1000 transition ease-in-out relative aspect-auto`}
        >
          <Image
            onClick={() => setOpenIndex(index)}
            src={src}
            alt={`Wabi Sabi Resort photo ${index + 1}`}
            priority={index < 6}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className={`w-full h-full cursor-pointer object-cover hover:scale-110 duration-1000 transition ease-linear`}
          />
        </div>
      ))}
      {openIndex !== null && (
        <FullScreenImageViewPopUP
          images={gDatas}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
};

export default Grid;
