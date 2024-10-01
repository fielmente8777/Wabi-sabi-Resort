import Banner from "@/components/banner/banner";
import React from "react";
import Events from "../(home)/components/events";
import WeddingBackground from "../../../public/images/WeddingBackground_11zon.avif";
import FlowerImg from "../../../public/images/Flower_15_11zon.avif";
import Form from "../events/components/form";

import PreweddingEvents from "../../../public/images/1 1289507549_1_11zon.avif";
import WeddingEvents from "./components/wedding-events";
import Engagement from "../../../public/images/11 1_6_11zon.avif";
import Tilak from "../../../public/images/2 1160819414_4_11zon.avif";
import Haldi from "../../../public/images/22 1 (1)_8_11zon.avif";
import Mehandi from "../../../public/images/1 1289507551_3_11zon.avif";
import Sangeet from "../../../public/images/11 2_7_11zon.avif";
import Wedding from "../../../public/images/1 1289507550_2_11zon.avif";
import Reception from "../../../public/images/2 1160819415_5_11zon.avif";
import WeOffer from "./components/Weoffer";
import { BannerProps } from "@/@types/types";

const BannerData = {
  // title: "DESTINATION WEDDING",
  image: {
    src: WeddingBackground,
    alt: "event-bg-image",
  },
};

<<<<<<< HEAD
const BannerDataTwo: BannerProps = {
  embedVideo: {
    src: "https://eazotel-client-images.s3.ap-south-1.amazonaws.com/Wabi+Sabi+Resort.mp4",
    hrefLink: "https://www.youtube.com/watch?v=EE9igHLcJ0M",
=======
const BannerDataTwo = {
  embedVideo: {
    src: "https://eazotel-client-images.s3.ap-south-1.amazonaws.com/Wabi+Sabi+Resort.mp4",
    link: "https://www.youtube.com/watch?v=EE9igHLcJ0M",
    className:"rounded-sm overflow-hidden shadow-2xl",
>>>>>>> e151f6e7429c2a7c3b9de12ec62d5a124584ae3a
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
    href: "contact",
  },
  image: {
    src: FlowerImg,
    alt: "document",
  },
};

const WeddingCardData = {
  items: [
    {
      title: "Pre-Wedding Events",
      subtitle:
        "A pre-wedding is a private party that the bride and groom usually do the day before the wedding with the closest guests, the idea is that you stay with an intimate family and friends, or maybe just friends, it depends entirely on the idea that the couple has.",

      images: [
        {
          src: PreweddingEvents,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Engagement",
      subtitle:
        "Embark on your love story amidst the breathtaking landscapes of Wabi-Sabi Resort. Let the undulating mountains and serene surroundings set the stage for your enchanting engagement. Against this picturesque backdrop, declare your commitment surrounded by the beauty of nature. Our resort offers not just a venue but an immersive experience, ensuring your engagement is a magical affair that reflects the uniqueness of your love.",

      images: [
        {
          src: Engagement,
          alt: "document1",
        },
        {
          src: Engagement,
          alt: "document1",
        },
        {
          src: Engagement,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Tilak",
      subtitle:
        "Immerse yourself in the heart of tradition and love during the Tilak ceremony at Wabi-Sabi Resort. With the majestic mountains as your silent witnesses and the lush greenery as your audience, mark the beginning of a new chapter in the most sacred way. The tranquil ambiance and the genuine warmth of our surroundings add a unique touch, making your Tilak ceremony at the resort an intimate and memorable affair filled with blessings and joy.",

      images: [
        {
          src: Tilak,
          alt: "document1",
        },
        {
          src: Tilak,
          alt: "document1",
        },
        {
          src: Tilak,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Haldhi",
      subtitle:
        "Splash vibrant colors of joy against the canvas of Wabi-Sabi Resort during your Haldi ceremony. The lush greenery becomes the perfect backdrop for this lively and traditional pre-wedding ritual. As laughter and celebration fill the air, let the fragrant aromas of Haldi mix with the scents of nature, turning your Haldi ceremony into a lively and unforgettable experience filled with love, laughter, and blessings.",

      images: [
        {
          src: Haldi,
          alt: "document1",
        },
        {
          src: Haldi,
          alt: "document1",
        },
        {
          src: Haldi,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Mehendi",
      subtitle:
        "Dance beneath the stars and celebrate love during your Mehendi ceremony at Wabi-Sabi Resort. The infinity pool and landscaped gardens become the perfect stage for this cultural extravaganza. As the sun sets behind the mountains, the ambiance becomes magical, setting the tone for an evening filled with music, laughter, and the joyous anticipation of your union. Let the Mehendi ceremony be a reflection of the vibrant colors of your love story against the backdrop of nature’s beauty.",

      images: [
        {
          src: Mehandi,
          alt: "document1",
        },
        {
          src: Mehandi,
          alt: "document1",
        },
        {
          src: Mehandi,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Sangeet",
      subtitle:
        "Continue the celebration with a Sangeet night that echoes with the melodies of love and joy. Wabi-Sabi Resort provides a stunning setting for this cultural celebration, with the backdrop of majestic mountains and the twinkling stars above. Dance, sing, and revel in the festivities as you create memories that will last a lifetime. The Sangeet night at our resort becomes a symphony of love and celebration under the open sky.",

      images: [
        {
          src: Sangeet,
          alt: "document1",
        },
        {
          src: Sangeet,
          alt: "document1",
        },
        {
          src: Sangeet,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Wedding",
      subtitle:
        "Conclude your wedding festivities with a grand reception at Wabi-Sabi Resort, where elegance meets celebration. Whether indoors or under the open sky, our resort provides the perfect backdrop for a glamorous and joyous soirée. Bask in the love and cheers of your guests as you step into married life, with the enchanting embrace of Wabi-Sabi Resort marking the beginning of your happily ever after.",

      images: [
        {
          src: Wedding,
          alt: "document1",
        },
        {
          src: Wedding,
          alt: "document1",
        },
        {
          src: Wedding,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Reception",
      subtitle:
        "Conclude your wedding festivities with a grand reception at Wabi-Sabi Resort, where elegance meets celebration. Whether indoors or under the open sky, our resort provides the perfect backdrop for a glamorous and joyous soirée. Bask in the love and cheers of your guests as you step into married life, with the enchanting embrace of Wabi-Sabi Resort marking the beginning of your happily ever after.",

      images: [
        {
          src: Reception,
          alt: "document1",
        },
        {
          src: Reception,
          alt: "document1",
        },
        {
          src: Reception,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
  ],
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

      {/* <div className="md:py-12 py-6">
        <WeddingEvents {...WeddingCardData} />
      </div> */}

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
