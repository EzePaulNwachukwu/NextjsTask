"use client"

import React from 'react'

function Rating({ icon, rate, text }) {
  return (
    <div className="text-center">
      <span className="text-blue-600 bg-black text-5xl p-3 rounded inline-block">
        {icon}
      </span>

      <h1 className="py-3 text-2xl font-bold">{rate}</h1>

      <p className="text-[8px]">{text}</p>
    </div>
  )
}

export default Rating
