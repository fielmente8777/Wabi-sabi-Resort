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
  title: "A Brief History of Wabi-Sabi",
  subtitle:
    "A pleasant welcoming climate, undulating majestic mountains stretching to the horizon, misty mornings with foggy clouds rolling in, the faint sun, the chirping of splendid birds, colorful butterflies and insistent chatter of lovely creatures, the powerful throb of nature is the only clock you need here. Here’s a beautiful journey into the Nature’s wonderland – covered with green pastures and protected by huge mountains with about 500+ different species of plants and trees, Wabi-Sabi Resort lies in the amidst of Serene Igatpuri.",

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
