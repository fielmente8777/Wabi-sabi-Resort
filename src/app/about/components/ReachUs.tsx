"use client";

import Sectionheading from "@/components/sectionheading/sectionheading";
import { Autoplay } from "swiper/modules";
import { SwiperSlide, Swiper } from "swiper/react";

import "swiper/css";
interface ReachUsProps {
  title?: string;
  items: {
    icon: React.ReactNode;
    title: string;
    description: string;
  }[];
}

const ReachUs: React.FC<ReachUsProps> = ({ title, items }) => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <Sectionheading title={title} />
      {/* grid for desktop */}
      <div className="mt-14 lg:grid grid-cols-3 gap-8 hidden">
        {items.map((item, index) => (
          <div key={index} className="flex flex-col items-center  gap-8">
            <div className="">{item.icon}</div>
            <div className="text-center flex items-center gap-4 flex-col px-3">
              <h3 className="text-2xl font-bold text-[#063333]">
                {item.title}
              </h3>
              <p className="text-base text-[#54647B]">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="lg:hidden mt-9">
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          loop={true}
          speed={1000}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
         
          modules={[Autoplay]}
        >
          {items.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center  gap-8">
                <div className="">{item.icon}</div>
                <div className="text-center flex items-center gap-4 flex-col">
                  <h3 className="text-2xl font-bold text-[#063333]">
                    {item.title}
                  </h3>
                  <p className="text-base text-[#54647B]">{item.description}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ReachUs;
