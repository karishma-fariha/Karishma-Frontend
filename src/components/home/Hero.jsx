"use client";
import React from 'react';
import Link from 'next/link';
import { Play } from 'lucide-react'; // For the video icon
import Image from 'next/image';


const Hero = () => {
    return (
        <div className="">
            <section className="relative w-full overflow-hidden bg-hero-pattern">
                {/* <div>
                    <Image src={Texture} alt='texture' height={719} width={1440} />
                </div> */}

                {/* 1. The vignette gradient overlay */}
                <div className="absolute inset-0 bg-hero-vignette z-0"></div>

                {/* 2. Main Content Container */}
                <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-32 flex flex-col items-center text-center">

                    {/* The Timer Pill */}
                    <div className="bg-base-content/5 border border-base-content/10 rounded-full px-4 py-1.5 mb-10 flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        <p className="text-sm font-medium text-base-content/70 tracking-tight">
                            30% off until 4d : 2h : 41m : 17s
                        </p>
                    </div>

                    {/* The Title - Master Focus */}
                    <h1 className="text-5xl md:text-6xl font-semibold text-base-content leading-[1.15] max-w-4xl tracking-tighter mb-6">
                        Master Focus & Get More Done in Less Time
                    </h1>

                    {/* The Subtitle */}
                    <p className="text-lg text-base-content/60 font-medium max-w-2xl leading-relaxed mb-12">
                        A step-by-step system to eliminate procrastination, train your brain for deep work, and boost productivity effortlessly.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 mb-24">
                        <Link href="/enroll" className="btn btn-primary btn-md rounded-xl px-10 normal-case text-lg font-semibold tracking-tight shadow-md">
                            Enroll now
                        </Link>
                        <Link href="/curriculum" className="btn btn-ghost btn-md rounded-xl px-8 normal-case text-lg font-medium text-base-content/70 hover:bg-base-content/10">
                            Curriculum
                        </Link>
                    </div>

                    {/* 3. The Video Player Card */}
                    <div className="relative w-full max-w-5xl group overflow-hidden rounded-[2.5rem] border-4 border-base-content/5 shadow-2xl transition-transform duration-500 hover:scale-[1.01]">
                        {/* Glassmorphism subtle overlay on the video itself */}
                        <div className="absolute inset-0 bg-hero-pattern opacity-40 mix-blend-soft-light z-10"></div>

                        <Image
                            src="/assets/pexels-mizunokozuki-12903131.png" /* Replace with your actual video thumbnail */
                            alt="Productivity Course Video Introduction"
                            height={507}
                            width={901}
                            className="w-full h-auto aspect-video object-cover"
                        />

                        {/* The Play Button (centered) */}
                        <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center h-20 w-20 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/50 group-hover:bg-white/30 transition-all hover:scale-110">
                            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-white text-blue-600 shadow-lg">
                                <Play className="fill-blue-600 ml-1" size={32} />
                            </div>
                        </button>

                        {/* The thin line border at the bottom of the card like in the image */}
                        <div className="absolute bottom-0 left-0 right-0 h-1 z-30 bg-linear-to-r from-transparent via-blue-500 to-transparent"></div>
                    </div>


                </div>
            </section>
        </div>
    );
};

export default Hero;