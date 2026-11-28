'use client';

import NavBar from "./components/NavBar";
import Image from 'next/image'

import { assets } from '@/assets/assets'
import { shareTech, play, roboto } from '@/app/layout'

export default function Home() {
  return (
    <>
      <NavBar />

      <div id="HomPage" className="w-full px-[13%]">
        <div className="flex w-full h-full flex-col md:flex-row items-center md:items-start rounded-3xl my-15 gap-8">
          <div className="w-full md:w-1/3">
            <Image
              src={assets.temp_photo}
              alt="user"
              className="w-full"
            />
          </div>
          <div className="flex-1">
            <h1 className={`${shareTech.className} text-4xl md:text-5xl font-bold mb-4 text-green-500`}>
                Hey there! I&apos;m Alex.
            </h1>
            <p className={`${play.className} text-lg`}>
                Welcome to my portfolio website. Here, you can check out my work, 
                learn about my skills and experience, and get in touch with me.
            </p>
            <p className={`${play.className} text-lg mt-4`}>
                I&apos;m a game developer and graphics programmer based in Los Angeles.
                Graphics programming is my main focus — it grew out of my love for making
                things look good — but I also have a solid foundation in general game
                programming and software engineering.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}