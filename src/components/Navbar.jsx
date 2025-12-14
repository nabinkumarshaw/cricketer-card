import React from 'react'
import { CornerDownRight } from "lucide-react";
const Navbar = () => {
  return (
    <>
        <div className=' px-10 py-3 flex justify-between '>
            <button className='rounded-3xl bg-black text-white px-3 py-3 uppercase'>Target Audience</button>
            <div className='flex gap-1 justify-center items-center'>
            <CornerDownRight className="w-6 h-6 text-gray-700" />
            <button className='text-xl text-gray-900 uppercase tracking-wide'>Digital banking platform</button>
            </div>
        </div>
    </>
  )
}

export default Navbar