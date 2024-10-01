import Banner from "@/components/banner/banner";
import React from "react";
import Historyofwabisabi from "./components/historyofwabisabi";
import WabiSabi from "../../../public/images/wabisabi-aboutus.avif";
import AboutBackground from "../../../public/images/AboutBackground_9_11zon.avif";
import Makeroomforadventure from "../(home)/components/makeroomforadventure";
import Img from "../../../public/images/HomeBanner_21_11zon.avif";
import { Metadata } from "next";
import ReachUs from "./components/ReachUs";
import { AirIcon, RoadIcon, TrainIcon } from "@/icons/icons";
import { BannerProps } from "@/@types/types";

export const metadata: Metadata = {
  title: "About us - Wabi Sabi Resorts",
  description:
    "Wabi Sabi Resorts is the luxury resort near Mumbai Nashik Highway. Enjoy and thrill your life with us amazing experince with amazing view.",
};

const BannerData = {
  // title: "About Wabi-Sabi",
  image: {
    src: AboutBackground,
    alt: "event-bg-image",
  },
};

const BannerDataTwo: BannerProps = {
  embedVideo: {
    src: "https://eazotel-client-images.s3.ap-south-1.amazonaws.com/Wabi+Sabi+Resort.mp4",
<<<<<<< HEAD
    hrefLink: "https://www.youtube.com/watch?v=EE9igHLcJ0M",
=======
    link: "https://www.youtube.com/watch?v=EE9igHLcJ0M",
>>>>>>> e151f6e7429c2a7c3b9de12ec62d5a124584ae3a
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

const ReachUsData = {
  title: "How to reach us?",
  items: [
    {
      icon: <AirIcon />,
      title: "Air",
      description:
        "The nearest airport is Chhatrapati Shivaji International Airport in Mumbai, about 120 km away. From the airport, you can hire a taxi or take a bus to reach Igatpuri.",
    },

    {
      icon: <RoadIcon />,
      title: "Road",
      description:
        "Igatpuri is well-connected by road & can be easily reached by car from major cities like Mumbai (approx. 120 km) & Nashik (approx. 45 km). The drive offers scenic views & is a convenient option for travelers.",
    },

    {
      icon: <TrainIcon />,
      title: "Train",
      description:
        "Igatpuri has its own railway station, which is well-connected to Mumbai & other major cities. Regular trains run to & from Igatpuri, making it a comfortable and scenic journey.",
    },
  ],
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
      <div className="py-12 bg-[#FFFCF8] mb-14">
        <ReachUs {...ReachUsData} />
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
