import Banner from "@/components/banner/banner";
import Aboutus from "./components/aboutus";
import Roomsandaccomodation from "./components/roomsandaccomodation";
// import Room2 from "../../../public/images/Room2_35_11zon.jpg";
import HomeBackground from "../../../public/images/HomeBackground.png";
import Flower from "../../../public/images/Flower_15_11zon.png";
import Nearby1 from "../../../public/images/nearby4_30_11zon.png";
import Nearby2 from "../../../public/images/nearby3_29_11zon.png";
import Nearby3 from "../../../public/images/nearby2_28_11zon.png";
import Nearby4 from "../../../public/images/nearby1_27_11zon.png";


// sup
import Pre0 from "../../../public/images/pre/Room1_34_11zon.png";
import Pre1 from "../../../public/images/pre/pre1_11zon.jpg"
import Pre2 from "../../../public/images/pre/pre2_11zon.jpg"
// import Pre3 from "../../../public/images/pre/pre3_11zon.jpg"

// pre
import Sup1 from "../../../public/images/Sup/sup1_11zon.jpg"
import Sup2 from "../../../public/images/Sup/sup2_11zon.jpg"
import Sup3 from "../../../public/images/Sup/sup3_11zon.jpg"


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

import AboutImg from "../../../public/images/deck.png";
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
    "Wabi-Sabi features 45 accommodations, including tents and private villas, each offering breathtaking views of the landscaped gardens, mountains, and the dam. Experience the tranquillity of nature in luxurious comfort, with well-designed, air-conditioned suites that include modern amenities and plush king-size beds for a truly relaxing stay.",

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
          src: Sup3,
          alt: "document1",
        },
        {
          src: Sup2,
          alt: "document1",
        },
        {
          src: Sup1,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Superior Suite",
      subtitle:
        "Uplifted from the ground level, with a pleasing view throughout, Superior Suites have a great sit-out area with a fully air-conditioned bedroom and humongous private balcony that are designed to provide an excellent view of the dam and magnificent scenery of the nature around. Luxury and lifestyle are defined differently here.",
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
          src: Pre0,
          alt: "document1",
        },
        {
          src: Pre1,
          alt: "document1",
        },
        {
          src: Pre2,
          alt: "document1",
        },
        // {
        //   src: Pre3,
        //   alt: "document1",
        // },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
  ],
  button: true,
};

const EventsData = {
  title: "Events",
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
  title: "Nearby Places",
  items: [
    {
      title: "Vaitarna Dam",
      image: {
        src: "https://media-cdn.tripadvisor.com/media/photo-s/11/94/00/7d/vaitarna-dam.jpg",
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
      heading: "Mansi M",
      subheading:
        "Our true in- person experiences and genuine feedback is being hidden on social media platforms by Wabi Sabi resort hence we are putting this review to help more people and show their true colours",
    },
    {
      heading: "Prasad Sathe",
      subheading:
        "We celebrated my daughter's first birthday here with my entire family. Overall, it was memorable. Food quite expensive. If you have small kids, take care in balcony area. The grill is spacious and can pass through.",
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
