import Banner from "@/components/banner/banner";
import React from "react";
import Historyofwabisabi from "./components/historyofwabisabi";
import WabiSabi from "../../../public/images/wabisabi-aboutus.jpg";
import AboutBackground from "../../../public/images/AboutBackground_9_11zon.png";
import Makeroomforadventure from "../(home)/components/makeroomforadventure";
import Img from "../../../public/images/HomeBanner.png";
import { Metadata } from "next";



export const metadata: Metadata = {
  title: "About us - Wabi Sabi Resorts",
  description: "Wabi Sabi Resorts is the luxury resort near Mumbai Nashik Highway. Enjoy and thrill your life with us amazing experince with amazing view.",
};

const BannerData = {
  title: "About Wabi-Sabi",
  image: {
    src: AboutBackground,
    alt: "event-bg-image",
  },
};

const BannerDataTwo = {
  video: {
    src: "https://www.youtube.com/watch?v=EE9igHLcJ0M",
    alt: "bg-image",
  },
};

const HistoryData = {
  title: "Who We Are: Your Gateway to Unforgettable Stays!",
  subtitle:
    "Welcome to Wabi-Sabi Resort, where every moment is crafted to create lasting memories. Nestled in the serene beauty of Igatpuri, our resort offers a tranquil escape surrounded by majestic mountains that stretch to the horizon. Enjoy misty mornings with fog rolling in, a gentle sun, and the melodious chirping of splendid birds. Discover colourful butterflies and the delightful chatter of nature's creatures, where the only clock you need is the rhythm of the natural world. Embark on a beautiful journey into nature's wonderland, featuring lush green pastures and towering mountains. Wabi-Sabi Resort is home to over 500 species of plants and trees, creating a haven of peace and natural beauty. Come and immerse yourself in the tranquil embrace of Igatpuri's stunning landscape at Wabi-Sabi Resort.",

  image: {
    src: WabiSabi,
    alt: "wabi-sabi-img",
  },
  paraone:
    "Elegant and exclusive, Wabi-Sabi Resort is set at a majestic height, featuring an infinity pool, landscaped garden, and breathtaking views, just 4.5 km from the Mumbai-Nashik Highway. Nestled in nature's lap, our resort combines modern luxury with renowned relaxation and quiet seclusion. Enjoy mesmerising, peaceful surroundings, ample amenities, and delectable dishes crafted by our celebrated chefs, ensuring your stay with us is truly joyful.There's no better way to experience the thrills and joys of Igatpuri than at Wabi-Sabi Resort. Indulge in our astonishing space and return feeling relaxed, happy, and re-energized!",

  paratwo:
    "There is no better way to experience thrills and joys of Igatpuri that with at Wabi-Sabi Resort. Allow yourself to indulge in the most astonishing space and go back relaxed, happy and energetic!",

  link: {
    label: "Book now",
    href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
  },
};

function page() {
  return (
    <section>
      <div>
        <Banner {...BannerData} />
      </div>

      <div className="py-12">
        <Historyofwabisabi {...HistoryData} />
      </div>

      <div className="max-w-[1600px] mx-auto">
        <Banner {...BannerDataTwo} />
      </div>

      <div className="py-12">
        <Makeroomforadventure />
      </div>
    </section>
  );
}

export default page;
