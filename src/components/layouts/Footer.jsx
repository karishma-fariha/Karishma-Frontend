import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="w-full bg-base-100 pt-20 pb-10 px-6 lg:px-10">
      <div className="">
        
        {/* UPPER SECTION: Branding & CTA Card */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          
          {/* Left Side: Branding */}
          <div className="max-w-md">
            <h2 className="text-4xl md:text-5xl font-semibold text-base-content leading-tight tracking-tight mb-4">
              The Deep <br /> Work Blueprint
            </h2>
            <p className="text-lg text-base-content/50 font-medium">
              Master Focus & Get More Done in Less Time
            </p>
          </div>

          {/* Right Side: Blue CTA Card */}
          <div className="relative w-full max-w-sm bg-primary rounded-[2.5rem] p-8 flex flex-col justify-between min-h-55 shadow-xl overflow-hidden group cursor-pointer transition-transform hover:scale-[1.02]">
            <div className="flex justify-between items-start">
              {/* Overlapping Avatars */}
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 w-12 rounded-full border-2 border-primary overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="student" className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
              
              {/* Circular Arrow Button */}
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-primary transition-transform group-hover:translate-x-1">
                <ArrowRight size={24} strokeWidth={2.5} />
              </div>
            </div>

            <p className="text-white text-xl font-semibold tracking-tight mt-auto">
              Join with 5K other students
            </p>
          </div>
        </div>

        {/* GLOWING DIVIDER */}
        <div className="relative w-full h-px bg-white/5 mb-8">
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-blue-500/50 to-transparent"></div>
        </div>

        {/* BOTTOM SECTION: Copyright & Links */}
        <div className="flex flex-col-reverse md:flex-row justify-between items-center md:gap-6">
          <p className="text-base-content/40 text-sm font-medium">
            © Copyright 2024, All Rights Reserved
          </p>
          
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {['Terms & conditions', 'Refund policy', 'Pricing', 'Support'].map((link) => (
              <li key={link}>
                <a href="#" className="text-sm font-medium text-base-content/60 hover:text-primary transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;