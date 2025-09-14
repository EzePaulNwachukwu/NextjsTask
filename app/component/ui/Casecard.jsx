"use client"

import React from 'react'

function Casecard({ icon, title, subtitle }) {
  return (
    <div className="h-full text-white bg-neutral-500 pt-[150px] mx-2">
      <div className="text-start p-10 w-4/5  hover:bg-blue-600 ">
        <span className="text-[50px] ">{icon}</span>
        <h6 className="text-xs font-bold mt-5 mb-2">{subtitle}</h6>
        <h2 className="text-base  font-bold">{title}</h2>
      </div>
    </div>
  )
}

export default Casecard
