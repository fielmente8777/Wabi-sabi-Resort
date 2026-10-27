import { FillMail, FillPhone } from "@/icons/icons"
import Image from "next/image"
import Link from "next/link"
// import { FaMailBulk } from "react-icons/fa"

const landingHead = ({ img, Alt, phone }) => {
    return (
        <div className="md:pl-16 md:pr-[7.5rem] mx-auto py-4 md:py-8">
            <div className="flex gap-5 items-center justify-between text-base text-[#063333] max-md:flex-wrap max-md:px-5">
                <Link href={"/"} className="relative max-w-20 w-full md:max-w-64 aspect-square md:aspect-[4/1.45] ">
                    <Image
                        priority={true}
                        
                        src={img}
                        alt={Alt}
                        fill
                        className="object-contain"
                    />
                </Link>
                <div className="max-md:hidden flex gap-5 justify-between my-auto max-md:flex-wrap">
                    <Link href={`mailto:resortwabisabi@gmail.com`} className=" flex gap-2 px-5 my-auto whitespace-nowrap bg-white leading-[162.5%]">
                        <FillMail width={25} />
                        <div>resortwabisabi@gmail.com</div>
                    </Link>
                    <Link href={`tel:${phone}`} className="flex gap-2 px-5 py-3 font-medium uppercase rounded-lg border border-solid border-secondary leading-[150%]">
                        <FillPhone />
                        <div>+91 85549 29929</div>
                    </Link>
                </div>


                <div className="md:hidden">
                    <FillPhone />
                </div>
            </div>
        </div>
    )
}

export default landingHead