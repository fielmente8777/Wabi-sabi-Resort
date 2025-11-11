import Banner from "@/components/banner/banner";
import Roomsandaccomodation from "../(home)/components/roomsandaccomodation";
import Hotelfacilities from "./components/hotelfacilities";

import {
  AirConditioning,
  BalconyWithCoffeeTable,
  BedService,
  CardCredit,
  CentralizedAC,
  Closet,
  DirectPoolAccess,
  EnsuiteBathroom,
  FreeWifi,
  HairDryer,
  HotelFood,
  HouseKeeping,
  LandlineTelephone,
  LEDTelevision,
  LoungeChair,
  MountainView,
  OutdoorLawnArea,
  Parking,
  Refrigerator,
  SofaCumBed,
  SwimmingPool,
  TeaKettle,
  WaterBottles
} from "@/icons/icons";


import { PiGameController } from "react-icons/pi";
import { Ri24HoursFill } from "react-icons/ri";


const BannerData = {
  title: "",
  image: {
    src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/RoomBackground_11zon.webp",
    alt: "room-bg-image",
  },
};

const RoomsAccomodationData = {
  title: "Our Rooms",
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
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/king/king+(1)_11zon.webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/king/king+(2)_11zon.webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/king/king+(3)_11zon.webp",
          alt: "document1",
        },
      ],

      link: {
        label: "Book now",
        href: "https://live.ipms247.com/booking/book-rooms-wabisabiresort",
      },
    },
    {
      title: "Royal Suite",
      subtitle:
        "Indulge in the pinnacle of opulence with our Royal Suites at Wabi-Sabi Resort. Every detail is meticulously crafted to perfection, including a luxurious ensuite bathroom. Your stay in our Royal Suites promises an unforgettable experience of luxury and indulgence.",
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
          icon: <SofaCumBed />,
          isTrue: true,
          label: "Sofa Cum Bed",
        },
        {
          icon: <WaterBottles />,
          isTrue: true,
          label: "1/2 Ltr 2 Water Bottles",
        },
        {
          icon: <Refrigerator />,
          isTrue: true,
          label: "Refrigerator",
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
        {
          icon: <DirectPoolAccess />,
          isTrue: true,
          label: "Direct Pool Access",
        },
      ],
      images: [
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/royal/royal+(1).webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/royal/royal+(2).webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/royal/royal+(3).webp",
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
        "Step into luxury with a splash in our infinity pool, just outside your room. Our Premium Suites offer spacious living and bedroom areas with full-height glass windows and doors, providing breathtaking three-sided nature views. Enjoy custom-made furniture designed for total comfort, handpicked flooring, and matte-finished sanitaryware, creating an opulently cozy and delightful experience.",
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
          icon: <Refrigerator />,
          isTrue: true,
          label: "Refrigerator",
        },
        {
          icon: <WaterBottles />,
          isTrue: true,
          label: "1/2 Ltr 2 Water Bottles",
        },
        {
          icon: <BalconyWithCoffeeTable />,
          isTrue: true,
          label: "Balcony With Coffee Table",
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
        {
          icon: <SofaCumBed />,
          isTrue: true,
          label: "Sofa Cum Bed",
        },
      ],
      images: [
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Sup/sup3_11zon.webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Sup/sup2_11zon.webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Sup/sup1_11zon.webp",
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
        "Elevated for a panoramic view, our Superior Suites offer a delightful sit-out area, a fully air-conditioned bedroom, and an expansive private balcony with stunning views of the dam and surrounding natural beauty. Here, luxury and lifestyle are redefined to provide an exceptional experience.",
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
          icon: <SofaCumBed />,
          isTrue: true,
          label: "Sofa Cum Bed",
        },
        {
          icon: <WaterBottles />,
          isTrue: true,
          label: "1/2 Ltr 2 Water Bottles",
        },
        {
          icon: <BalconyWithCoffeeTable />,
          isTrue: true,
          label: "Balcony With Coffee Table",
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
        {
          icon: <Refrigerator />,
          isTrue: true,
          label: "Refrigerator",
        },
      ],

      images: [
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/pre/pre1_11zon.webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/pre/pre2_11zon.webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/pre/Room1_34_11zon.webp",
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
      title: "Swiss AC Tents",
      subtitle:
        "Enjoy a unique experience in our beautifully crafted Swiss tents at Wabi-Sabi Resort. Each tent is meticulously designed, featuring an attached washroom and a balcony with breathtaking mountain views. Relax in nature’s embrace and experience the perfect blend of comfort and natural beauty.",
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
          icon: <MountainView />,
          isTrue: true,
          label: "Mountain View",
        },
        {
          icon: <WaterBottles />,
          isTrue: true,
          label: "1/2 Ltr 2 Water Bottles",
        },
        {
          icon: <BalconyWithCoffeeTable />,
          isTrue: true,
          label: "Balcony With Coffee Table",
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
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/tents/tents+(1).webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/tents/tents+(2).webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/tents/tents+(3).webp",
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
        "For a group of friends or family, our 4BHK Villa offers everything for an exclusive and memorable vacation. The villa features full-height glass windows and air-conditioned, well-equipped suites. Enjoy a splash in the private pool and dine in your private sit-out, surrounded by nature's paradise.",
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
          icon: <HairDryer />,
          isTrue: true,
          label: "Hair Dryer",
        },
        {
          icon: <WaterBottles />,
          isTrue: true,
          label: "1/2 Ltr 2 Water Bottles",
        },
        {
          icon: <DirectPoolAccess />,
          isTrue: true,
          label: "Direct Pool Access",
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
        // {
        //   src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/yama/yama4.webp",
        //   alt: "document1",
        // },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/yama/yama3_11zon.webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/yama/yama4.webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/yama/yama1_11zon.webp",
          alt: "document1",
        },
        {
          src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/yama/yama2_11zon.webp",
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
      title: "Outdoor Lawn Area",
      isTrue: true,
      icon: <OutdoorLawnArea />,
    },
    // {
    //   title: "Jacuzzi",
    //   isTrue: true,
    //   icon: <Jacuzzi />,
    // },
    {
      title: "Air Conditioning",
      isTrue: true,
      icon: <AirConditioning />,
    },
    // {
    //   title: "Mini Bar",
    //   isTrue: true,
    //   icon: <MiniBaar />,
    // },
    {
      title: "Swimming Pool",
      isTrue: true,
      icon: <SwimmingPool />,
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
      <div className="py-14 bg-[#FAF8F5] mt-12">
        <Hotelfacilities {...HotelfacilitiesData} />
      </div>

      <div className="py-12">
        <Roomsandaccomodation {...RoomsAccomodationData} />
      </div>
    </section>
  );
}
