"use client";
import dynamic from "next/dynamic";
import Image from "next/image";

const LazyLoadedVideo = dynamic(() => import("./SEOVideo"), {
  loading: () => (
    <Image
      src="https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/_DSC7972+copy.webp"
      alt="banner"
      fill
      className="object-cover"
    />
  ),
});

export default LazyLoadedVideo;