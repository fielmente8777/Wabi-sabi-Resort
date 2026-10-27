"use client";
import { FooterProps } from "@/@types/types";
import { FillMail, FillPhone, RightArrow } from "@/icons/icons";
import { FaMapMarkerAlt, FaPhone, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";


function Footer({ logo, description, getInTouch }: FooterProps) {
  const host = "https://eazotel.eazotel.com/api/dashboard/editnewsletter";

  const [email, setEmail] = useState("");

  const handleNewsletter = async () => {
    const data = {
      Domain: "wabisabiresort",
      email: email,
    };
    try {
      const response = await fetch(host, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.log(error);
    }

    setEmail("");
  };

  return (
    <footer className="bg-secondary">
      <div className="grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto p-4 md:py-6">
        {/* logo and description**** */}
        <div>
          <div className="max-w-60 md:-mr-20 md:mx-0 mx-auto text-primary">
            <div className="relative w-[200px]  aspect-[4/2.6]">
              <Link href={"/"}>
                <Image
                  src={logo?.src}
                  alt={logo?.alt}
                  fill
                  priority={true}
                  className="object-cover"
                />
              </Link>
            </div>
            <p className="text-center text-md mt-4">{description}</p>
          </div>
        </div>

        {/* get in touch details***** */}
        <div className="flex flex-col gap-5 text-primary">
          <h2 className="text-2xl font-bold text-primary">Get In Touch</h2>
          <div className="flex flex-col gap-3">
            <Link
              target="_blank"
              href={getInTouch.address.href}
              className="text-md flex items-start gap-2.5"
            >
              <span className="shrink-0 w-5 flex justify-center mt-1">
                <FaMapMarkerAlt size={18} className="text-primary" />
              </span>
              <span>{getInTouch.address.label}</span>
            </Link>

            <div className="text-md flex items-center flex-wrap gap-2">
              <span className="shrink-0 w-5 flex justify-center items-center">
                <FillMail width={19} height={15} />
              </span>
              <Link
                href={`mailto:${getInTouch.mail.href}`}
                className="hover:underline"
              >
                {getInTouch.mail.label},
              </Link>
              <Link
                href={`mailto:gm@amhotels.in`}
                className="hover:underline"
              >
                gm@amhotels.in
              </Link>
            </div>

            <div className="text-md flex items-center flex-wrap gap-2">
              <span className="shrink-0 w-5 flex justify-center items-center">
                <FillPhone width={18} height={18} />
              </span>
              <Link
                href={`tel:${getInTouch.contact.href}`}
                className="hover:underline"
              >
                {getInTouch.contact.label}
              </Link>
              {/* <Link
                href={`tel:+918956936002`}
                className="hover:underline"
              >
                91 8956936002
              </Link> */}
            </div>
          </div>
        </div>

        {/* newsletter and social links**** */}
        <div className="flex lg:justify-end gap-5">
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl md:text-start text-center font-bold text-primary">
              Subscribe to our newsletter
            </h2>

            <div className="flex border rounded-sm shadow-md border-black/50 ">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 outline-none bg-transparent placeholder:text-primary"
                placeholder="Your Email Address*"
              />
              {/* <div onClick={handleNewsletter} className="cursor-pointer px-2 py-2  bg-[#063333] hover:bg-[#D1BA97] border border-[#D1BA97]  hover:border-[#063333]">
                <FaArrowRightLong size={30} className="hover:text-[#063333] text-[#D1BA97]" /> */}
              <div
                onClick={handleNewsletter}
                className="cursor-pointer py-[.03rem]"
              >
                <RightArrow />
              </div>
            </div>

            <div className="flex justify-start gap-3 items-center">
              <Link
                href={"https://www.facebook.com/wabisabiresort/"}
                target="_blank"
                rel="noreferrer"
                className="hover:-translate-y-1 hover:scale-110 duration-300 transition-all"
              >
                <Image
                  priority={true}
                  src="https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/facebook.png"
                  alt="facebook"
                  width={35}
                  height={40}
                />
              </Link>
              <Link
                href={"https://www.instagram.com/wabisabi.resort/?hl=en"}
                target="_blank"
                rel="noreferrer"
                className="hover:-translate-y-1 hover:scale-110 duration-300 transition-all"
              >
                <Image
                  priority={true}
                  src="https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/instagram.png"
                  alt="facebook"
                  width={35}
                  height={40}
                />
              </Link>
              <Link
                href={
                  "https://www.tripadvisor.in/Hotel_Review-g1156428-d23758399-Reviews-Wabi_Sabi_Resort_Igatpuri-Igatpuri_Nashik_District_Maharashtra.html"
                }
                target="_blank"
                rel="noreferrer"
                className="hover:-translate-y-1 hover:scale-110 duration-300 transition-all"
              >
                <Image
                  priority={true}
                  src="https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/tripadvisor.png"
                  alt="facebook"
                  width={35}
                  height={40}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex lg:flex-row flex-col gap-6 font-medium text-primary justify-between p-6 border-t border-t-black">
        <div className="flex lg:flex-row items-center flex-col gap-4 lg:items-center text-sm lg:order-1 order-2">
          <div className="flex max-md:flex-col items-center gap-3">
            <p className="flex gap-3 text-center">
              {" "}
              &copy; {new Date().getFullYear()} Wabi Sabi Resort{" "}
              <span className="lg:block hidden ">|</span>{" "}
            </p>
            <p className="flex gap-3 text-center">
              All Rights Reserved
              <span className="lg:block hidden ">|</span>
            </p>
            <p className="flex gap-3 text-center">
              A UNIT OF ANTE MERIDIEM HOSPITALITY PVT LTD
            </p>
          </div>
          {/* <Link href={"https://www.eazotel.com"} target="_blank">
            Developed By Eazotel
          </Link> */}
        </div>
        <div className="flex lg:flex-row flex-col justify-center items-center gap-4 lg:items-center text-sm lg:order-2 order-1">
          <Link href={"/privacy-policy"} className="flex gap-3">
            Privacy Policy <span className="hidden lg:block">|</span>
          </Link>
          <Link href={"/terms-condition"} className="flex gap-3">
            Terms & Conditions <span className="hidden lg:block">|</span>
          </Link>
          <Link href={"/refund-policy"}>Cancellation & Refund Policy</Link>
        </div>
      </div>

      <Link
        href={`tel:${getInTouch.contact.href}`}
        target="_blank"
        className="whatsapp-button inline-block fixed bottom-[25px] left-[20px] w-[50px] h-[50px] bg-[#D1BA97] p-[12px]  rounded-full text-white z-10 text-[25px] overflow-hidden"
      >
        <span className="sr-only">whats app</span>{" "}
        <FaPhone className="transform rotate-[100deg]" />
      </Link>

      {/* Whats app******** */}
      <Link
        href={`https://wa.me/${getInTouch.contact.href}`}
        target="_blank"
        className="whatsapp-button inline-block fixed bottom-24 left-[20px] w-[50px] h-[50px] bg-[#4DC251] p-[12px] rounded-full text-white z-10 text-[25px] overflow-hidden"
      >
        <span className="sr-only">whats app</span> <FaWhatsapp />
      </Link>
    </footer>
  );
}

export default Footer;
