import React from 'react'
import { RoomsCardProps } from "@/@types/types";
import Image from 'next/image';
import Link from 'next/link';
const RoomCardHome = ({
    title,
    subtitle,
    link,
    images,
    accomodation,
    index,
    src,
    linkto
}: RoomsCardProps) => {
    return (
        <Link href={linkto ? linkto : ""} className='w-full relative aspect-[4/3]'>

            {src &&
                <Image
                    src={src}
                    // priority
                    alt={title}
                    fill
                    className='object-cover'
                />
            }

            <div className='absolute top-0 left-0  w-full h-full  font-medium p-3'>


                <div className='border-2 bg-white/15 border-primary text-[1.2rem] text-[#ffffff] p-2 w-full h-full flex justify-center items-end '>
                    {title}
                </div>
            </div>


        </Link>
    )
}

export default RoomCardHome