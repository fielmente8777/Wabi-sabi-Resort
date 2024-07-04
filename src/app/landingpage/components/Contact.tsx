import React, { useState } from 'react'
import {
    FillFoodService,
    FillLocation,
    FillMail,
    FillMessage,
    FillPhone,
    FillUser,
} from "@/icons/icons";
import axios from "axios";

const Contact = () => {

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
                alert("message sended");
            } else {
                setFormRes(false);
                alert("somethin wrong!");
            }
        } catch (error) {
            console.log(error);
        }

    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col md:absolute md:top-0 gap-4  md:right-32 max-md:px-4 p-6 text-base rounded-lg md:z-10 bg-[#063333]   text-secondary">
            <div className="text-3xl font-semibold">Get A FREE Consultation!</div>
            <div className="flex flex-col justify-center items-start px-4 py-3.5 rounded-sm border border-solid border-[#D1BA97] leading-[162.5%]">
                <div className="flex items-center gap-3">
                    <FillUser />
                    <input
                        type="text"
                        placeholder="Your Name*"
                        className="w-full placeholder:text-secondary outline-none bg-primary"
                        value={userName}
                        onChange={(e) => {
                            setUserName(e.target.value);
                        }}
                    />
                </div>
            </div>
            <div className="flex flex-col justify-center items-start px-4 py-3.5 rounded-sm border border-solid border-[#D1BA97] leading-[162.5%]">
                <div className="flex items-center gap-3">
                    <FillPhone color="#D1BA97" />
                    <input
                        value={userPhone}
                        onChange={(e) => {
                            setUserPhone(e.target.value);
                        }}
                        type="text" placeholder="Phone Number*" className="w-full placeholder:text-secondary outline-none bg-primary" />
                </div>
            </div>
            <div className="flex flex-col justify-center items-start px-4 py-3.5 whitespace-nowrap rounded-sm border border-solid border-[#D1BA97] leading-[162.5%]">
                <div className="flex items-center gap-3">
                    <FillMail color="#D1BA97" />
                    <input
                        value={userEmail}
                        onChange={(e) => {
                            setUserEmail(e.target.value);
                        }}
                        type="text" placeholder="Email*" className="w-full  placeholder:text-secondary outline-none bg-primary" />
                </div>
            </div>
            <div className="flex flex-col justify-center items-start px-4 py-3.5 rounded-sm border border-solid border-[#D1BA97] leading-[162.5%]">
                <div className="flex gap-3">
                    <FillLocation />
                    <input type="text" placeholder="Event Date" className="w-full placeholder:text-secondary outline-none bg-primary" />
                </div>
            </div>
            <div className="flex flex-col justify-center items-start px-4 py-3.5 whitespace-nowrap rounded-sm border border-solid border-[#D1BA97] leading-[162.5%]">
                <div className="flex gap-3 w-full">
                    <FillMessage />
                    <textarea
                        value={userMessage}
                        rows={3}
                        onChange={(e) => {
                            setUserMessage(e.target.value);
                        }}
                        placeholder="Message" className="w-full outline-none bg-primary placeholder:text-secondary" />
                </div>
            </div>

            {formRes ? (
                <button className="border w-full text-center justify-center self-center border-secondary bg-secondary text-md px-8 py-2 text-primary font-semibold rounded-sm hover:bg-transparent hover:text-secondary duration-300 active:scale-75 hover:scale-105">
                    Loading.....
                </button>
            ) : (
                <button className="border w-full text-center justify-center self-center border-secondary bg-secondary text-md px-8 py-2 text-primary font-semibold rounded-sm hover:bg-transparent hover:text-secondary duration-300 active:scale-75 hover:scale-105">
                    SUBMIT
                </button>
            )}
        </form>
    )
}

export default Contact