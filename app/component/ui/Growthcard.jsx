"use client"

import React from "react";

function Growthcard({ tex }) {
  return (
    <div className="bg-[#F2F4F8] shadow-xl p-13">
      <div className="text-center  ">
        <h1 className="text-lg font-bold text-black  hover:text-blue-600">{tex}</h1>
      </div>
    </div>
  );
}

export default Growthcard;
