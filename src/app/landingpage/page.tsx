"use client";
import Banner from "./components/Banner";
import Aboutus from "../(home)/components/aboutus";
import Contact from "./components/Contact";
import WeOffer from "../wedding/components/Weoffer";

const page = () => {
  const Flower =
    "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Flower_15_11zon.webp";
  const Wedding =
    "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Wedding.webp";

  const AboutData = {
    title: "Weddings at Wabi Sabi Resort",
    subtitle:
      "We at Wabi Sabi take special care to make your fairy-tale wedding day the most memorable day of your life it has become an amazing destination wedding for those who are in love with nature, forest, Mountains & want to incorporate its special elements on their big day! We at Wabi Sabi take full responsibility of managing the event personalizing and customizing every event as per your dreams and wish so that you can simply sit back and enjoy the wedding.",

    link: {
      label: "Get in touch",
      href: "/contact",
    },
    images: [
      {
        src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/22+1+(1)_8_11zon.webp",
        alt: "about-img",
      },
    ],
  };

  return (
    <div>
      <Banner />

      <div className="md:py-12 py-4">
        <Aboutus {...AboutData} />
      </div>
      <div className="md:py-12 py-4">
        <WeOffer />
      </div>
      <div className="md:py-12 py-4">
        <div
          className="max-w-7xl mx-auto rounded-xl py-24 bg-cover bg-center bg-no-repeat "
          style={{ backgroundImage: `url(${Flower})` }}
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-5 items-center py-10 px-20 text-base text-center rounded-xl border border-solid bg-[#D1BA97]/80 bg-opacity-80 border-teal-950  text-[#063333] max-md:px-5">
            <div className="text-3xl font-bold leading-10 max-md:max-w-full">
              Start your happily ever after in a place where the fairytale never
              ends.
            </div>
            <div className=" leading-[162.5%] text-[#063333] max-md:max-w-full">
              We’ve got your dream wedding covered starting from ₹2,51,000/-
            </div>
            <button className="border border-primary bg-primary text-md px-8 py-2 text-white rounded-sm hover:bg-transparent hover:text-primary duration-300 active:scale-75 hover:scale-105">
              book now
            </button>
          </div>
        </div>
      </div>

      <div className="md:py-12 mb-10 py-4 md:relative max-md:px-4">
        <div
          className="max-md:hidden max-w-[1600px] mx-auto flex justify-end px-[7.5rem] bg-cover bg-center h-[460px] bg-no-repeat "
          style={{ backgroundImage: `url(${Wedding})` }}
        ></div>
        <Contact />
      </div>
    </div>
  );
};

export default page;
