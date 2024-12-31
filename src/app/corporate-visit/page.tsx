import Banner from "@/components/banner/banner";
import Form from "../events/components/form";
import Sectionheading from "@/components/sectionheading/sectionheading";
import Link from "next/link";
import Image from "next/image";
import About from "./component/About";

const page = () => {
  const BannerData = {
    title: "Corporate Visit",
    image: {
      src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/HomeBackground_20_11zon.webp",
      alt: "Corporate Visit",
    },
  };

  const SectionheadingData = {
    title: "Start Planning With Us For Your Corporate Visits",
    subtitle:
      "DEMO TEXT Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deser.",
  };

  return (
    <main>
      <section className="">
        <Banner {...BannerData} />
      </section>
      <section className="lg:py-14 py-6">
        <div className="max-w-7xl mx-auto max-md:px-4">
          <Sectionheading {...SectionheadingData} />
          <div className="flex justify-center items-center pt-8">
            <Link
              href="/contact"
              className="flex gap-2 px-6 hover:bg-white hover:text-primary hover:scale-x-110 duration-700 transition rounded-sm py-3 font-medium border border-solid border-primary bg-primary text-white"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
      <section className="lg:py-14 py-6">
        <div className="max-w-[1600px] mx-auto relative aspect-[4/2]">
          <Image
            src="https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/Rectangle381.webp"
            alt="alt"
            fill
            className="object-cover"
            priority={true}
            
          />
        </div>
      </section>
      <section className="lg:py-14 py-6">
        <About />
      </section>
      <section className="lg:py-14 py-6">
        <div className="max-w-7xl mx-auto max-md:px-4">
          <Form />
        </div>
      </section>
    </main>
  );
};

export default page;
