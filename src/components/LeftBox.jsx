import React from 'react'
import { ArrowUpRight } from "lucide-react";
const LeftBox = () => {
  return (
    <div className=' h-auto  px-12 w-1/3 flex flex-col justify-between'>
        <div className=" py-15">
           <h3 className='text-4xl text-bold'>Prospective Customer Segmentation</h3>
           <p className='pt-7 text-md text-gray-600'>Discover your ideal customers with our advanced segmentation tool. Analyze demographics, behaviors, and preferences to tailor your marketing strategies effectively.</p>
        </div>
        <div className="pb-16 text-3xl">
            <ArrowUpRight className="w-15 h-15 text-black" />
        </div>
    </div>
  )
}

export default LeftBox