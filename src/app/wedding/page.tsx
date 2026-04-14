import Banner from "@/components/banner/banner";
import React from "react";
import Events from "../(home)/components/events";
import WeddingBackground from "../../../public/images/WeddingBackground_11zon.webp";
import FlowerImg from "../../../public/images/Flower_15_11zon.webp";
import Form from "../events/components/form";

import WeOffer from "./components/Weoffer";

const BannerData = {
  // title: "DESTINATION WEDDING",
  image: {
    src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/WeddingBackground_11zon.webp",
    alt: "event-bg-image",
  },
};

const BannerDataTwo = {
  embedVideo: {
    src: "https://eazotel-client-webp-images.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/WabiSabiResort.mp4",
    link: "https://www.youtube.com/watch?v=EE9igHLcJ0M",
    className:"rounded-sm overflow-hidden shadow-2xl",
  },
};

const EventsData = {
  title: "Weddings at the Wabi Sabi Resort",
  subtitle:
    "Let Sahyadri Mountains be the backdrop of your wedding stage. It is nothing less than a fairy-tale wedding!",
  para: "We at Wabi Sabi take special care to make your fairy-tale wedding day the most memorable day of your life. We have become an amazing destination wedding venue for those who are in love with nature, the forest, mountains and want to incorporate these special elements on their big day! We at Wabi Sabi take full responsibility of managing the event, personalising and customising every aspect as per your dreams and wishes so that you can simply sit back and enjoy the wedding.",
  description:
    "Nestled in the heart of Shayadri Mountains, this place is a heaven for a destination wedding. Creating an ambiance of an inspirational, romantic and spiritual setting, Wabi Sabi has a plethora of rooms to make your guests feel warm and comfortable.",
  link: {
    label: "Get in touch",
    href: "/contact",
  },
  image: {
    src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Flower_15_11zon.webp",
    alt: "document",
  },
};


function page() {
  return (
    <section>
      <div>
        <Banner {...BannerData} />
      </div>

      <div className="md:py-12 py-6">
        <Events {...EventsData} />
      </div>

      <div className="md:py-12 py-6">
        <WeOffer />
      </div>
      <div className="md:py-12 py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <Banner {...BannerDataTwo} />
        </div>
      </div>
      <div className="md:py-12 py-6 px-4">
        <Form />
      </div>
    </section>
  );
}

export default page;
