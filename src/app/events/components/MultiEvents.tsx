import Image from "next/image";
import Link from "next/link";

interface MultiEventsProps {
  src: string;
  title: string;
  subtitle: string;
  time: string;
  description: string[];
  listTitle: string;
  lists: string[];
  link: {
    label: string;
    href: string;
  };
  images: {
    src: string;
    alt: string;
  }[];
  footerNote: string;
  index: number;
}

const MultiEvents: React.FC<MultiEventsProps> = ({
  src,
  title,
  subtitle,
  time,
  description,
  listTitle,
  lists,
  link,
  footerNote,
  index,
}) => {
  console.log(index % 2);
  return (
    <section className="max_screen_width md:py-16 py-10 relative after:absolute after:inset-0 after:bg-[url('/events/Mask.png')] after:bg-no-repeat after:z-[-1] after:bg-cover">
      <div className="max_width md:space-y-16 space-y-10">
        <div className="text-center max-w-4xl mx-auto flex flex-col gap-4 md:gap-5 md:px-2">
          <p className="text-[#282828] text-[1.375rem] font-medium">
            {subtitle}
          </p>
          <h2 className="text-primary md:text-5xl text-3xl font-bold">
            {title}
          </h2>
          <p className="text-[#54647B] md:text-[1.375rem] text-sm font-medium bg-[#D1BA974D] w-fit mx-auto p-2 border border-primary mb-3">
            {time}
          </p>
          <div className="space-y-2">
            {description.map((item, index) => (
              <p
                className="text-[#282828]"
                key={index}
                dangerouslySetInnerHTML={{ __html: item }}
              />
            ))}
          </div>
        </div>
        {/* grid section */}
        <div className="grid md:grid-cols-5 gap-4">
          <div
            className={`md:col-span-3 w-full h-full relative md:aspect-auto aspect-[4/3] ${index % 2 === 0 ? "md:order-2" : ""}`}
          >
            <Image src={src} alt={title} fill className="object-cover" />
          </div>
          <div
            className={`md:col-span-2 flex flex-col gap-6 ${index % 2 === 0 ? "md:order-1" : ""}`}
          >
            <h4 className="text-primary md:text-[2.5rem] text-3xl font-bold">
              {listTitle}
            </h4>
            <ul className="flex flex-col gap-3">
              {lists.map((item, index) => (
                <li
                  key={index}
                  className="text-[#282828] text-lg flex items-center gap-2"
                >
                  <span>
                    <TickIcon />
                  </span>{" "}
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex items-center md:flex-row flex-col md:gap-4 gap-2">
              <Link
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 md:w-fit w-full text-center bg-primary text-nowrap text-white rounded-sm uppercase duration-300 active:scale-75 hover:scale-105"
              >
                {link.label}
              </Link>
              <p className="text-[#282828]">{footerNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MultiEvents;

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
