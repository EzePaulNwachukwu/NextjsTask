"use client"
import React from 'react'
function Experiencecard() {
  return (
    <div className="bg-black text-white  sm:p-8 md:p-5 shadow-md h-full">
      <div className="flex items-center justify-between gap-4 px-2 py-5">

        <div>
          <h4 className="font-bold text-sm sm:text-sm md:text-xl lg:text-2xl mb-2 leading-snug">
            WEALTH <br /> MANAGEMENT
          </h4>
          <small className="text-gray-400 cursor-pointer hover:text-blue-400 transition text-xs sm:text-sm md:text-xs">
            READ MORE
          </small>
        </div>

        <div className="flex-shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20"
            viewBox="0 0 24 24"
            fill="#2f6af3"
          >
            <path d="M12 2l9.51 6.91-3.63 11.18H6.12L2.49 8.91 12 2z" />
          </svg>
        </div>

      </div>
    </div>

  );
}

export default Experiencecard;
