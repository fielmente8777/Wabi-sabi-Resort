import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header/header";
import WabiSabiLogo from "../../public/images/WabiSabiLogo.png";
import WabiSabiLogoFooter from "../../public/images/4 1.png";

import Footer from "@/components/footer/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Wabi Sabi Resorts - Resorts in Igatpuri Near Nashik with Swimming Pool",
  description: "Wabi Sabi Resorts is the best resorts near nashik for one day picnic with valley view villas. We are luxury royal villa in igatpuri with swimming pool. Visit us!",
};

const HeaderData = {
  logo: {
    src: WabiSabiLogo,
    alt: "wabi-sabi-logo",
  },
  contact: {
    label: "+91 8908916363",
    href: "+918908916363",
  },
  links: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Rooms",
      href: "/rooms",
    },
    {
      label: "Gallery",
      href: "/gallery",
    },
    {
      label: "Events",
      href: "/events",
    },
    {
      label: "Wedding",
      href: "/wedding",
    },
    {
      label: "Contact Us",
      href: "/contact",
    },
  ],
};


const FooterData = {
  logo: {
    src: WabiSabiLogoFooter,
    alt: "wabi-sabi-logo",
  },
  description: "",
  getInTouch: {
    address: {
      label:
        "Wabi-Sabi Resort, Gat - 853, Murambi Gaon, Wadiware Right Turn from Wadiware-avarii Road, Wadiware, Tal - Igatpuri, Dist, Nashik, Maharashtra 422403",
      href: "https://www.google.com/maps/place/Wabi-Sabi+Resort/@19.852701,73.638693,16z/data=!4m9!3m8!1s0x3bdd8d3a9975f549:0x43e791e38e708b2!5m2!4m1!1i2!8m2!3d19.8527005!4d73.6386926!16s%2Fg%2F11hf9gpmdq?hl=en&entry=ttu",
    },
    contact: {
      label: "+91 8908916363",
      href: "+918908916363",
    },
    mail: {
      label: "resortwabisabi@gmail.com",
      href: "resortwabisabi@gmail.com",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* <LenisLayout> */}
        <Header {...HeaderData} />
        {children}
        <Footer {...FooterData} />
        {/* </LenisLayout> */}
      </body>
    </html>
  );
}
