"use client"

import React from 'react'

function Rate({ icon, title, desc }) {
  return (
    <div className="flex items-center gap-4 shadow p-5 ">
      <span className="text-blue-600 text-xl p-2 bg-blue-50 rounded">
        {icon}
      </span>

      <div>
        <h5 className="text-start font-bold text-sm">{title}</h5>
        <p className="text-start text-xs text-gray-600">{desc}</p>
      </div>
    </div>
  )
}

export default Rate
