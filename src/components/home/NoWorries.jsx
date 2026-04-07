"use client";
import React, { useRef } from 'react';
import Image from 'next/image';
import { motion } from "framer-motion"; 

const NoWorries = () => {
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2 
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 }, 
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    // Base Container with Theme Background (bg-base-100) and strict aspect ratio mapping
    <section className="bg-base-100 py-24 px-6 md:px-12 flex flex-col items-center overflow-hidden">
      
      {/* 1. Main Content Grid (1 col on mobile, 2 col on md+) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        
        {/* LEFT SIDE: Large Feature Image */}
        <div 
          className="relative aspect-3/4 w-full max-w-125 mx-auto rounded-4xl overflow-hidden border border-base-content/5 shadow-2xl transition-transform duration-500 hover:scale-[1.01]"
        >
          <Image 
            src="/assets/pexels-mizunokozuki-12903252.png" // Asset path format maintained strictly
            alt="Feature image of user focus"
            fill // Use fill + layout parent for perfect responsiveness
            sizes="(max-w-768px) 100vw, 50vw" // Responsive hinting
            className="object-cover"
          />
        </div>

        {/* RIGHT SIDE: Text & Image Grid */}
        <div className="flex flex-col p-10 text-center md:text-left">
          
          {/* Animated Pill Tag */}
          <div className="self-center md:self-start bg-base-content/5 border border-base-content/10 rounded-full px-4 py-1.5 mb-10 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
            <span className="text-sm font-medium text-base-content/70">
              No Worries
            </span>
          </div>

          {/* Masked Heading Section (Apple style) */}
          <div className="flex justify-center items-center gap-10">
          <div className="relative mb-16">
            <h2 className='text-sm font-medium text-base-content/70 mt-28 mb-8'>The ability to concentrate
            <br /> deeply is the ultimate <br /> productivity hack</h2>
            <h1 className='text-3xl font-medium'>And fortunately it’s <br /> a skill you can train <br /> & develop.</h1>
          </div>

          {/* Staggered Image Grid with Animation Trigger */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible" // Animation triggers when visible in viewport
            className="grid grid-rows-1 sm:grid-rows-3 gap-6 w-full max-w-3xl"
          >
            {[
              "/assets/pexels-mizunokozuki-12903131.png", // Paths maintained strictly
              "/assets/pexels-annushka-ahuja-8055837.png", 
              "/assets/jozsef-hocza-hhASRAL_1io-unsplash 1.png"
            ].map((src, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                // Large circular crop from original image
                className="aspect-square relative rounded-4xl overflow-hidden border border-base-content/5 transition-transform hover:scale-[1.03] duration-500 shadow-xl"
              >
                <Image 
                  src={src} 
                  alt="user portrait" 
                  width={118} // Width hint for optimization
                  height={120} // Height hint for square crop
                  className="object-cover"
                />
              </motion.div>
            ))}
          </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NoWorries;