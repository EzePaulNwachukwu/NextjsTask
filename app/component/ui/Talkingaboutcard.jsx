"use client"

import React from 'react'

function Talkingaboutcard({ text, linktext, by }) {
  return (
    <div className="bg-white p-6 shadow h-full w-full pb-10">
      <div className="text-left">
        <p className=" text-gray-600 text-xs mb-5">{text}</p>

        <a
          href="#"
          className="font-bold text-blue-600 hover:text-blue-800 transition-colors mb-2"
        >
          {linktext}
        </a>

        <p className="text-[10px] text-gray-500 mt-1">{by}</p>
      </div>
    </div>
  )
}

export default Talkingaboutcard
