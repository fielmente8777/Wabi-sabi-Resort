import Banner from "@/components/banner/banner";
import Aboutus from "./components/aboutus";
import Roomsandaccomodation from "./components/roomsandaccomodation";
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

const BannerData = {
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
      subtitle:
        "Escape to luxury in our King Rooms at Wabi-Sabi Resort. Experience unparalleled comfort and sophistication with lavish furnishings, an ensuite bathroom, and a private balcony offering stunning views. Indulge in relaxation at every moment of your stay with us.",
      accomodation: [
        {
          icon: <BedService />,
          isTrue: true,
          label: "King Size Bed",
        },
        {
          icon: <LEDTelevision />,
          isTrue: true,
          label: "LED Television",
        },
        {
          icon: <CentralizedAC />,
          isTrue: true,
          label: "AC",
        },
        {
          icon: <TeaKettle />,
          isTrue: true,
          label: "Tea Kettle",
        },
        {
          icon: <Closet />,
          isTrue: true,
          label: "Closet",
        },
        {
          icon: <LoungeChair />,
          isTrue: true,
          label: "Lounge Chair",
        },
        {
          icon: <WaterBottles />,
          isTrue: true,
          label: "1/2 Ltr 2 Water Bottles",
        },
        {
          icon: <HairDryer />,
          isTrue: true,
          label: "Hair Dryer",
        },
        {
          icon: <LandlineTelephone />,
          isTrue: true,
          label: "Landline Telephone",
        },
        {
          icon: <EnsuiteBathroom />,
          isTrue: true,
          label: "Ensuite Bathroom",
        },
      ],
      images: [
        {
          src: King1,
          alt: "document1",
        },
        {
          src: King2,
          alt: "document1",
        },
        {
          src: King3,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    // {
    //   title: "Premium Suite",
    //   subtitle:
    //     "Take a splash into the infinity pool right as you walk out of your room. Premium Suites have spacious living and bedroom space with full height glass windows and doors and three- side nature view. These suites have custom-made furniture, created for total comfort, handpicked flooring and matte finished sanitaryware that makes the entire space opulently cozy styling them for a delightful experience.",
    //   accomodation: [
    //     {
    //       icon: <BedService />,
    //       isTrue: true,
    //       label: "King Size Bed",
    //     },
    //     {
    //       icon: <LEDTelevision />,
    //       isTrue: true,
    //       label: "LED Television",
    //     },
    //     {
    //       icon: <CentralizedAC />,
    //       isTrue: true,
    //       label: "AC",
    //     },
    //     {
    //       icon: <TeaKettle />,
    //       isTrue: true,
    //       label: "Tea Kettle",
    //     },
    //     {
    //       icon: <Closet />,
    //       isTrue: true,
    //       label: "Closet",
    //     },
    //     {
    //       icon: <LoungeChair />,
    //       isTrue: true,
    //       label: "Lounge Chair",
    //     },
    //     {
    //       icon: <WaterBottles />,
    //       isTrue: true,
    //       label: "1/2 Ltr 2 Water Bottles",
    //     },
    //     {
    //       icon: <HairDryer />,
    //       isTrue: true,
    //       label: "Hair Dryer",
    //     },
    //     {
    //       icon: <LandlineTelephone />,
    //       isTrue: true,
    //       label: "Landline Telephone",
    //     },
    //     {
    //       icon: <EnsuiteBathroom />,
    //       isTrue: true,
    //       label: "Ensuite Bathroom",
    //     },
    //   ],
    //   images: [
    //     {
    //       src: Sup3,
    //       alt: "document1",
    //     },
    //     {
    //       src: Sup2,
    //       alt: "document1",
    //     },
    //     {
    //       src: Sup1,
    //       alt: "document1",
    //     },
    //   ],

    //   link: {
    //     label: "Book now",
    //     href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
    //   },
    // },
    // {
    //   title: "Superior Suite",
    //   subtitle:
    //     "Uplifted from the ground level, with a pleasing view throughout, Superior Suites have great sit-out area with fully airconditioned bedroom and humungous private balcony that are designed to provide an excellent view of the dam and magnificent scenery of the nature around. Luxury and lifestyle are defined differently here.",
    //   accomodation: [
    //     {
    //       icon: <FoodService />,
    //       isTrue: true,
    //     },
    //     {
    //       icon: <BedService />,
    //       isTrue: true,
    //     },
    //     {
    //       icon: <Verified />,
    //       isTrue: true,
    //     },
    //     {
    //       icon: <Lotus />,
    //       isTrue: true,
    //     },
    //     {
    //       icon: <Cup />,
    //       isTrue: true,
    //     },
    //     {
    //       icon: <Wifi />,
    //       isTrue: true,
    //     },
    //     {
    //       icon: <Heater />,
    //       isTrue: true,
    //     },
    //     {
    //       icon: <PlateWithSpoon />,
    //       isTrue: true,
    //     },
    //     {
    //       icon: <Cloth />,
    //       isTrue: true,
    //     },
    //   ],
    //   images: [
    //     {
    //       src: Pre0,
    //       alt: "document1",
    //     },
    //     {
    //       src: Pre1,
    //       alt: "document1",
    //     },
    //     {
    //       src: Pre2,
    //       alt: "document1",
    //     },
    //     // {
    //     //   src: Pre3,
    //     //   alt: "document1",
    //     // },
    //   ],

    //   link: {
    //     label: "Book now",
    //     href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
    //   },
    // },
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
        src: "data:image/jpeg;base64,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",
        alt: "document",
      },
    },
    {
      title: "Brahmagiri Hill",
      image: {
        src: "https://media-cdn.tripadvisor.com/media/photo-s/09/84/34/21/p-20150727-172844-largejpg.jpg",
        alt: "document",
      },
    },
    {
      title: "Durga Bhandar",
      image: {
        src: "https://media-cdn.tripadvisor.com/media/photo-s/1f/60/02/d3/hi.jpg",
        alt: "document",
      },
    },
    {
      title: "Pandav Leni",
      image: {
        src: "https://media-cdn.tripadvisor.com/media/photo-s/11/d6/c1/40/complete-view-of-the.jpg",
        alt: "document",
      },
    },
    {
      title: "Vaitarna Dam",
      image: {
        src: "data:image/jpeg;base64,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",
        alt: "document",
      },
    },
    {
      title: "Brahmagiri Hill",
      image: {
        src: "https://media-cdn.tripadvisor.com/media/photo-s/09/84/34/21/p-20150727-172844-largejpg.jpg",
        alt: "document",
      },
    },
    {
      title: "Durga Bhandar",
      image: {
        src: "https://media-cdn.tripadvisor.com/media/photo-s/1f/60/02/d3/hi.jpg",
        alt: "document",
      },
    },
    {
      title: "Pandav Leni",
      image: {
        src: "https://media-cdn.tripadvisor.com/media/photo-s/11/d6/c1/40/complete-view-of-the.jpg",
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
