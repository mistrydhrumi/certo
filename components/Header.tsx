"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="relative w-full bg-gradient-to-b from-[#FFFFFF] to-[#E7EFFA]">
            <div className="flex items-center justify-between px-6 lg:px-[120px] py-[24px] w-full">
                {/* Logo */}
                <Link href="/" className="z-30">
                    <Image
                        src="/logo.svg"
                        alt="Certo Logo"
                        width={157}
                        height={54}
                        priority
                        className="w-[130px] sm:w-[148px] h-auto"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="font-inter font-extrabold text-[19px] leading-[25px] gap-[49px] hidden md:flex items-center text-[#02033B]">
                    <Link href="#" className="hover:text-[#4335DE] transition-colors">iPhone</Link>
                    <Link href="#" className="hover:text-[#4335DE] transition-colors">Android</Link>
                    <Link href="#" className="hover:text-[#4335DE] transition-colors">Help</Link>
                    <div className="flex items-center gap-1 cursor-pointer hover:text-[#4335DE] transition-colors">
                        <span>Company</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                    <Link
                        href="#"
                        className="text-white font-inter font-extrabold rounded-full transition bg-[#4335DE] hover:bg-[#362bca] text-[12px] leading-[14px] px-3 py-2 md:text-[13px] md:leading-[16px] md:px-4 md:py-3 lg:text-[15px] lg:leading-[18px] lg:px-5 lg:py-4"
                    >
                        Sign in
                    </Link>
                </nav>

                {/* Mobile Hamburger Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden z-30 text-[#02033B] focus:outline-none p-2"
                    aria-label="Toggle menu"
                >
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Collapse Dropdown Menu with solid background and high z-index */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-[#E7EFFA] shadow-2xl border-t border-slate-200 flex flex-col items-center py-8 gap-6 md:hidden z-30">
                    <Link
                        href="#"
                        onClick={() => setIsOpen(false)}
                        className="font-inter font-extrabold text-[18px] text-[#02033B] hover:text-[#4335DE]"
                    >
                        iPhone
                    </Link>
                    <Link
                        href="#"
                        onClick={() => setIsOpen(false)}
                        className="font-inter font-extrabold text-[18px] text-[#02033B] hover:text-[#4335DE]"
                    >
                        Android
                    </Link>
                    <Link
                        href="#"
                        onClick={() => setIsOpen(false)}
                        className="font-inter font-extrabold text-[18px] text-[#02033B] hover:text-[#4335DE]"
                    >
                        Help
                    </Link>
                    <Link
                        href="#"
                        onClick={() => setIsOpen(false)}
                        className="font-inter font-extrabold text-[18px] text-[#02033B] hover:text-[#4335DE]"
                    >
                        Company
                    </Link>
                    <Link
                        href="#"
                        onClick={() => setIsOpen(false)}
                        className="text-white font-inter font-extrabold text-[15px] px-8 py-3 bg-[#4335DE] rounded-full transition shadow-md"
                    >
                        Sign in
                    </Link>
                </div>
            )}
        </header>
    );
}