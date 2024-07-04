"use client"
import Sectionheading from "@/components/sectionheading/sectionheading"
import Image from "next/image";
import Link from "next/link";


import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';


// import required modules
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import c1 from "../../../../public/images/22 1 (1)_8_11zon.png"
import { CircleLeftArrow, CircleRightArrow, RightArrow } from "@/icons/icons";

import PreweddingEvents from "../../../../public/images/1 1289507549_1_11zon.png";
import Engagement from "../../../../public/images/11 1_6_11zon.png";
import Tilak from "../../../../public/images/2 1160819414_4_11zon.png";
import Haldi from "../../../../public/images/22 1 (1)_8_11zon.png";
import Mehandi from "../../../../public/images/1 1289507551_3_11zon.png";
import Sangeet from "../../../../public/images/11 2_7_11zon.png"
import Wedding from "../../../../public/images/1 1289507550_2_11zon.png";
import Reception from "../../../../public/images/2 1160819415_5_11zon.png"


const Slider = () => {


    const cImage = [
        { src: PreweddingEvents, width: 800, height: 600 },
        { src: Engagement, width: 800, height: 600 },
        { src: Tilak, width: 800, height: 600 },
        { src: Haldi, width: 800, height: 600 },
        { src: Mehandi, width: 800, height: 600 },
        { src: Sangeet, width: 800, height: 600 },
        { src: Wedding, width: 800, height: 600 },
        { src: Reception, width: 800, height: 600 },
    ];



    return (
        <div className="max-w-7xl mx-auto px-4">
            <Sectionheading title={"What We Offer"} />




            <div className="mt-10 flex flex-wrap w-full">
                <div className="w-full">
                    <div
                        className="wow fadeInUp mx-auto overflow-hidden rounded-md"
                        data-wow-delay=".15s"
                    >
                        <Swiper
                            autoplay={{
                                delay: 1000,
                            }}
                            loop={true}
                            effect={'coverflow'}
                            // pagination={{
                            //     clickable: true,
                            // }}
                            navigation={{
                                nextEl: ".next",
                                prevEl: ".prev",
                            }}
                            // grabCursor={true}
                            centeredSlides={true}
                            slidesPerView={'auto'}
                            breakpoints={{
                                640: {
                                    slidesPerView: 1,
                                    spaceBetween: 0,
                                },
                                768: {
                                    slidesPerView: 2,
                                    spaceBetween: 40,
                                },
                                1024: {
                                    slidesPerView: 2,
                                    spaceBetween: 50,
                                },
                            }}
                            coverflowEffect={{
                                rotate: 0,
                                stretch: 100,
                                depth: 600,
                                modifier: 1,
                                // slideShadows: true,

                            }}
                            modules={[Autoplay, EffectCoverflow, Navigation,]}
                            className="mySwiper"
                        >
                            {cImage.map((img, index) => (
                                <SwiperSlide key={index} className="h-full">

                                    <Image
                                        src={img.src}
                                        alt={`image${index}`}
                                        width={img.width}
                                        height={img.height}
                                        className="h-full w-full object-fill rounded-xl"
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        {/* <div className="mt-4 flex justify-center gap-4">
                            <div
                                className={`active:scale-50 duration-300 cursor-pointer prev`}
                            >
                                <CircleLeftArrow />
                            </div>
                            <div
                                className={`active:scale-50 duration-300 cursor-pointer next`}
                            >
                                <CircleRightArrow />
                            </div>
                        </div> */}

                    </div>
                </div>

                <div className="w-full mt-5 text-[24px] font-semibold text-[#063333] text-center"> Pre-Wedding Events</div>


            </div>



        </div>
    )
}

export default Slider