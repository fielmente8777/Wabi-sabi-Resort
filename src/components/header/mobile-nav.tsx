import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
function Mobilenav({ links, open, setOpen }: any) {
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState(false);

  const handleClick = (href: any) => {
    if (href === "mice") {
      setOpenDropdown(true);
    } else {
      setOpen(!open);
      setOpenDropdown(!setOpenDropdown);
      router.push(`/${href}`); // Use template literal for paths
    }
  };
  const handleCloseClick = () => {
    setOpen(!open);
    setOpenDropdown(!setOpenDropdown);
  };
  return (
    <div className="fixed top-0 left-0 w-full h-screen bg-secondary z-40 flex justify-center items-center">
      {/* <ul className="flex flex-col gap-6 items-center">
        {links.map((item: any, index: number) => (
          <li
            key={index}
            onClick={() => setOpen(!open)}
            className="relative px-3 py-1 text-primary uppercase font-medium rounded-md before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 "
          >
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul> */}

      <ul className="flex flex-col gap-6 items-center">
        <Link
          href="/"
          onClick={handleCloseClick}
          className={
            "relative px-3 py-1 text-primary uppercase font-medium rounded-md before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 "
          }
        >
          <span>Home</span>
        </Link>
        <Link
          href="/about"
          onClick={handleCloseClick}
          className={`relative px-3 py-1 text-primary uppercase font-medium rounded-md before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 `}
        >
          <li></li>
          <span>About Us</span>
        </Link>
        <Link
          href="/rooms"
          onClick={handleCloseClick}
          className={`relative px-3 py-1 text-primary uppercase font-medium rounded-md before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 `}
        >
          <span>Rooms</span>
        </Link>
        <Link
          href="/gallery"
          onClick={handleCloseClick}
          className={`relative px-3 py-1 text-primary uppercase font-medium rounded-md before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 `}
        >
          <span>Gallery</span>
        </Link>
        <div
          className={
            "relative px-3 py-1 text-primary uppercase font-medium rounded-md before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 "
          }
        >
          <span onClick={() => handleClick("mice")}>Mice</span>
        </div>
<<<<<<< HEAD
        {openDropdown && <div className=" ">
          <ul className="flex items-center flex-col gap-6">
            <div onClick={() => handleClick("events")} className={` flex rounded-sm relative px-3 py-1 text-primary  uppercase font-medium before:content-[''] before:bg-secondary  before:-z-10 before:absolute before:w-0 before:h-full before:top-0 before:left-0  hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}>
              <span >Events</span>
            </div>
            <div onClick={() => handleClick("wedding")} className={` flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:-z-10  before:absolute before:w-0 before:h-full before:top-0 before:left-0 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}><li></li>
              <span>Weddings</span>
            </div>
            {/* <div onClick={() => handleClick("corporate-visit")} className={` flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:-z-10  before:absolute before:w-0 before:h-full before:top-0 before:left-0 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}><li></li>
              <span>CORPORATE VISIT</span>
            </div> */}
          </ul>
        </div>}
        <Link href="/contact" onClick={handleCloseClick} className={`relative px-3 py-1 text-primary uppercase font-medium rounded-md before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 `}>
          <li></li>
=======
        {openDropdown && (
          <div className=" ">
            <ul className="flex items-center flex-col gap-6">
              <div
                onClick={() => handleClick("events")}
                className={` flex rounded-sm relative px-3 py-1 text-primary  uppercase font-medium before:content-[''] before:bg-secondary  before:-z-10 before:absolute before:w-0 before:h-full before:top-0 before:left-0  hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
              >
                <span>Events</span>
              </div>
              <div
                onClick={() => handleClick("wedding")}
                className={` flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:-z-10  before:absolute before:w-0 before:h-full before:top-0 before:left-0 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}
              >
                <span>Weddings</span>
              </div>
              {/* <div onClick={() => handleClick("corporate-visit")} className={` flex rounded-sm relative px-3 py-1 text-primary uppercase font-medium before:content-[''] before:bg-secondary before:-z-10  before:absolute before:w-0 before:h-full before:top-0 before:left-0 hover:before:w-full hover:before:rounded-sm before:duration-500 hover:scale-90 duration-300`}><li></li>
              <span>CORPORATE VISIT</span>
            </div> */}
            </ul>
          </div>
        )}
        <Link
          href="/contact"
          onClick={handleCloseClick}
          className={`relative px-3 py-1 text-primary uppercase font-medium rounded-md before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 `}
        >
>>>>>>> e151f6e7429c2a7c3b9de12ec62d5a124584ae3a
          <span>Contact</span>
        </Link>
      </ul>
    </div>
  );
}

export default Mobilenav;
