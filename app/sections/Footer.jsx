"use client"

import React from "react";
import Button from "../component/ui/Button";
import { PHONE_NUMBER, SOCIAL_LINKS, ADDRESS, EMAIL } from "../constant/constant";
import { FaEnvelope, FaLocationArrow,  FaPhone } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-[#0F0D1D] text-[#8F8DA0] py-10 px-6">
            <div className="max-w-5xl mx-auto  grid grid-cols-1 md:grid-cols-3 gap-10 text-white">
                <div>
                    <p className="text-2xl font-bold mb-4">CreatveLogo</p>
                    <p className="text-xs mb-4 text-gray-500 ">
                        Welcome to our consultancy agency, your business growth is our concern.
                    </p>

                    <div className="border-t border-[#2A2836] pt-4 text-sm space-y-2  text-gray-500">
                        <p className="flex hover:text-gray-300" >
                            <FaPhone className="mr-2   text-blue-600" />
                        
                            {PHONE_NUMBER}
                            
                        </p>
                        <p className="flex hover:text-gray-300">
                            <FaEnvelope className="mr-2 text-blue-600" />
                            {EMAIL}
                        </p>
                        <p className="flex hover:text-gray-300">
                            <FaLocationArrow className="mr-2 text-blue-600" />
                            {ADDRESS}
                        </p>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-4">EXPLORE</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <ul className="space-y-2  text-gray-500">
                            <li><a href="#" className="hover:text-gray-300">About</a></li>
                            <li><a href="#" className="hover:text-gray-300">Meet Our Team</a></li>
                            <li><a href="#" className="hover:text-gray-300">Case Studies</a></li>
                            <li><a href="#" className="hover:text-gray-300">Latest News</a></li>
                            <li><a href="#" className="hover:text-gray-300">Contact</a></li>
                        </ul>
                        <ul className="space-y-2  text-gray-500">
                            <li><a href="#" className="hover:text-gray-300">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:text-gray-300">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-gray-300">Refund Policy</a></li>
                            <li><a href="#" className="hover:text-gray-300">Support</a></li>
                        </ul>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-4">NEWSLETTER</h3>
                    <div className="bg-[#06050C] p-4 rounded-lg">
                        <p className="text-sm mb-3  text-gray-500">
                            Subscribe for fastest articles and resources
                        </p>
                        <form className=" bg-[#ffffff] py-2 px-3  mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 items-center text-left">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 pl-3 py-2  bg-[#ffffff] placeholder:bg-white text-gray-500 placeholder:text-xs text-xs focus:outline-none focus:ring-2 focus:ring-white "
                            />
                            <div >
                            <Button text="Register"  />

                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto  mt-10 pt-6 border-t border-[#2A2836] flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm">© 2025 by dev-paul</p>

                <div className="flex gap-4">
                    {SOCIAL_LINKS.map((social, index) => {
                        const Icon = social.icon;
                        return (
                            <a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                            >
                                <Icon size={22} color={social.color} />
                            </a>
                        );
                    })}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
