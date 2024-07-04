import Banner from "@/components/banner/banner";
import React from "react";
import Roomsandaccomodation from "../(home)/components/roomsandaccomodation";
import Hotelfacilities from "./components/hotelfacilities";

import { AirConditioning, BedService, CardCredit, Cloth, Cup, FoodService, FreeWifi, Heater, HotelFood, HouseKeeping, Jacuzzi, Lotus, MiniBaar, Parking, PlateWithSpoon, RoomDining, Verified, Wifi } from "@/icons/icons";

import King1 from "../../../public/images/king/king (1)_11zon.jpg"
import King2 from "../../../public/images/king/king (2)_11zon.jpg"
import King3 from "../../../public/images/king/king (3)_11zon.jpg"

import Royal1 from "../../../public/images/royal/royal (1).jpg"
import Royal2 from "../../../public/images/royal/royal (2).jpg"
import Royal3 from "../../../public/images/royal/royal (3).jpg"


import tents1 from "../../../public/images/tents/tents (1).jpg"
import tents2 from "../../../public/images/tents/tents (2).jpg"
import tents3 from "../../../public/images/tents/tents (3).png"


import Sup1 from "../../../public/images/Sup/sup1_11zon.jpg"
import Sup2 from "../../../public/images/Sup/sup2_11zon.jpg"
import Sup3 from "../../../public/images/Sup/sup3_11zon.jpg"

import Yama0 from "../../../public/images/yama/yama4.jpg"
import Yama1 from "../../../public/images/yama/yama1_11zon.jpg"
import Yama2 from "../../../public/images/yama/yama2_11zon.jpg"
import Yama3 from "../../../public/images/yama/yama3_11zon.jpg"


import Pre0 from "../../../public/images/pre/Room1_34_11zon.png";
import Pre1 from "../../../public/images/pre/pre1_11zon.jpg"
import Pre2 from "../../../public/images/pre/pre2_11zon.jpg"
import Pre3 from "../../../public/images/pre/pre3_11zon.jpg"

import { Ri24HoursFill } from "react-icons/ri";
import { PiGameController } from "react-icons/pi";




import RoomBackground from "../../../public/images/RoomBackground_11zon.png";

const BannerData = {
  title: "",
  image: {
    src: RoomBackground,
    alt: "room-bg-image",
  },
};

const RoomsAccomodationData = {
  title: "Rooms and Accomodation",
  subtitle:
    "Wabi-Sabi features 45 accommodations, including tents and private villas, each offering breathtaking views of the landscaped gardens, mountains, and the dam. Experience the tranquillity of nature in luxurious comfort, with well-designed, air-conditioned suites that include modern amenities and plush king-size beds for a truly relaxing stay.",

  items: [

    {
      title: "King Room",
      subtitle:
        "Escape to luxury with our King Rooms at Wabi-Sabi Resort. Experience unparalleled comfort and sophistication with lavish furnishings, an ensuite bathroom, and a private balcony showcasing stunning views. Embrace indulgence and relaxation in every moment of your stay with us.",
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
          src: Pre1,
          alt: "document1",
        },
        {
          src: Pre2,
          alt: "document1",
        },
        {
          src: Pre0,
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
    {
      title: "Royal Suite",
      subtitle: "Indulge in the pinnacle of opulence with our Royal Suites at Wabi-Sabi Resort. With every detail meticulously crafted to perfection, including a luxurious ensuite bathroom, your stay in our Royal Suites promises a truly unforgettable experience of luxury and indulgence.",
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
          src: Royal1,
          alt: "document1",
        },
        {
          src: Royal2,
          alt: "document1",
        },
        {
          src: Royal3,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Swiss AC Tents",
      subtitle:
        "Enjoy a truly unique experience by staying in our beautifully crafted Swiss tents at Wabi-Sabi Resort. Each tent is meticulously designed, featuring an attached washroom and a balcony sit-out with a breathtaking view of the surrounding mountains. Relax in nature’s embrace and experience the perfect combination of Swiss Tent and natural beauty.",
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
          src: tents1,
          alt: "document1",
        },
        {
          src: tents2,
          alt: "document1",
        },
        {
          src: tents3,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Yama Villa",
      subtitle:
        "For agroup of friends and family, our 4BHK Villa has everything covered for an exclusive and memorable vacation. To compliment the environment, we have full height glass windows, airconditioned cozy and well equipped Villa Suites. Splash into the private jacuzzi pool and enjoy dinner at the private sit-out in the Nature’s paradise.",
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
        // {
        //   src: Yama0,
        //   alt: "document1",
        // },
        {
          src: Yama3,
          alt: "document1",
        },
        {
          src: Yama0,
          alt: "document1",
        },
        {
          src: Yama1,
          alt: "document1",
        },
        {
          src: Yama2,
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

const HotelfacilitiesData = {
  title: "Hotel Facilities",

  items: [
    {
      title: "Private Parking",
      isTrue: true,
      icon: <Parking />,
    },

    {
      title: "Room Service",
      isTrue: true,
      icon: <HotelFood />,
    },
    {
      title: "House Keeping",
      isTrue: true,
      icon: <HouseKeeping />,
    },

    {
      title: "Free Wifi",
      isTrue: true,
      icon: <FreeWifi />,
    },
    {
      title: "24 X 7 Front Desk",
      isTrue: true,
      icon: <Ri24HoursFill color="#D1BA97" size={64} />,
    },
    {
      title: "Jacuzzi",
      isTrue: true,
      icon: <Jacuzzi />,
    },
    {
      title: "Air Conditioning",
      isTrue: true,
      icon: <AirConditioning />,
    },
    {
      title: "Mini Bar",
      isTrue: true,
      icon: <MiniBaar />,
    },
    {
      title: "Accepts Card",
      isTrue: true,
      icon: <CardCredit />,
    },

    {
      title: "Game Zone",
      isTrue: true,
      icon: <PiGameController color="#D1BA97" size={64} />,
    },
  ],
};

export default function page() {
  return (
    <section>
      <div className="max-w-[1600px] mx-auto">
        <Banner {...BannerData} />
      </div>

      <div className="py-12">
        <Roomsandaccomodation {...RoomsAccomodationData} />
      </div>

      <div className="py-12">
        <Hotelfacilities {...HotelfacilitiesData} />
      </div>
    </section>
  );
}
