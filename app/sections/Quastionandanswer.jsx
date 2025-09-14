"use client"

import React, { useState } from 'react'
import Talkingabout from './Talkingabout'
import { FaCheck } from 'react-icons/fa'

function Questionandanswer() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const questions = [
    {
      q: "THINK AHEAD AND BOOST YOUR BUSINESS?",
      a: "We provide strategies to help scale your business effectively.",
    },
    {
      q: "HOW CONSULTANCY EXPERTS WORK?",
      a: "We analyze, strategize, and execute growth-driven solutions.",
    },
    {
      q: "WHAT IS THE BEST ADVICE FOR GROWTH?",
      a: "Focus on innovation, customer satisfaction, and smart investments.",
    },
    {
      q: "HOW TO IMPROVE YOUR BUSINESS?",
      a: "Embrace technology and adapt to market changes.",
    },
  ]

  return (
    <div>
  <div className="  mx-auto mt-10 mb-10 px-4 md:w-[80%]">
    <h1 className="text-xl text-center sm:text-2xl md:text-3xl lg:text-4xl font-bold">
      QUESTIONS ANSWERS
    </h1>
    <p className="text-gray-600 text-center text-sm sm:text-base md:text-lg">
      We help our client renew their business.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 ">
      
      <div className="space-y-3 text-xs  w-3/3">
        {questions.map((item, index) => (
          <div
            key={index}
            className="border border-gray-200   bg-white"
          >
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full flex justify-between items-center px-4 py-3 font-bold text-gray-700 text-xs "
            >
              <span>
                <span className="text-blue-600 px-2">{index + 1}</span>
                {item.q}
              </span>
              <span className="text-lg font-light text-blue-600">{openIndex === index ? "-" : "+"}</span>
            </button>
            {openIndex === index && (
              <div className="px-4 py-3 text-gray-600 text-xs ">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className=" mt-10 md:mt-0  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 items-center text-left">
        
        <div className="space-y-3 text-xs  pt-10  text-gray-700 ">
          <p className="flex items-center">
            <span className="text-blue-600 px-2"><FaCheck /></span>
            Consectetur adipiscing elit
          </p>
          <p className="flex items-center">
            <span className="text-blue-600 px-2"><FaCheck /></span>
            Suspendisse suscipit sagittis leo
          </p>
          <p className="flex items-center">
            <span className="text-blue-600 px-2  font-light "><FaCheck /></span>
            Vestibulum dignissim posuere
          </p>
          <p className="flex items-center">
            <span className="text-blue-600 px-2"><FaCheck /></span>
            Reliable growth strategies
          </p>
          <p className="flex items-center">
            <span className="text-blue-600 px-2"><FaCheck /></span>
            Data-driven consultancy insights
          </p>
        </div>

        <div className="bg-blue-600  text-center text-white p-4 mx-5 md:mt-15">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
            30
          </h1>
          <p className="mb-0 text-xs sm:text-sm md:text-base">
            YEARS OF EXPERIENCE
          </p>
        </div>
      </div>
    </div>
  </div>

  <Talkingabout />
</div>

  )
}

export default Questionandanswer
