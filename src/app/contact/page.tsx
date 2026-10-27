import React from "react";
import Banner from "@/components/banner/banner";
import ContactForm from "./components/contact-form";
import Makeroomforadventure from "../(home)/components/makeroomforadventure";
import { Metadata } from "next";



export const metadata: Metadata = {
  title: "Contact us - Wabi Sabi Resorts",
  description: "Contact Resort Wabi Sabi for booking inquiries at resortwabisabi@gmail.com or call 8554929929.",
};
// "Reach Front Office at 8908917373"
const BannerData = {
  title: "",
  image: {
    src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/facade.webp",
    alt: "event-bg-image",
  },
};

function page() {
  return (
    <section>
      <Banner {...BannerData} />

      <div className="py-12">
        <ContactForm />
      </div>

      <div className="py-12">
        <Makeroomforadventure />
      </div>
    </section>
  );
}

export default page;
