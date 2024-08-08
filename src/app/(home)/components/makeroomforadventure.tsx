import Link from "next/link";
import React from "react";

function Makeroomforadventure() {
  return (
    <div className="max-w-5xl mx-auto max-md:px-4">
      <div className="bg-primary p-4 md:p-10 rounded-sm ">
      <div className="grid lg:grid-cols-6 gap-6 items-center py-4">
        <div className="md:col-span-4 flex flex-col gap-6">
          <h2 className="text-secondary md:text-start text-center text-3xl font-bold">
            Make room for adventure.
          </h2>
          <p className="text-secondary md:text-start text-center">
            Book your room right now and start your amazing adventure full of
            discoveries and experiences with Wabi Sabi.
          </p>
        </div>
        <div className="flex justify-center lg:justify-end mt-4 md:col-span-2">
          <Link
            // href={link.href}
            href={"https://live.ipms247.com/booking/book-rooms-wabisabiresort"}
            target="_blank"
            className="border border-secondary text-primary bg-secondary text-md px-8 py-2 rounded-sm hover:bg-transparent hover:text-white duration-300 active:scale-75 hover:scale-105"
          >
            {/* {link.label} */}
            Book Now
          </Link>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Makeroomforadventure;
