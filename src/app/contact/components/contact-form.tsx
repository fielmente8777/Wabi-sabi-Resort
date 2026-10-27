"use client";

import React, { useState } from "react";
import axios from "axios";
import Link from "next/link";

function ContactForm() {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [formRes, setFormRes] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormRes(true);
    try {
      const { data } = await axios.post(
        `https://nexon.eazotel.com/eazotel/addcontacts`,
        {
          Domain: "wabisabiresort", // Replace with your actual domain value
          email: userEmail,
          Name: userName,
          Contact: userPhone,
          // Subject: userMessage,
          Description: userMessage,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (data.Status) {
        setFormRes(true);
        setUserName("");
        setUserEmail("");
        setUserMessage("");
        setUserPhone("");
        setFormRes(false);
        alert("message sent");
      } else {
        setFormRes(false);
        alert("somethin wrong!");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="flex flex-col gap-3">
            <h2 className="text-primary md:text-3xl text-2xl font-semibold">
              Contact Details
            </h2>

            {/* <div className="grid grid-cols-2 text-text-light md:grid-cols-3 lg:grid-cols-4">
              For Enquiry:
              <Link
                href={"tel:+8554929929"}
                className="flex gap-5 text-md text-text-light font-normal"
              >
                <span className="text-primary">8554929929</span>
              </Link>
            </div> */}
            <div className="flex items-center gap-1 text-text-light">
              For Enquiry:
              <Link
                href={"tel:+8554929929"}
                className="flex gap-5 text-md text-text-light font-normal"
              >
                <span className="text-primary">8554929929</span>
              </Link>
            </div>
            
            {/* <div className="flex items-center gap-1 text-text-light">
              For Weddings & Corporates:
              <Link
                href={"tel:+918908917373"}
                className="flex gap-5 text-md text-text-light font-normal"
              >
                <span className="text-primary">8908917373</span>
              </Link>
            </div> */}
            <div className="flex items-center gap-1 text-text-light">
              Email:
              <Link
                href={"mailto:resortwabisabi@gmail.com"}
                className="flex gap-5 text-md text-text-light font-normal"
              >
                <span className="text-primary">resortwabisabi@gmail.com</span>
              </Link>
              /
              <Link
                href={"mailto:sales@amhotels.in"}
                className="flex gap-5 text-md text-text-light font-normal"
              >
                <span className="text-primary">sales@amhotels.in</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-8">
            <h2 className="text-primary md:text-3xl text-2xl font-semibold">
              Address
            </h2>
            <p className="text-md text-text-light max-w-2xl">
              <Link href={"/"} className="text-primary  ">
                Wabi-Sabi Resort, Gat - 853, Murambi Gaon, Wadiware Right Turn
                from Wadiware-avarii Road, Wadiware, Tal - Igatpuri, Dist,
                Nashik, Maharashtra 422403
              </Link>
            </p>
          </div>
        </div>
        <div className="lg:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="p-4 md:p-5 bg-secondary rounded-sm"
          >
            <h2 className="text-2xl font-bold text-primary capitalize ">
              Get in Touch
            </h2>
            <div className="mt-5 flex flex-col gap-5">
              {/* Name And Phone*** */}
              <div className="grid sm:grid-cols-1 gap-5 w-full">
                <div className="bg-white py-4 px-3">
                  <div className="flex gap-4 items-center">
                    <div>
                      {/* <FaUser className="text-[1.6rem] text-[#8E7861]" />
                       */}
                    </div>
                    <input
                      type="text"
                      required
                      text-text-light
                      className="w-full h-full text-text-light bg-transparent outline-none text-md font-normal"
                      placeholder="Your Name*"
                      value={userName}
                      onChange={(e) => {
                        setUserName(e.target.value);
                      }}
                    />
                  </div>
                </div>
                <div className="bg-white py-4 px-3">
                  <div className="flex gap-4 items-center">
                    <div>
                      {/* <FaPhoneAlt className="text-[1.6rem] text-[#8E7861]" /> */}
                    </div>
                    <input
                      type="number"
                      required
                      className="w-full h-full text-text-light bg-transparent outline-none text-md font-normal"
                      placeholder="Your Phone Number*"
                      value={userPhone}
                      onChange={(e) => {
                        setUserPhone(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Mail and Addres** */}
              <div className="grid sm:grid-cols-1 gap-5 w-full">
                <div className="bg-white py-4 px-3">
                  <div className="flex gap-4 items-center">
                    <div>
                      {/* <IoMailOpen className="text-[1.6rem] text-[#8E7861]" /> */}
                    </div>
                    <input
                      type="email"
                      required
                      className="w-full h-full text-text-light bg-transparent outline-none text-md font-normal"
                      placeholder="Your Email*"
                      value={userEmail}
                      onChange={(e) => {
                        setUserEmail(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Message**** */}
              <div className="w-full">
                <div className="bg-white py-4 px-3">
                  <div className="flex gap-4">
                    <div>
                      {/* <FaMessage className="text-[1.6rem] text-[#8E7861] mt-1" /> */}
                    </div>
                    <textarea
                      required
                      rows={8}
                      className="w-full h-full text-text-light bg-transparent outline-none text-md font-normal"
                      placeholder="Message*"
                      value={userMessage}
                      onChange={(e) => {
                        setUserMessage(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-3">
              {formRes ? (
                <button className="w-full bg-primary text-white py-4 flex justify-center capitalize font-medium items-center gap-3">
                  Loading.....
                </button>
              ) : (
                <button className="w-full bg-primary text-white py-4 flex justify-center capitalize font-medium items-center gap-3">
                  SUBMIT
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="mt-10">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3752.6985140451584!2d73.63611231100026!3d19.852705527053118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd8d3a9975f549%3A0x43e791e38e708b2!2sWabi-Sabi%20Resort!5e0!3m2!1sen!2sin!4v1716705204703!5m2!1sen!2sin"
          width="100%"
          height="450"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}

export default ContactForm;
