import Banner from "@/components/banner/banner";
import React from "react";
import Roomsandaccomodation from "../(home)/components/roomsandaccomodation";

import { AirConditioning, BedService, CardCredit, Cloth, Cup, FoodService, FreeWifi, Heater, HotelFood, HouseKeeping, Jacuzzi, Lotus, MiniBaar, Parking, PlateWithSpoon, Verified, Wifi } from "@/icons/icons";
import Room1 from "../../../public/images/Room1_34_11zon.png";
import Room2 from "../../../public/images/Room2_35_11zon.jpg";
import Room3 from "../../../public/images/room3_36_11zon.png";
import Room4 from "../../../public/images/room4_37_11zon.png";
import Hotelfacilities from "./components/hotelfacilities";

import RoomBackground from "../../../public/images/RoomBackground_11zon.png";

const BannerData = {
  title: "OUR ROOMS",
  image: {
    src: RoomBackground,
    alt: "room-bg-image",
  },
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
          src: Room3,
          alt: "document1",
        },
        {
          src: Room3,
          alt: "document1",
        },
        {
          src: Room3,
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
          src: Room4,
          alt: "document1",
        },
        {
          src: Room4,
          alt: "document1",
        },
        {
          src: Room4,
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "/",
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
      title: "Credit Card",
      isTrue: true,
      icon: <CardCredit />,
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
      title: "Lorem Ipsum",
      isTrue: true,
      icon: <HotelFood />,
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
