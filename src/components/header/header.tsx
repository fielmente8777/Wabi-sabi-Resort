"use client";

import { HeaderProps } from "@/@types/types";
import { FillPhone } from "@/icons/icons";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Mobilenav from "./mobile-nav";
import { usePathname } from "next/navigation";
import { useRouter } from 'next/navigation'

import Landingpage from "./landingHead";


function Header({ links, contact, logo }: HeaderProps) {

  const router = useRouter()
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { }, [pathname]);

  const [openDropdown, setOpenDropdown] = useState(false);



  const handleClick = (href: any) => {
    if (href === "mice") {
      setOpenDropdown(true);
    }

    else {
      setOpenDropdown(!setOpenDropdown);
      router.push(`/${href}`); // Use template literal for paths
    }

  }
  const handleCloseClick = () => {
    setOpenDropdown(!setOpenDropdown);
  }


  return (
    <header>

      {pathname !== "/landingpage" ?


        <nav className="py-2">




          {/* upper navbar*** */}
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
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
              <FillPhone color="#063333" />
              <Link
                href={`tel:${contact.href}`}
                className="font-medium text-primary"
              >
                {contact.label}
              </Link>
            </div>

            <Link href={"/"} className="relative max-w-64 w-full aspect-[4/1.45]">
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                className="object-contain"
              />
            </Link>

            <div className="hidden lg:block">
              <Link
                href={"https://live.ipms247.com/booking/book-rooms-wabisabiresort"}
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
          <div className="hidden lg:flex justify-center mt-2">
            <ul className="flex gap-6 list-disc list-inside">
              <Link href="/" onClick={handleCloseClick} className={`${pathname == "/" && "bg-secondary"} flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}>
                <li></li>
                <span >Home</span>
              </Link>
              <Link href="/about" onClick={handleCloseClick} className={`${pathname == "/about" && "bg-secondary"} flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}><li></li>
                <span>About Us</span>
              </Link>
              <Link href="/rooms" onClick={handleCloseClick} className={`${pathname == "/rooms" && "bg-secondary"} flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}>
                <li></li>
                <span>Rooms</span>
              </Link>
              <Link href="/gallery" onClick={handleCloseClick} className={`${pathname == "/gallery" && "bg-secondary"} flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}>
                <li></li>
                <span>Gallery</span>
              </Link>
              <div className={`${pathname == "/mice" && "bg-secondary"} cursor-pointer flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium `}>
                <li></li>
                <span onClick={() => handleClick("mice")}>Mice</span>
                {openDropdown && <div className=" w-[200px] z-30 bg-white absolute top-14 rounded-bl-sm rounded-br-sm p-4 left-0">
                  <ul className="flex flex-col gap-6">
                    <div onClick={() => handleClick("events")} className={`${pathname == "/events" && "bg-secondary"} flex rounded-sm relative px-3 py-1 text-primary  uppercase font-medium before:content-[''] before:bg-secondary  before:-z-10 before:absolute before:w-0 before:h-full before:top-0 before:left-0  hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}>
                      <li></li>
                      <span >Events</span>
                    </div>
                    <div onClick={() => handleClick("wedding")} className={`${pathname == "/wedding" && "bg-secondary"} flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:-z-10  before:absolute before:w-0 before:h-full before:top-0 before:left-0 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}><li></li>
                      <span>Weddings</span>
                    </div>
                    <div onClick={() => handleClick("corporate")} className={`${pathname == "/corporate" && "bg-secondary"} flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:-z-10  before:absolute before:w-0 before:h-full before:top-0 before:left-0 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}><li></li>
                      <span>CORPORATE VISIT</span>
                    </div>
                  </ul>
                </div>}

              </div>
              <Link href="/contact" onClick={handleCloseClick} className={`${pathname == "/contact" && "bg-secondary"} flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}>
                <li></li>
                <span>Contact</span>
              </Link>

            </ul>

          </div>

          {/* mobile navbar**** */}
          {open && <Mobilenav links={links} open={open} setOpen={setOpen} />}

        </nav>
        :
        <Landingpage img={logo.src} Alt={logo.alt} phone={contact.href} />
      }
    </header>
  );
}

export default Header;
