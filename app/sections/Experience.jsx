import React from "react";
import Experiencecard from "../component/ui/Experiencecard";
import ProfessionalCard from "../component/ui/ProfessionalCard";
import { FaArrowLeft, FaArrowRight, FaPhone, FaPlay } from "react-icons/fa";
import { PHONE_NUMBER } from "../constant/constant";

function Experience() {
  return (
<div>
  <div className="bg-[#0F0D1D]">
    <div className="text-white text-start pt-10  md:w-[80%] mx-auto px-6">
      <h1 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
        REAL-WORLD EXPERIENCE
      </h1>
      <p className="text-center text-gray-400 mt-2 text-sm sm:text-base md:text-lg">
        Best business consulting firm you can count on
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        <Experiencecard />
        <Experiencecard />
        <Experiencecard />
      </div>

      <div className="py-10">
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="flex-1 border-b border-gray-700"></span>
          <span className="font-bold text-sm  ">
            MEET THE PARTNERS
          </span>
          <span className="flex-1 border-b border-gray-700"></span>
        </div>

        <div className="flex justify-between items-center my-5">
          <button className="p-2 sm:p-3 bg-[#161a23] text-blue-500 rounded">
            <FaArrowLeft />
          </button>
          <button className="p-2 sm:p-3 bg-[#161a23] text-blue-500 rounded">
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  </div>
  

  <div className="my-10 flex flex-col md:flex-row items-center gap-10 lg:w-[80%] mx-auto px-4 sm:px-6">
    <div className="flex justify-between items-center w-full md:w-1/2">
      <span className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl bg-blue-600 p-4 sm:p-6 ">
        <FaPlay />
      </span>
    </div>

    <div className="w-full md:w-1/2 text-start space-y-5">
      <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
        WE ARE LEADING IN THE MARKET
      </h3>
      <p className="text-gray-400 text-sm sm:text-sm md:text-sm">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Error corporis
        quae nobis quibusdam facilis, magni tenetur temporibus sit dolorem iure.
      </p>
      <p className="text-blue-500 font-medium text-sm sm:text-sm md:text-sm">
        We have 30+ years of Experience. We offer marketing and consulting service
      </p>

      <div className="space-y-4">
        <div>
          <div className="w-full bg-gray-700 rounded-full h-2 sm:h-3">
            <div className="bg-blue-500 h-2 sm:h-3 rounded-full w-[88%]"></div>
          </div>
          <div className="flex justify-between w-[88%] mt-2 font-light text-xs sm:text-sm md:text-sm">
            <span>CONSULTING</span>
            <span>88%</span>
          </div>
        </div>
        <div>
          <div className="w-full bg-gray-700 rounded-full h-2 sm:h-3">
            <div className="bg-blue-500 h-2 sm:h-3 rounded-full w-[68%]"></div>
          </div>
          <div className="flex justify-between w-[68%] mt-2 font-light text-xs sm:text-sm md:text-sm">
            <span>ADVISE</span>
            <span>68%</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-6">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 flex justify-center items-center rounded">
          <FaPhone className="text-blue-600 text-base sm:text-lg md:text-xl" />
        </div>
        <div>
          <p className="text-gray-400  sm:text-sm">
            Have any question? Give us a call
          </p>
          <p className="font-light text-sm sm:text-sm ">
            {PHONE_NUMBER}
          </p>
        </div>
      </div>
    </div>
  </div>

  <div className="mx-auto lg:w-[80%] px-4 sm:px-6">
    <div className="grid grid-cols-1 md:grid-cols-2  mt-10 -mb-20">
      <ProfessionalCard
        numb={"01"}
        title={"GET PROFESSIONAL ADVICE"}
        desc={"There are a lot out available but the majority have suffered alteration."}
      />
      <ProfessionalCard
        numb={"02"}
        title={"TRUST & PROFESSIONAL"}
        desc={"There are a lot out available but the majority have suffered alteration."}
      />
    </div>
  </div>
</div>

  );
}

export default Experience;
