"use client";
import React, { useRef } from 'react';
import { motion } from "framer-motion";
import Image from 'next/image';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// Register ScrollTrigger to make the animation loop based on scroll position
gsap.registerPlugin(ScrollTrigger);

const ProblemSection = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  // --- Animation Layer 1: GSAP (Word Color Loop) ---
  useGSAP(() => {
    // If the text exists, we will 'split' it by word
    if (!textRef.current) return;

    // Use a native JS split for maximum efficiency 
    const words = textRef.current.innerText.split(' ');
    textRef.current.innerHTML = words
      .map(word => `<span class='split-word'>${word}</span>`)
      .map(word => `${word} `)
      .join('');

    // Select the new word spans
    const wordSpans = gsap.utils.toArray('.split-word');

    // Create the Timeline (Gray to White Loop on Scroll)
    gsap.to(wordSpans, {
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 80%", // Animation starts when text top hits 80% of viewport
        end: "bottom 50%", // Ends when bottom hits 50%
        scrub: true, // Smoothly links the animation to the scroll
      },
      color: "var(--color-base-content)", // Changes from base-content/60 to full base-content (white)
      opacity: 1, // Optional: ensure they are fully opaque
      stagger: 0.1, // Small delay between words
      ease: "power2.out",
    });
  }, { scope: containerRef }); // Context scoping helps keep Next.js safe

  // --- Animation Layer 2: Framer Motion (Staggered Images) ---
  const imageContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2 // Delay between images
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
  };

  return (
    // Base Container with Theme Background (bg-base-100)
    <section ref={containerRef} className="bg-base-100 py-24 px-6 md:px-12 flex flex-col items-center overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        
        {/* Animated Pill Tag */}
        <div className="bg-base-content/5 border border-base-content/10 rounded-full px-4 py-1.5 mb-10 flex items-center gap-2">
          {/* Using THEME Primary Color (no blue-500 raw color!) */}
          <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]"></span>
          <span className="text-sm font-medium text-base-content/70">
            Are Distractions Holding You Back?
          </span>
        </div>

        {/* Text Section (Word Animation Trigger) */}
        {/* Uses text-base-content/60 as the base (gray) state */}
        <h2 
          ref={textRef}
          className="text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight text-[#dfe2e54d] mb-16 max-w-4xl"
        >
          If you struggle to focus, feel overwhelmed by endless tasks, or procrastinate instead of making progress, you’re not alone.
        </h2>

        {/* Image Grid (Staggered Entry) */}
        {/* We use grid for better responsiveness, matching aspect ratios */}
        <motion.div 
          variants={imageContainerVariants}
          initial="hidden"
          whileInView="visible" // Animation triggers when visible in viewport
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl"
        >
          {[
            "/assets/pexels-tima-miroshnichenko-4841694.png",
            "/assets/pexels-a-darmel-7710219.png", // Reuse existing path for task purposes
            "/assets/pexels-anthonyshkraba-production-8278849.png"
          ].map((src, idx) => (
            <motion.div 
              key={idx} 
              variants={imageVariants}
              className="aspect-square relative rounded-4xl overflow-hidden border border-base-content/5 transition-transform hover:scale-[1.03] duration-500 shadow-xl"
            >
              <Image 
                src={src} 
                alt="user portrait" 
                fill // Use fill + layout parent for perfect responsiveness
                sizes="(max-w-768px) 100vw, 33vw" // Responsive hinting
                className="object-cover grayscale-[0.2]"
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default ProblemSection;