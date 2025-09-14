"use client"
import React, { useState } from "react";
import { PHONE_NUMBER, SOCIAL_LINKS } from "../constant/constant";
import { FaBars, FaSearch } from "react-icons/fa";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-neutral-700 text-white">
      {/* Top bar */}
      <div className="border-y border-white px-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-1 md:flex-none text-center md:text-left border-r md:border-r border-white pr-5">
            <p className="text-lg font-semibold py-5 md:py-10 ">CreativeLogo</p>
          </div>

          {/* Nav (hidden on mobile) */}
          <div className="hidden md:flex flex-1 justify-around items-center  gap-3 border-r md:border-r border-white">
            <ul className="flex gap-5 font-semibold text-sm lg:text-base py-5 md:py-10">
              <li><a href="#" className="hover:text-gray-300">HOME</a></li>
              <li><a href="#" className="hover:text-gray-300">SERVICE</a></li>
              <li><a href="#" className="hover:text-gray-300">PAGES</a></li>
              <li><a href="#" className="hover:text-gray-300">SHOP</a></li>
              <li><a href="#" className="hover:text-gray-300">BLOG</a></li>
              <li><a href="#" className="hover:text-gray-300">CONTACT</a></li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-3 py-5 md:py-10">
              {SOCIAL_LINKS.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="hover:opacity-80"
                  >
                    <Icon size={22} color={social.color} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 md:flex-none text-center lg:border-r border-white md:py-10 py-5 md:pr-5 ">
            <FaSearch className="mx-auto text-lg font-semibold " />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden justify-center  items-center border-l border-white py-5 px-5 ">
            <button
              className="text-white text-2xl"
              onClick={() => setMenuOpen(true)}
            >
              <FaBars />
            </button>
          </div>

          {/* Contact Info */}
          <div className="w-full md:w-auto  text-center md:text-left md:ml-5   py-5 md:py-10 px-5">
            <p className="text-xs">Need help?</p>
            <p className="font-bold">{PHONE_NUMBER}</p>
          </div>
        </div>
      </div>

      {/* Mobile Offcanvas */}
      {menuOpen && (
        <div className="fixed top-0 right-0 w-64 h-full bg-white text-black shadow-lg z-50">
          <div className="flex justify-between items-center p-4 border-b">
            <h5 className="font-bold">Dev-Paul</h5>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-black text-lg"
            >
              ✕
            </button>
          </div>

          <nav className="p-4">
            <ul className="flex flex-col gap-3 font-semibold">
              <li><a href="#" className="hover:text-neutral-600">HOME</a></li>
              <li><a href="#" className="hover:text-neutral-600">SERVICE</a></li>
              <li><a href="#" className="hover:text-neutral-600">PAGES</a></li>
              <li><a href="#" className="hover:text-neutral-600">SHOP</a></li>
              <li><a href="#" className="hover:text-neutral-600">BLOG</a></li>
              <li><a href="#" className="hover:text-neutral-600">CONTACT</a></li>
            </ul>

            <div className="flex gap-3 mt-5">
              {SOCIAL_LINKS.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="hover:opacity-70"
                  >
                    <Icon size={22} color="#111" />
                  </a>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;