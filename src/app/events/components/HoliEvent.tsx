import Image from "next/image";
import Link from "next/link";

interface HoliEventProps {
  src: string;
  title: string;
  link: {
    label: string;
    href: string;
  };
  note: string;
  lists: {
    title: string;
    description: string;
  }[];
}

const HoliEvent: React.FC<HoliEventProps> = ({
  src,
  title,
  link,
  note,
  lists,
}) => {
  return (
    <section className="max_screen_width">
      <div className="w-full relative md:aspect-[4/2] aspect-[4/6] md:max_width">
        <Image src={src} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 z-10 flex justify-center items-center px-4">
          <div className=" md:max-w-[550px] mx-auto flex flex-col gap-4 md:px-10 p-6 bg-[#FFFCF8E0] border-4 border-secondary">
            <h2 className="text-primary md:text-5xl text-3xl text-center font-bold">
              {title}
            </h2>

            <div className="flex flex-col gap-3 mt-4">
              {lists.map((list, index) => (
                <div key={index} className="flex gap-2">
                  <span>
                    <TickIcon />
                  </span>
                  <div className="">
                    <h3 className="text-[#282828] font-bold">{list.title}</h3>
                    <p className="text-[#282828]">{list.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 w-full text-center bg-primary text-nowrap text-white rounded-sm uppercase duration-300 active:scale-75 hover:scale-105"
            >
              {link.label}
            </Link>
            <p className="text-[#282828] text-center">{note}</p>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HoliEvent;

export const TickIcon = () => (
  <svg
    width={26}
    height={26}
    viewBox="0 0 26 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24.9167 13L22.2733 9.9775L22.6417 5.98L18.7308 5.09167L16.6833 1.625L13 3.20667L9.31667 1.625L7.26917 5.08083L3.35833 5.95833L3.72667 9.96667L1.08333 13L3.72667 16.0225L3.35833 20.0308L7.26917 20.9192L9.31667 24.375L13 22.7825L16.6833 24.3642L18.7308 20.9083L22.6417 20.02L22.2733 16.0225L24.9167 13ZM10.9308 18.1133L6.81417 13.9858L8.4175 12.3825L10.9308 14.9067L17.2683 8.5475L18.8717 10.1508L10.9308 18.1133Z"
      fill="#FFCE83"
    />
  </svg>
);
