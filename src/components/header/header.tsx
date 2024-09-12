"use client";

import { HeaderProps } from "@/@types/types";
import { FillPhone } from "@/icons/icons";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Mobilenav from "./mobile-nav";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";

import Landingpage from "./landingHead";

function Header({ links, contact, logo }: HeaderProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {}, [pathname]);

  const [openDropdown, setOpenDropdown] = useState(false);

  const handleClick = (href: any) => {
    if (href === "mice") {
      setOpenDropdown(true);
    } else {
      setOpenDropdown(!setOpenDropdown);
      router.push(`/${href}`); // Use template literal for paths
    }
  };
  const handleCloseClick = () => {
    setOpenDropdown(!setOpenDropdown);
  };

  return (
    <header>
      {pathname !== "/landingpage/" ? (
        <nav className="pt-2">
          {/* upper navbar*** */}
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center pb-2">
            <div
              className="cursor-pointer z-50 flex flex-col gap-2 lg:hidden"
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <>
                  <motion.span
                    initial={{
                      rotate: 0,
                    }}
                    animate={{
                      rotate: 45,
                      x: 0,
                      y: 11,
                    }}
                    className="w-8 h-[0.2rem] bg-primary"
                  ></motion.span>
                  <motion.span
                    className="w8  h-[0.2rem] bg-primary"
                    initial={{
                      rotate: 0,
                    }}
                    animate={{
                      rotate: -45,
                    }}
                  ></motion.span>
                </>
              ) : (
                <>
                  <motion.span className="w-8 h-[0.2rem] bg-primary"></motion.span>
                  <motion.span className="w-8 h-[0.2rem] bg-primary"></motion.span>
                </>
              )}
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <FillPhone color="#063333" /><span className="sr-only">call</span>
              <Link
                href={`tel:${contact.href}`}
                className="font-medium text-primary"
              >
                {contact.label}
              </Link>
            </div>

            <Link
              href={"/"}
              className="relative max-w-64 w-full aspect-[4/1.45]"
            >
              <Image
                priority={true}
                
                src={logo.src}
                alt={logo.alt}
                fill
                className="object-contain"
              />
            </Link>

            <div className="hidden lg:block">
              <Link
                href={
                  "https://live.ipms247.com/booking/book-rooms-wabisabiresort"
                }
                target="_blank"
                className="bg-primary rounded-sm px-6 py-2 text-white text-md hover:bg-transparent hover:text-primary duration-300 border border-primary "
              >
                Book Now
              </Link>
            </div>

            <div className="block lg:hidden">
              <Link href={`tel:${contact.href}`}>
                <FillPhone />
              </Link>
            </div>
          </div>
          {/* underlin*** */}
          <div className="w-full bg-secondary h-[0.07rem] mt-2"></div>

          {/* bottom navbar**** */}
          <div className="hidden lg:flex justify-center mt-2 -mb-2">
            <ul className="flex gap-6">
              <li>
                <Link
                  href="/"
                  onClick={handleCloseClick}
                  className={`${
                    pathname == "/" && "bg-secondary"
                  } flex items-center gap-2 rounded-sm relative px-5 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
                >
                  <GreenDot />
                  <span className="sr-only">home</span>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={handleCloseClick}
                  className={`${
                    pathname == "/about" && "bg-secondary"
                  } flex items-center gap-2 rounded-sm relative px-5 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
                >
                  {" "}
                  <GreenDot />
                  <span className="sr-only">About Us</span>
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/rooms"
                  onClick={handleCloseClick}
                  className={`${
                    pathname == "/rooms" && "bg-secondary"
                  } flex items-center gap-2 rounded-sm relative px-5 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
                >
                  <GreenDot />
                  <span className="sr-only">Rooms</span>
                  Rooms
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  onClick={handleCloseClick}
                  className={`${
                    pathname == "/gallery" && "bg-secondary"
                  } flex items-center gap-2 rounded-sm relative px-5 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
                >
                  <GreenDot />
                  <span className="sr-only">gallery</span>
                  Gallery
                </Link>
              </li>
              <li
                className={`${
                  pathname == "/mice" && "bg-secondary"
                } cursor-pointer flex items-center gap-2 rounded-sm relative px-5 py-[.3rem] text-primary uppercase font-medium `}
                // onClick={() => handleClick("mice")}
                onMouseEnter={() => setOpenDropdown(true)}
                onMouseLeave={() => setOpenDropdown(false)}
              >
                <GreenDot />
                Mice
                {openDropdown && (
                  <div className=" w-[220px] z-30 bg-white absolute top-8 rounded-bl-sm rounded-br-sm p-4 left-0">
                    <ul className="flex flex-col gap-3">
                      <li
                        onClick={() => handleClick("events")}
                        className={`${
                          pathname == "/events" && "bg-secondary"
                        } flex items-center gap-2 rounded-sm relative px-3 py-1 text-primary  uppercase font-medium before:content-[''] before:bg-secondary  before:-z-10 before:absolute before:w-0 before:h-full before:top-0 before:left-0  hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
                      >
                        <GreenDot />
                        <span>Events</span>
                      </li>
                      <li
                        onClick={() => handleClick("wedding")}
                        className={`${
                          pathname == "/wedding" && "bg-secondary"
                        } flex items-center gap-2 rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:-z-10  before:absolute before:w-0 before:h-full before:top-0 before:left-0 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
                      >
                        <GreenDot />
                        <span>Weddings</span>
                      </li>
                      {/* <li
                        onClick={() => handleClick("corporate-visit")}
                        className={`${
                          pathname == "/corporate-visit" && "bg-secondary"
                        } flex items-center gap-2 rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:-z-10  before:absolute before:w-0 before:h-full before:top-0 before:left-0 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
                      >
                        <GreenDot />
                        <span>CORPORATE VISIT</span>
                      </li> */}
                    </ul>
                  </div>
                )}
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={handleCloseClick}
                  className={`${
                    pathname == "/contact" && "bg-secondary"
                  } flex items-center gap-2 rounded-sm relative px-5 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
                >
                  <GreenDot />
                  <span className="sr-only">Contact</span>
                  <span>Contact</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* mobile navbar**** */}
          {open && <Mobilenav links={links} open={open} setOpen={setOpen} />}
        </nav>
      ) : (
        <Landingpage img={logo.src} Alt={logo.alt} phone={contact.href} />
      )}
    </header>
  );
}

export default Header;

export const GreenDot = () => {
  return (
    <svg width="7" height="7" xmlns="http://www.w3.org/2000/svg">
      <circle cx="3" cy="3" r="3" fill="#063333" />
    </svg>
  );
};
