"use client"

import React from 'react'
import Casecard from '../component/ui/Casecard'
import { FaCar } from 'react-icons/fa'
import Button from '../component/ui/Button'

function Casestudy() {
    return (
        <div className="text-center bg-[#eae9f0] min-h-screen pt-[150px]">
            <div className="max-w-6xl  lg:w-[80%] mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold uppercase">NEW CASE STUDY</h1>
                <p className="mt-2 text-gray-700">We help our client renew their business.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-10 items-center justify-center">
                    <Casecard
                        icon={<FaCar />}

                        title="BUSINESSES GROWTH"
                        subtitle="THOUGHT LEADERSHIP"
                    />

                    <Casecard
                        icon={<FaCar />}

                        title="BUSINESSES GROWTH"
                        subtitle="THOUGHT LEADERSHIP"
                    />
                    <Casecard
                        icon={<FaCar />}
                        title="BUSINESSES GROWTH"
                        subtitle="THOUGHT LEADERSHIP"
                    />
                </div>
            </div>

            <div className="bg-neutral-600 text-white py-12">
                <div className="max-w-4xl mx-auto px-15  ">
                    <h1 className="font-bold mb-6 text-2xl md:text-3xl lg:text-4xl uppercase leading-snug text-center">
                        MISSION IS TO PROTECT YOUR BUSINESS AND MUCH MORE
                    </h1>
                    <div className="flex justify-center">
                        <Button text="DISCOVER MORE" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Casestudy
