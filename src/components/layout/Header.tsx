"use client";

import Image from "next/image";
import React, { useState } from "react";
import logo from "public/logo.png";
import Wrapper from "@/components/shared/Wrapper";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="h-auto z-20 sticky inset-0 backdrop-blur-md py-3 bg-white bg-opacity-90 font-manrope border-b ">
      <Wrapper>
        <div className="flex justify-between items-center py-4 ">
          {/* Logo */}
          <Link className="hover:text-teal-700 duration-300" href="/">
            <div className="flex items-center">
              <Image src={logo} alt="Panaverse dao" className="w-auto h-8" />
            </div>
          </Link>

          {/* Desktop Navigation (only lg) */}
          <ul className="hidden lg:flex items-center duration-300  gap-x-8 text-base">
            <li className="relative group cursor-pointer hover:text-teal-700">
              <div className="flex gap-x-2 items-center">
                <p>Courses</p>
                <svg
                  width="9"
                  height="7"
                  viewBox="0 0 9 7"
                  fill="none"
                  className="h-3 w-3 text-gray-700 group-hover:text-teal-700 mt-0.5"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 1.55554L4.5 5.44443L8 1.55554"
                    stroke="black"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </li>

            <Link className="hover:text-teal-700 duration-300" href="/blogs">
              <li>Blogs</li>
            </Link>

            <Link className="hover:text-teal-700 duration-300" href="/videos">
              <li>Videos</li>
            </Link>
          </ul>

          {/* Hamburger Button (show on < lg) */}
          <button
            onClick={() => setOpen(!open)}
            className="block lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Wrapper>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t shadow-sm">
          <ul className="flex flex-col gap-y-4 p-4 text-lg">
            <li className="cursor-pointer hover:text-teal-700">Courses</li>

            <Link className="hover:text-teal-700 duration-300" href="/blogs">
              <li>Blogs</li>
            </Link>

            <Link className="hover:text-teal-700 duration-300" href="/videos">
              <li>Videos</li>
            </Link>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
