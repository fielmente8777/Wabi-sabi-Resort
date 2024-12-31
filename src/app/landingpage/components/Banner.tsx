import Image from 'next/image'
import React from 'react'
// import bgImage from "../../../../public/images/landingbg.webp"

const bgImage = "https://eazotel-client-webp-image.s3.ap-south-1.amazonaws.com/wabi-sabi-resort/landingbg.webp"
const Banner = () => {
    return (
        <div className="max-w-7xl mx-auto bg-cover bg-center bg-no-repeat py-14 rounded-xl" style={{ backgroundImage: `url(${bgImage})` }}>
            <div className="max-w-5xl mx-auto flex justify-end items-center max-md:px-5">
                <div className="flex relative flex-col p-3 max-w-full bg-secondary bg-opacity-80 w-[410px] ">
                    <div className='flex flex-col gap-6 px-3 pt-10 pb-12 border border-[#063333]'>
                        <h1 className="text-7xl hur text-[#063333] text-center leading-[74px] max-md:text-4xl max-md:leading-10 ">
                            Discover <br /> Timeless Love
                        </h1>
                        <div className="text-[#063333] text-center leading-7">
                            “Embrace Serenity and Elegance. Your Dream Wedding Awaits at Wabi Sabi
                            Resort”
                        </div>

                        <div className="border justify-center self-center border-primary bg-primary text-md px-8 py-2 text-white rounded-sm hover:bg-transparent hover:text-primary duration-300 active:scale-75 hover:scale-105">
                            Book Now
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner