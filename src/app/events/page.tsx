import React from "react";
import Banner from "@/components/banner/banner";
import Events from "../(home)/components/events";

import EventBackground from "../../../public/images/Event_13_11zon.png";
import FlowerImg from "../../../public/images/Flower_15_11zon.png";

import ServiceImg1 from "../../../public/images/ServiceImg1.png";
import ServiceImg2 from "../../../public/images/ServiceImg2.png";
import ServiceImg3 from "../../../public/images/ServiceImg3.png";
import ServiceImg4 from "../../../public/images/Corporate.png";
import ServiceImg5 from "../../../public/images/datenight.png";
import Ourservices from "./components/ourservices";
import Aboutus from "../(home)/components/aboutus";
import Fairytale from "./components/fairytale";
import Wedding from "../../../public/images/Wedding.png";
import Form from "./components/form";

import AboutImg from "../../../public/images/wabisabi-aboutus.jpg";
import {
  Anniversary,
  BacheloretteParty,
  BirthdayParty,
  CorporateEvent,
  DateNight,
  FarewellParty,
} from "@/icons/icons";
import { title } from "process";

const BannerData = {
  title: "EVENTS",
  image: {
    src: EventBackground,
    alt: "event-bg-image",
  },
};

const AboutData = {
  sectionHeading: "Our Events",
  title: "About Our Events",
  subtitle: "In a world of hustle and bustle, where do you go to find peace?",
  para: "WabiSabi is the answer. Each is a celebration of the human experience. Every event is an opportunity to share joy and happiness with your dearest friends and family, or to see your favorite artists perform live. It’s not just a place where you can get away from the stress of life; it’s a place where you can celebrate all your best movements in joy.",
  paraTwo:
    "Every event is managed very nicely by our staff, so you can totally rely on us and we’ll make sure your day is something that will be worth remembering.",
  link: {
    label: "Contact Us",
    href: "/contact",
  },
  images: [
    {
      src: AboutImg,
      alt: "about-img",
    },
  ],
};

const EventsData = {
  title: "End to End Celebration",
  subtitle:
    "The most important day of your life needs to be the best! Be it a birthday party or any traditional event, witness a heavenly experience at Wabi-Sabi. While planning an event, convenience is the first thing that comes to mind. Wabi-Sabi is nestled at a location that is close to Mumbai and Nashik, with good connectivity to the resort.",
  description:
    "Host your fun-filled affair with complete tailor-made arrangements, flexibly accommodate 75 guests and we would ensure flawless hospitality for your event to be a super remarkable memory.",
  link: {
    label: "Get in touch",
    href: "contact",
  },
  image: {
    src: FlowerImg,
    alt: "document",
  },
};

// const OurServicesData = {
//   items: [
//     {
//       title: "Birthday Party",
//       image: {
//         src: ServiceImg1,
//         alt: "birhtday-party",
//       },
//     },
//     {
//       title: "Anniversary",
//       image: {
//         src: ServiceImg2,
//         alt: "birhtday-party",
//       },
//     },

//     {
//       title: "Date Night",
//       image: {
//         src: ServiceImg3,
//         alt: "birhtday-party",
//       },
//     },
//     {
//       title: "Corporate Event",
//       image: {
//         src: ServiceImg4,
//         alt: "birhtday-party",
//       },
//     },

//     {
//       title: "Bachelorette Parties",
//       image: {
//         src: ServiceImg5,
//         alt: "birhtday-party",
//       },
//     },
//   ],
// };

const OurServicesData = {
  items: [
    {
      icon: <BirthdayParty />,
      title: "Birthday Party",
    },
    {
      icon: <BacheloretteParty />,
      title: "Bachelorette Party",
    },
    {
      icon: <Anniversary />,
      title: "Anniversary",
    },
    {
      icon: <CorporateEvent />,
      title: "Corporate Event",
    },
    {
      icon: <DateNight />,
      title: "Date Night",
    },
    {
      icon: <FarewellParty />,
      title: "Farewell Party",
    },
  ],
};

const FairytaleData = {
  title:
    "Start your happily ever after in a place where the fairytale never ends.",
  subtitle: "We’ve got your dream wedding covered starting from ₹2,51,000/-",
  image: {
    src: Wedding.src,
    alt: "wedding-img",
  },
  link: {
    label: "book a wedding",
    href: "/",
  },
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

      <div className="md:py-12 py-6 bg-[#FFFCF8]">
        <Ourservices {...OurServicesData} />
      </div>

      <div className="md:py-12 py-6">
        <Aboutus {...AboutData} />
      </div>

      <div className="md:py-12 py-6">
        <Fairytale {...FairytaleData} />
      </div>

      <div className="md:py-12 py-6">
        <Form />
      </div>
    </section>
  );
}

export default page;
