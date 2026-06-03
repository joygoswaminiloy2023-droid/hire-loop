"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import CtaBg from '@/images/cta-bg.png';

export default function Footer() {
  return (
    <footer className="w-full bg-[#06070B] text-[#94A3B8] font-sans relative overflow-hidden  mt-auto">

      {/* =========================================================================
          1. PRE-FOOTER CTA SECTION
          ========================================================================= */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center text-center py-24 px-6 overflow-hidden">

        {/* Globe dome image — centered, full width, prominent */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Image
            src={CtaBg}
            alt=""
            fill
            className="object-cover object-center opacity-100"
            priority
          />
        </div>

        {/* Mesh grid overlay */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-[200%] bg-[linear-gradient(to_right,#1f293718_1px,transparent_1px),linear-gradient(to_bottom,#1f293718_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-[1]" />

        {/* Dark fade at top and bottom to blend with page */}
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#1a2c72] to-transparent z-[2] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0b1641] to-transparent z-[2] pointer-events-none" />

        {/* CTA Content */}
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4 leading-tight">
            Your next role is<br />already looking for you
          </h2>
          <p className="text-[14px] text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
            Build a profile in three minutes. The matches start arriving tomorrow morning.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/Signup"
              className="w-full sm:w-auto bg-white hover:bg-gray-100 text-black px-6 py-3 rounded-lg text-[14px] font-medium tracking-wide transition-all shadow-lg text-center"
            >
              Create a free account
            </Link>
            <Link
              href="/pricing"
              className="w-full sm:w-auto bg-[#161824]/80 hover:bg-[#1E2235] text-gray-300 border border-gray-700 px-6 py-3 rounded-lg text-[14px] font-medium tracking-wide transition-all text-center"
            >
              View pricing
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. MAIN FOOTER LINKS CONTAINER
          ========================================================================= */}
      <div className="max-w-7xl mx-auto px-6 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-4 border-b border-gray-900 pb-16">

          {/* Brand/Logo Grid Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-1 text-xl font-bold tracking-tight">
              <span className="text-[#3B82F6]">hire</span>
              <span className="text-[#F97316] relative flex items-center">
                l
                <span className="inline-block w-2.5 h-2.5 rounded-full border-[2.5px] border-[#F97316] mx-[1px]"></span>
                <span className="inline-block w-2.5 h-2.5 rounded-full border-[2.5px] border-[#F97316] mx-[1px]"></span>
                p
              </span>
            </Link>
            <p className="text-[13px] text-gray-500 leading-relaxed max-w-xs">
              The AI-native career platform. Built for people who take their work seriously.
            </p>
          </div>

          {/* Nav Links */}
          <div className="grid grid-cols-3 gap-4 md:col-span-7">

            {/* Product Column */}
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-semibold text-gray-400 tracking-wider uppercase">Product</h4>
              <div className="flex flex-col gap-3 text-[13px]">
                <Link href="#" className="hover:text-white text-gray-500 transition-colors">Job discovery</Link>
                <Link href="#" className="hover:text-white text-gray-500 transition-colors">Worker AI</Link>
                <Link href="#" className="hover:text-white text-gray-500 transition-colors">Companies</Link>
                <Link href="#" className="hover:text-white text-gray-500 transition-colors">Salary data</Link>
              </div>
            </div>

            {/* Navigations Column */}
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-semibold text-gray-400 tracking-wider uppercase">Navigations</h4>
              <div className="flex flex-col gap-3 text-[13px]">
                <Link href="#" className="hover:text-white text-gray-500 transition-colors">Help center</Link>
                <Link href="#" className="hover:text-white text-gray-500 transition-colors">Career library</Link>
                <Link href="#" className="hover:text-white text-gray-500 transition-colors">Contact</Link>
              </div>
            </div>

            {/* Resources Column */}
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-semibold text-gray-400 tracking-wider uppercase">Resources</h4>
              <div className="flex flex-col gap-3 text-[13px]">
                <Link href="#" className="hover:text-white text-gray-500 transition-colors">Brand Guideline</Link>
                <Link href="#" className="hover:text-white text-gray-500 transition-colors">Newsroom</Link>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            3. BOTTOM BAR
            ========================================================================= */}
        <div className="pt-8 flex flex-col-reverse sm:flex-row justify-between items-center gap-4 text-[12px] text-gray-600">

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-[#11131F] flex items-center justify-center hover:text-white text-gray-500 border border-gray-800/40 transition-colors">
              <FaFacebookF size={13} />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-[#11131F] flex items-center justify-center hover:text-white text-gray-500 border border-gray-800/40 transition-colors">
              <RiTwitterXFill size={13} />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-[#11131F] flex items-center justify-center hover:text-white text-gray-500 border border-gray-800/40 transition-colors">
              <FaLinkedinIn size={13} />
            </a>
          </div>

          {/* Legal */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-right">
            <span>Copyright 2024 — Programming Hero</span>
            <Link href="#" className="hover:text-gray-400 transition-colors">Terms & Policy</Link>
            <Link href="#" className="hover:text-gray-400 transition-colors">Privacy Guideline</Link>
          </div>

        </div>
      </div>
    </footer>
  );
}