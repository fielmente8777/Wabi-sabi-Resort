import React from "react";
import Banner from "@/components/banner/banner";
import ContactBackground from "../../../public/images/ContactBackground_12_11zon.png";
import ContactForm from "./components/contact-form";
import Makeroomforadventure from "../(home)/components/makeroomforadventure";

const BannerData = {
  title: "contact",
  image: {
    src: ContactBackground,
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
