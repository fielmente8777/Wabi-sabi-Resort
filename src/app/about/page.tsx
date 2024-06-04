import Banner from "@/components/banner/banner";
import React from "react";
import Historyofwabisabi from "./components/historyofwabisabi";
import WabiSabi from "../../../public/images/wabisabi-aboutus.png";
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
    "Elegant, exclusive and in its essence, set at a majestic height with infinity pool, landscape garden and breath-taking views, Wabi-Sabi resort is just 4.5kms from Mumbai-Nashik Highway. The Idyllic location into the laps of nature combining modern luxury is renowned for its relaxation and quite seclusion. The mesmerising peaceful surroundings with comfort, ample of amenities and the delectable dishes created by our celebrated chefs and serve to make your stay with us joyful.",

  paratwo:
    "There is no better way to experience thrills and joys of Igatpuri that with at Wabi-Sabi Resort. Allow yourself to indulge in the most astonishing space and go back relaxed, happy and energetic!",

  link: {
    label: "Book now",
    href: "/",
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
