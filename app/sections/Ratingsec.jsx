"use client"

import React from "react";
import Rating from "../component/ui/Rating";
import { FaUserCog, FaUsersCog } from "react-icons/fa";
import Growthcard from "../component/ui/Growthcard";
import Growth from "./Growth";


function Ratingsec() {
  return (
    <div>
      <div className="py-10 bg-[#07122D] text-white ">
        <div className="md:w-[80%] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-start">
          <div className="border-b md:border-b-0 md:border-r border-gray-700 pb-3">
            <Rating
              icon={ <FaUsersCog/>}


              rate={"420"}
              text={"CONSULTING SOLUTIONS"}
            />
          </div>

          <div className="border-b md:border-b-0 md:border-r border-gray-700 pb-3">
            <Rating
              icon={ <FaUsersCog/>}


              rate={"420"}
              text={"CONSULTING SOLUTIONS"}
            />
          </div>

          <div className="border-b md:border-b-0 md:border-r border-gray-700 pb-3">
            <Rating
              icon={ <FaUsersCog/>}

              rate={"420"}
              text={"CONSULTING SOLUTIONS"}
            />
          </div>

          <div>
            <Rating
              
              icon={ <FaUsersCog/>}


              rate={"420"}
              text={"CONSULTING SOLUTIONS"}
            />
          </div>
        </div>

        <div className="container md:w-[80%] mx-auto mt-10 -mb-26 grid grid-cols-1 md:grid-cols-3  text-start">
          <div>
            <Growthcard tex={"BUSINESS GROWTH"} />
          </div>
          <div>
            <Growthcard tex={"BUSINESS GROWTH"} />
          </div>
          <div>
            <Growthcard tex={"BUSINESS GROWTH"} />
          </div>
        </div>
      </div>

      <div >
        <Growth />
      </div>
    </div>
  );
}

export default Ratingsec;
