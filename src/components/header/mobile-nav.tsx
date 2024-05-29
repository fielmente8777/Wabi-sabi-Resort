import Link from "next/link";
import React from "react";

function Mobilenav({ links, open, setOpen }: any) {
  return (
    <div className="fixed top-0 left-0 w-full h-screen bg-secondary z-40 flex justify-center items-center">
      <ul className="flex flex-col gap-6 items-center">
        {links.map((item: any, index: number) => (
          <li
            key={index}
            onClick={() => setOpen(!open)}
            className="relative px-3 py-1 text-primary uppercase font-medium rounded-md before:content-[''] before:bg-secondary before:absolute before:w-0 before:h-full before:top-0 before:left-0 before:-z-10 hover:before:w-full hover:before:rounded-sm before:duration-500 "
          >
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Mobilenav;
