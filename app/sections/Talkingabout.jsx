
"use client"
import React from 'react'
import Talkingaboutcard from '../component/ui/Talkingaboutcard'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'

function Talkingabout() {
  return (
    <div className="py-2 mt-2 bg-gray-100 my-10">
      <div className="container md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center text-left">

        <div className="p-4  ">
          <h1 className="font-bold text-3xl md:text-3xl lg:text-[40px] leading-snug">
            WHAT THEY ARE TALKING ABOUT?
          </h1>
          <p className="text-[10px] text-gray-600 mt-2">
            Trusted by more than 4,200 customers
          </p>

          <div className="flex gap-3 mt-4">
            <button className="bg-white shadow rounded-full p-3 hover:bg-gray-200 transition">
              <FaArrowLeft />
            </button>
            <button className="bg-white shadow rounded-full p-3 hover:bg-gray-200 transition">
              <FaArrowRight />
            </button>
          </div>
        </div>


          <div >
            <Talkingaboutcard
              text={
                "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque ea nobis ut? Blanditiis atque recusandae saepe sapiente, totam consectetur exercitationem doloremque nesciunt, dolorum, nisi quidem necessitatibus."
              }
              linktext={"TODD HIGGINS"}
              by={"CUSTOMER"}
            />
          </div>

          <div>
            <Talkingaboutcard
              text={
                "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Neque ea nobis ut? Blanditiis atque recusandae saepe sapiente, totam consectetur exercitationem doloremque nesciunt, dolorum, nisi quidem necessitatibus."
              }
              linktext={"JANE DOE"}
              by={"CLIENT"}
            />
          </div>

      </div>
    </div>
  )
}

export default Talkingabout
