"use client";

import { HeaderProps } from "@/@types/types";
import { FillPhone } from "@/icons/icons";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Mobilenav from "./mobile-nav";
import { usePathname } from "next/navigation";

function Header({ links, contact, logo }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {}, [pathname]);
  return (
    <header>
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
              href={"/contact"}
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
            {links.map((item, index) => (
              <li
                key={index}
                className={`${
                  pathname == item.href && "bg-secondary"
                } rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
              >
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* mobile navbar**** */}
        {open && <Mobilenav links={links} open={open} setOpen={setOpen} />}
      </nav>
    </header>
  );
}

export default Header;
