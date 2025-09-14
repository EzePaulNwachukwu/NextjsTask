"use client"
import React from 'react'

function Button({text}) {
  return (
      <button className="px-6 py-2 bg-blue-600 text-white font-medium  shadow hover:bg-blue-700 transition ">
      {text}
    </button>
  )
}

export default Button