import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";
import Header from "@/components/header/header";

import Footer from "@/components/footer/footer";
import Script from "next/script";
import RenderChatBot from "@/components/chatbot/RenderChatBot";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title:
    "Wabi Sabi Resorts - Resorts in Igatpuri Near Nashik with Swimming Pool",
  description:
    "Wabi Sabi Resorts is the best resorts near nashik for one day picnic with valley view villas. We are luxury royal villa in igatpuri with swimming pool. Visit us!",
};

const HeaderData = {
  logo: {
    src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/WabiSabiLogo.webp",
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
      label: "About Us",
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
    src: "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/4+1.webp",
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
      <head>
        <meta
          name="google-site-verification"
          content="kkpYL7TFhoa_Q27YeWnfCJ2OGR2OTAV_rzdeoeT1qEA"
        />
        {/* Add other meta tags or link tags here */}

        {/* <script type="text/javascript">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "mthi2zkskn");
          `}
        </script> */}

        <Script
          id="clarity-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "mthi2zkskn");
          `,
          }}
        />
      </head>

      <body className={inter.className} suppressHydrationWarning={true}>
        {/* <LenisLayout> */}
        <RenderChatBot />
        <Header {...HeaderData} />
        {children}
        <Footer {...FooterData} />
        {/* </LenisLayout> */}
      </body>
    </html>
  );
}
