import React from 'react';
import Logo from './Logo';
import Link from 'next/link';
import NavLink from '../buttons/NavLink';
import { Moon, Sun } from 'lucide-react'; // Import Lucide icons

const Navbar = () => {
    const nav = (
        <>
            <li><NavLink href={"/overview"}>Overview</NavLink></li>
            <li><NavLink href={"/curriculum"}>Curriculum</NavLink></li>
            <li><NavLink href={"/testimonials"}>Testimonials</NavLink></li>
            <li><NavLink href={"/pricing"}>Pricing</NavLink></li>
        </>
    );

    return (
        /* Added 'sticky top-0 z-50' for the float effect 
           Added 'backdrop-blur-md bg-base-100/70' for Glassmorphism
           Added 'border-b border-blue-500/20' for that subtle line
        */
        <div className="sticky top-0 z-50 w-full backdrop-blur-md bg-base-100/70 border-b border-primary/10">
            <div className="navbar">
                <div className="navbar-start">
                    {/* Fixed Dropdown: Visible on small and medium screens (lg:hidden) */}
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow-2xl border border-base-content/10 z-[100]">
                            {nav}
                        </ul>
                    </div>
                    <Logo />
                </div>

                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-2">
                        {nav}
                    </ul>
                </div>

                <div className="navbar-end gap-4">
                    {/* Theme Toggle Button (Glassmorphism style) */}
                    <div className="bg-base-content/5 p-1 rounded-full flex items-center gap-1 border border-base-content/10">
                        <button className="btn btn-ghost btn-circle btn-xs hover:bg-transparent text-base-content">
                            <Moon size={16} strokeWidth={2.5} />
                        </button>
                        <button className="btn btn-circle btn-xs bg-base-content/10 border-none shadow-sm text-base-content">
                            <Sun size={16} strokeWidth={2.5} />
                        </button>
                    </div>

                    <Link className='btn btn-primary py-2 px-6 rounded-xl hidden sm:flex normal-case' href={"/login"}>
                        Enroll now
                    </Link>
                </div>
            </div>
            
            {/* The Linear Gradient Line below the navbar as requested */}
            <div className="h-px w-full bg-linear-to-r from-transparent via-primary/40 to-transparent"></div>
        </div>
    );
};

export default Navbar;