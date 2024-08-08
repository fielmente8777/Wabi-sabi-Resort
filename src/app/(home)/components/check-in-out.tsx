"use client";
import React, { useState, useEffect, useRef } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "@/icons/icons";

const Checkinout: React.FC = () => {
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [checkinType, setCheckinType] = useState<"text" | "date">("text");
  const [checkoutType, setCheckoutType] = useState<"text" | "date">("text");
  const [checkinDate, setCheckinDate] = useState("");
  const [checkoutDate, setCheckoutDate] = useState("");
  const [formattedCheckinDate, setFormattedCheckinDate] = useState("");
  const [formattedCheckoutDate, setFormattedCheckoutDate] = useState("");
  const checkinInputRef = useRef<HTMLInputElement>(null);
  const checkoutInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const today = new Date();
    const formattedToday = format(today, "MMMM dd, yyyy");
    const isoToday = format(today, "MMMM dd, yyyy");
    setCheckinDate(isoToday);
    setCheckoutDate(isoToday);
    setFormattedCheckinDate(formattedToday);
    setFormattedCheckoutDate(formattedToday);
  }, []);

  const handleDateChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setDate: React.Dispatch<React.SetStateAction<string>>,
    setFormattedDate: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const newDate = new Date(e.target.value);
    setDate(e.target.value);
    setFormattedDate(format(newDate, "MMMM dd, yyyy"));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 bg-secondary rounded-sm shadow-lg">
      <div className="grid lg:grid-cols-2 items-center gap-4">
        <div className="flex md:flex-row flex-col gap-2">
          <div className="w-full flex flex-col gap-2 relative">
            <span className="text-md font-semibold text-primary">CHECK IN</span>
            <input
              type={checkinType}
              value={checkinDate}
              placeholder={formattedCheckinDate}
              className="w-full p-2 rounded-sm outline-none placeholder:text-primary appearance-none"
              onFocus={() => setCheckinType("date")}
              onBlur={() => setCheckinType("text")}
              onChange={(e) =>
                handleDateChange(e, setCheckinDate, setFormattedCheckinDate)
              }
              ref={checkinInputRef}
            />
            <div
              className="absolute right-3 top-10 h-5 w-5 text-primary cursor-pointer"
              onClick={() => checkinInputRef.current?.focus()}
            >
              <CalendarIcon />
            </div>
          </div>
          <div className="w-full flex flex-col gap-2 relative">
            <span className="text-md font-semibold text-primary">
              CHECK OUT
            </span>
            <input
              type={checkoutType}
              value={checkoutDate}
              placeholder={formattedCheckoutDate}
              className="w-full p-2 rounded-sm outline-none placeholder:text-primary appearance-none"
              onFocus={() => setCheckoutType("date")}
              onBlur={() => setCheckoutType("text")}
              onChange={(e) =>
                handleDateChange(e, setCheckoutDate, setFormattedCheckoutDate)
              }
              ref={checkoutInputRef}
            />
            <div
              className="absolute right-3 top-10 h-5 w-5 text-primary cursor-pointer"
              onClick={() => checkoutInputRef.current?.focus()}
            >
              <CalendarIcon />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 items-center gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-md font-semibold text-primary">Adults</span>
            <div className="w-full bg-white py-2 rounded-sm flex justify-center items-center gap-2">
              <button
                className="bg-primary px-2 text-white"
                onClick={() => setAdults(adults > 1 ? adults - 1 : 1)}
              >
                -
              </button>
              <input
                type="text"
                readOnly
                value={adults}
                className="w-10 outline-none text-center"
              />
              <button
                className="bg-primary px-2 text-white"
                onClick={() => setAdults(adults + 1)}
              >
                +
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-md font-semibold text-primary">Children</span>
            <div className="w-full bg-white py-2 rounded-sm flex justify-center items-center gap-2">
              <button
                className="bg-primary px-2 text-white"
                onClick={() => setChildren(children > 0 ? children - 1 : 0)}
              >
                -
              </button>
              <input
                type="text"
                readOnly
                value={children}
                className="w-10 outline-none text-center"
              />
              <button
                className="bg-primary px-2 text-white"
                onClick={() => setChildren(children + 1)}
              >
                +
              </button>
            </div>
          </div>

          <div className="flex mt-[2.2rem]">
            <button className="w-full bg-primary px-6 py-[0.4rem] text-white text-md hover:bg-transparent hover:text-primary duration-300 border border-primary">
              BOOK NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkinout;
