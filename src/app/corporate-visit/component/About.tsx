import Image from "next/image";
import Link from "next/link";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto max-md:px-4">
      <div className="lg:grid grid-cols-2 lg:gap-10 flex flex-col-reverse gap-5">
        <div className="flex flex-col gap-6">
          <h2 className="lg:text-3xl text-2xl font-semibold text-primary lg:text-start text-center">
            What We Offer
          </h2>
          <p className="text-md lg:text-lg text-[#54647B] lg:text-justify text-center">
            DEMO TEXT Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <div className="flex lg:justify-start justify-center items-center pt-8">
            <Link
              href="/contact"
              className="flex gap-2 px-6 uppercase hover:bg-white hover:text-primary hover:scale-x-110 duration-700 transition rounded-sm py-3 font-medium border border-solid border-primary bg-primary text-white"
            >
              Contact us
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/2.5]">
          <Image
            priority={true}
            
            src='https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/AboutBackground_9_11zon.webp'
            alt="alt"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
