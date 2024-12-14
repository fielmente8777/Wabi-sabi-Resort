"use client";
import Image, { StaticImageData } from "next/image";
import { useState } from "react";
import FullScreenImageViewPopUP from "./FullScreenImageViewPopUP";
import Link from "next/link";

interface GridProps {
  gridPattern: string[];
  gDatas: string[] | StaticImageData[];
}

const Grid: React.FC<GridProps> = ({ gridPattern, gDatas }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState<
    string | StaticImageData | null
  >(null);

  const handleImageClick = (src: string | StaticImageData) => {
    setSelectedImage(src);
    setShowModal(true);
  };

  console.log(gDatas);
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
            onClick={() => handleImageClick(src)}
            src={src}
            alt="view"
            priority={true}
            // placeholder="blur"
            fill
            className={`w-full h-full cursor-pointer object-cover hover:scale-110 duration-1000 transition ease-linear`}
          />
        </div>
      ))}
      {showModal && selectedImage && (
        <FullScreenImageViewPopUP
          setShowModal={setShowModal}
          src={selectedImage}
          showModal={showModal}
        />
      )}
    </div>
  );
};

export default Grid;
