"use client"

import React from 'react'

import Rate from '../component/ui/Rate'
import { FaCircleNotch } from 'react-icons/fa'

function Growth() {
    return (
        <div className="mx-auto my-30 md:w-[80%] ">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start text-start ">

                <div className=' border-r border-gray-200 pr-10'>
                    <Rate

                        icon={<FaCircleNotch/>}

                        title="HIGHEST SUCCESS RATES"
                        desc="Lorem Ipsum nibh vel velit auctor aliqu. Aenean sollic tudin, lorem is simply free text quis bibendum."
                    />
                    <Rate
                        icon={< FaCircleNotch/>}

                        title="WE BUILD EXPERIENCE"
                        desc="Lorem Ipsum nibh vel velit auctor aliqu. Aenean sollic tudin, lorem is simply free text quis bibendum."
                    />
                </div>

                <div className="text-sm w-full px-6">
                    <p className="mb-10 w-full text-xs text-gray-600">
                        There are many variations of passages of lorem ipsum available, but
                        the majority have suffered alteration in some form injected humour
                        or randomised words which don't look believable.
                    </p>

                    <div >
                        <p>
                            <span className="text-blue-600">-</span> If you are going to use
                            a passage
                        </p>
                        <p>
                            <span className="text-blue-600">-</span> lorem ipsum you need to
                            be sure
                        </p>
                        <p>
                            <span className="text-blue-600">-</span> there isn't anything
                            embarrassing
                        </p>
                        <p>
                            <span className="text-blue-600">-</span> hidden in the middle of
                            text
                        </p>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Growth
