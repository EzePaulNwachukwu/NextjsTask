"use client"

import React from "react";

function ProfessionalCard({ numb, title, desc }) {
  return (
    <div className="flex items-center justify-center bg-gray-100 my-3  p-10  shadow-2xl">
      <div className="flex items-center justify-center bg-blue-100 min-h-[50px] min-w-[50px] md:min-w-[60px] lg:min-w-[70px] mr-4 rounded">
        <p className="text-blue-600 font-bold text-base md:text-lg lg:text-xl m-0">
          {numb}
        </p>
      </div>

      <div className="text-left">
        <h4 className="font-bold text-base mb-1">
          {title}
        </h4>
        <p className="text-xs text-gray-500 mb-0">
          {desc}
        </p>
      </div>
    </div>
  );
}

export default ProfessionalCard;
