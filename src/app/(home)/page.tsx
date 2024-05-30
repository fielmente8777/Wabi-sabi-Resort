import Banner from "@/components/banner/banner";
import Aboutus from "./components/aboutus";
import Roomsandaccomodation from "./components/roomsandaccomodation";
import Room1 from "../../../public/images/Room1_34_11zon.png";
import Room2 from "../../../public/images/Room2_35_11zon.jpg";
import HomeBackground from "../../../public/images/HomeBackground.png";
import Flower from "../../../public/images/Flower_15_11zon.png";
import Nearby1 from "../../../public/images/nearby4_30_11zon.png";
import Nearby2 from "../../../public/images/nearby3_29_11zon.png";
import Nearby3 from "../../../public/images/nearby2_28_11zon.png";
import Nearby4 from "../../../public/images/nearby1_27_11zon.png";

import Activities1 from "../../../public/images/activiteis (1)_10_11zon.png";
import Activities2 from "../../../public/images/activiteis (2)_11_11zon.png";

import {
  BedService,
  Cloth,
  Cup,
  FoodService,
  Heater,
  Lotus,
  PlateWithSpoon,
  Verified,
  Wifi,
} from "@/icons/icons";
import Events from "./components/events";
import Nearby from "./components/nearby";
import Makeroomforadventure from "./components/makeroomforadventure";
import Checkinout from "./components/check-in-out";

import AboutImg from "../../../public/images/wabisabi-aboutus.png";
import CustomerReviews from "./components/customer-reviews";

const BannerData = {
  // title: "EVENTS",
  video: {
    src: "https://www.youtube.com/watch?v=EE9igHLcJ0M",
    alt: "event-bg-image",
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
  title: "Rooms and Accomodation",
  subtitle:
    "Wabi-Sabi has 12 Elegantly constructed and furnished spacious suites built such that each suite has a delightful view of the landscape garden, mountains and the dam offering a truly mesmerizing experience of living with nature. A well-designed and comfortable king size bed with all modern facilities and fully air-conditioned room adds to the relaxing ambience.",

  items: [
    {
      title: "Premium Suite",
      subtitle:
        "Take a splash into the infinity pool right as you walk out of your room. Premium Suites have spacious living and bedroom space with full height glass windows and doors and three- side nature view. These suites have custom-made furniture, created for total comfort, handpicked flooring and matte finished sanitaryware that makes the entire space opulently cozy styling them for a delightful experience.",
      accomodation: [
        {
          icon: <FoodService />,
          isTrue: true,
        },
        {
          icon: <BedService />,
          isTrue: true,
        },
        {
          icon: <Verified />,
          isTrue: true,
        },
        {
          icon: <Lotus />,
          isTrue: true,
        },
        {
          icon: <Cup />,
          isTrue: true,
        },
        {
          icon: <Wifi />,
          isTrue: true,
        },
        {
          icon: <Heater />,
          isTrue: true,
        },
        {
          icon: <PlateWithSpoon />,
          isTrue: true,
        },
        {
          icon: <Cloth />,
          isTrue: true,
        },
      ],
      images: [
        {
          src: Room1,
          alt: "document1",
        },
        {
          src: Room1,
          alt: "document1",
        },
        {
          src: Room1,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "/",
      },
    },
    {
      title: "Superior Suite",
      subtitle:
        "Uplifted from the ground level, with a pleasing view throughout, Superior Suites have great sit-out area with fully airconditioned bedroom and humungous private balcony that are designed to provide an excellent view of the dam and magnificent scenery of the nature around. Luxury and lifestyle are defined differently here.",
      accomodation: [
        {
          icon: <FoodService />,
          isTrue: true,
        },
        {
          icon: <BedService />,
          isTrue: true,
        },
        {
          icon: <Verified />,
          isTrue: true,
        },
        {
          icon: <Lotus />,
          isTrue: true,
        },
        {
          icon: <Cup />,
          isTrue: true,
        },
        {
          icon: <Wifi />,
          isTrue: true,
        },
        {
          icon: <Heater />,
          isTrue: true,
        },
        {
          icon: <PlateWithSpoon />,
          isTrue: true,
        },
        {
          icon: <Cloth />,
          isTrue: true,
        },
      ],
      images: [
        {
          src: Room2,
          alt: "document1",
        },
        {
          src: Room2,
          alt: "document1",
        },
        {
          src: Room2,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "/",
      },
    },
  ],
  button: true,
};

const EventsData = {
  title: "Events",
  subtitle:
    "The very important day of your life needs to be best! Be it Birthday party or a Traditional event, witness a heavenly experience at Wabi-Sabi. While planning an event, convenience is the first thing that enters the check-list. Wabi-Sabi is nestled at a location close to Mumbai and Nashik, with good connectivity to the resort.",
  description:
    "Host your fun-filled affair with complete tailor-made arrangements, flexibly accommodate 75 guests and we would ensure flawless hospitality for your event to be a super remarkable memory.",
  link: {
    label: "Explore",
    href: "/",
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
      href: "/",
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
  title: "Nearby Places",
  items: [
    {
      title: "Lorem",
      image: {
        src: Nearby1,
        alt: "document",
      },
    },
    {
      title: "Lorem",
      image: {
        src: Nearby2,
        alt: "document",
      },
    },
    {
      title: "Lorem",
      image: {
        src: Nearby3,
        alt: "document",
      },
    },
    {
      title: "Lorem",
      image: {
        src: Nearby4,
        alt: "document",
      },
    },
  ],
};

const CustomerReviewsData = {
  title: "Customer Reviews",
  items: [
    {
      heading: "Lorem Ipsum",
      subheading:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      heading: "Lorem Ipsum",
      subheading:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      heading: "Lorem Ipsum",
      subheading:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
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
        <Events {...EventsData} />
      </div>

      <div className="md:py-12 py-6">
        <Nearby {...NearByData} />
      </div>

      <div className="md:py-12 py-6">
        <CustomerReviews {...CustomerReviewsData} />
      </div>

      <div className="md:py-12 py-6 px-4">
        <Makeroomforadventure />
      </div>
    </main>
  );
}
