"use client"

import React from "react";
import Button from "../component/ui/Button";


function Banner() {
  return (
<section className="bg-[#3e3e3e] text-white py-12">
  <div className="w-[90%] md:w-[85%] lg:w-[80%] mx-auto px-4">
    <div className="w-full md:w-3/4 lg:w-2/5 text-left space-y-6">
      
      <p className="inline-block bg-[#434B4D] px-3 py-1 text-xs sm:text-sm md:text-base lg:text-lg uppercase tracking-wide">
        WELCOME TO CODESHAPER
      </p>

      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-snug md:leading-tight">
        CONSULTING FOR EVERY BUSINESS
      </h1>

      <div>
        <Button text="DISCOVER MORE" />
      </div>
    </div>
  </div>
</section>

  );
}

export default Banner;
