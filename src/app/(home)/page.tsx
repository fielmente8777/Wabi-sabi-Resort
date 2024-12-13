import Banner from "@/components/banner/banner";
import Aboutus from "./components/aboutus";
import Roomsandaccomodation from "./components/roomsandaccomodation";
import RoomCardHome from "./components/RoomCardHome"
// import Room2 from "../../../public/images/Room2_35_11zon.avif";
import HomeBackground from "../../../public/images/HomeBackground.avif";
import Flower from "../../../public/images/Flower_15_11zon.avif";
import Nearby1 from "../../../public/images/nearby4_30_11zon.avif";
import Nearby2 from "../../../public/images/nearby3_29_11zon.avif";
import Nearby3 from "../../../public/images/nearby2_28_11zon.avif";
import Nearby4 from "../../../public/images/nearby1_27_11zon.avif";

// sup
import Pre0 from "../../../public/images/pre/Room1_34_11zon.avif";
import Pre1 from "../../../public/images/pre/pre1_11zon.avif";
import Pre2 from "../../../public/images/pre/pre2_11zon.avif";
// import Pre3 from "../../../public/images/pre/pre3_11zon.avif"

// pre
import Sup1 from "../../../public/images/Sup/sup1_11zon.avif";
import Sup2 from "../../../public/images/Sup/sup2_11zon.avif";
import Sup3 from "../../../public/images/Sup/sup3_11zon.avif";

// king
import King1 from "../../../public/images/king/king (1)_11zon.avif";
import King2 from "../../../public/images/king/king (2)_11zon.avif";
import King3 from "../../../public/images/king/king (3)_11zon.avif";

import Activities1 from "../../../public/images/activiteis (1)_10_11zon.avif";
import Activities2 from "../../../public/images/activiteis (2)_11_11zon.avif";
import Yama3 from "../../../public/images/yama/yama3_11zon.avif";

import tents1 from "../../../public/images/tents/tents (1).avif";
import Royal1 from "../../../public/images/royal/royal (1).avif";

import {
  BedService,
  CentralizedAC,
  Closet,
  EnsuiteBathroom,
  HairDryer,
  LandlineTelephone,
  LEDTelevision,
  LoungeChair,
  TeaKettle,
  WaterBottles,
} from "@/icons/icons";
import Events from "./components/events";
import Nearby from "./components/nearby";
import Makeroomforadventure from "./components/makeroomforadventure";
import Checkinout from "./components/check-in-out";

import AboutImg from "../../../public/images/deck.avif";
import CustomerReviews from "./components/customer-reviews";
import OurPartners from "./components/OurPartners";
import { BannerProps } from "@/@types/types";

const BannerData: BannerProps = {
  // title: "EVENTS",
  embedVideo: {
    src: "https://eazotel-client-images.s3.ap-south-1.amazonaws.com/Wabi+Sabi+Resort.mp4",
    link: "https://www.youtube.com/watch?v=7p0lmiou0Tg",
    poster: "images/HomeBackground.avif",
  },
};

const AboutData = {
  title: "Creating Happy and Everlasting Experiences!",
  subtitle:
    "A pleasant welcoming climate, undulating majestic mountains stretching to the horizon, misty mornings with foggy clouds rolling in, the faint sun, the chirping of splendid birds, colourful butterflies and insistent chatter of lovely creatures, the powerful throb of nature is the only clock you need here. Here’s a beautiful journey into the Nature’s wonderland – covered with green pastures and protected by huge mountains with about 500+ different species of plants and trees, Wabi-Sabi Resort lies in the amidst of Serene Igatpuri!",
  link: {
    label: "ABOUT US",
    href: "/about",
  },
  images: [
    {
      src: AboutImg,
      alt: "about-img",
    },
  ],
};





const RoomsAccomodationData = {
  title: "Accomodation",
  subtitle:
    "Wabi-Sabi features 45 accommodations, including tents and private villas, each offering breathtaking views of the landscaped gardens, mountains, and the dam. Experience the tranquillity of nature in luxurious comfort, with well-designed, air-conditioned suites that include modern amenities and plush king-size beds for a truly relaxing stay.",

  items: [
    {
      title: "King Room",
      src: King1,
      linkto: "/rooms"
    },
    {
      title: "Royal Suite",
      src: Royal1,
      linkto: "/rooms"
    },
    {
      title: "Premium Suite",
      src: Sup3,
      linkto: "/rooms"
    },
    {
      title: "Superior Suite",
      src: Pre1,
      linkto: "/rooms"
    },
    {
      title: "Swiss AC Tents",
      src: tents1,
      linkto: "/rooms"
    },
    {
      title: "Yama Villa",
      src: Yama3,
      linkto: "/rooms"
    },
  ],
  button: true,
};

const EventsData = {
  title: "Celebrations",
  subtitle:
    "The most important day of your life needs to be the best! Be it a birthday party or any traditional event, witness a heavenly experience at Wabi-Sabi. While planning an event, convenience is the first thing that comes to mind. Wabi-Sabi is nestled at a location that is close to Mumbai and Nashik, with good connectivity to the resort.",
  description:
    "Host your fun-filled event with fully customised arrangements. Our venue comfortably accommodates up to 75 guests, ensuring flawless hospitality to make your occasion an unforgettable memory.",
  link: {
    label: "Explore",
    href: "/events",
  },
  image: {
    src: Flower,
    alt: "document",
  },

  activities: {
    title: "Activities",
    subtitle:
      "At Wabi-Sabi, we offer a diverse range of activities designed to suit all ages and interests. Enjoy roller skating along our scenic pathways, explore the beautiful surroundings with guided nature walks, or engage in outdoor games on our expansive lawns. Participate in creative workshops such as painting, crafting, and photography, or relax with wellness programs including yoga sessions and guided meditation. Discover the perfect activity to make your visit unforgettable.",
    link: {
      label: "Book Now",
      href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
    },
  },

  items: [
    {
      src: Activities1,
      alt: "document",
    },
    {
      src: Activities2,
      alt: "document",
    },
  ],
};

const NearByData = {
  title: "Explore nearby attractions",
  items: [
    {
      title: "Vaitarna Dam",
      image: {
        src: "/images/Vaitarna_Dam.webp",
        alt: "document",
      },
    },
    {
      title: "Brahmagiri Hill",
      image: {
        src: "/images/Brahmagiri_Hill.webp",
        alt: "document",
      },
    },
    {
      title: "Durga Bhandar",
      image: {
        src: "/images/Durga_Bhandar.webp",
        alt: "document",
      },
    },
    {
      title: "Pandav Leni",
      image: {
        src: "/images/Pandav_Leni.webp",
        alt: "document",
      },
    },
    {
      title: "Vaitarna Dam",
      image: {
        src: "/images/Vaitarna_Dam.webp",
        alt: "document",
      },
    },
    {
      title: "Brahmagiri Hill",
      image: {
        src: "/images/Brahmagiri_Hill.webp",
        alt: "document",
      },
    },
    {
      title: "Durga Bhandar",
      image: {
        src: "/images/Durga_Bhandar.webp",
        alt: "document",
      },
    },
    {
      title: "Pandav Leni",
      image: {
        src: "/images/Pandav_Leni.webp",
        alt: "document",
      },
    },
  ],
};

const CustomerReviewsData = {
  title: "Customer Reviews",
  items: [
    {
      heading: "Prabhavi G",
      subheading:
        "This is one of the very few places in Maharashtra that i have found so peaceful and surreal! The construction of this place is marvellous. Clean room, friendly staff, awesome food, infinity pool, PET FRIENDLY Resort what more can i ask for!!!",
    },
    {
      heading: "tina t",
      subheading:
        "My recent stay at Wabi Sabi Resort in Igatpuri was absolutely delightful. From the warm hospitality to the stunning surroundings, every aspect of my experience exceeded expectations.The accommodations were cozy and stylish, offering breathtaking views of the surrounding mountains. The resort's commitment to sustainability was evident in every detail, from eco-friendly practices to locally sourced cuisine.h.",
    },
    {
      heading: "Amit Rana",
      subheading:
        "Having amazing stay with family at Wabi Sabi.. Good to have place like this which not only keeps you away from city noise and pollution but you can experience a very peaceful and memorable stay.",
    },
  ],
};

export default function Home() {
  return (
    <main>
      <div className="max-w-[1600px] mx-auto">
        <Banner {...BannerData} />
      </div>

      {/* <div className="md:py-12 py-6 px-4">
        <Checkinout />
      </div> */}

      <div className="md:py-12 py-4">
        <Aboutus {...AboutData} />
      </div>

      <div className="md:py-12 py-6">
        {/* <RoomCardHome /> */}
        <Roomsandaccomodation {...RoomsAccomodationData} />
      </div>

      <div className="md:py-12 py-6">
        <Events {...EventsData} bgImg={true} video={true} />
      </div>

      <div className="md:py-12 py-6">
        <Nearby {...NearByData} />
      </div>

      <div className="md:py-12 py-6 bg-[#FFFCF8]">
        <CustomerReviews {...CustomerReviewsData} />
      </div>

      <div className="md:py-12 py-6">
        <OurPartners />
      </div>
      <div className="md:py-12 py-6 px-4">
        <Makeroomforadventure />
      </div>
    </main>
  );
}
