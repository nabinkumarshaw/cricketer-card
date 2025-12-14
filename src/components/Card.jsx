import React from 'react'
import { ArrowRight } from "lucide-react";
const Card = ({image,btnNo,para,btntext,bgcol}) => {
  return (
   <>
   <div className="h-[80vh] min-w-[260px] m-5 relative rounded-3xl overflow-hidden">
            <img className="h-full w-full object-cover" src={image} alt="image1"></img> 
            <div className='absolute h-full w-full top-0 left-0'>
                
                <button className='rounded-3xl h-9 w-9 bg-amber-50 m-7'>{btnNo}</button>
                <div className='p-10 text-grey-200 mt-15'>
                    <h6 className='text-amber-100'>{para}</h6>
                    <div className='flex gap-5'>
                    <button  className={`${bgcol} rounded-3xl px-3 py-2 text-amber-100 mt-10`}>{btntext}</button>
                    <ArrowRight className={`${bgcol} w-10 h-10 text-amber-100 mt-10 rounded-3xl  p-2`} />
                    </div>
                </div>
            </div>
        </div>
   </>
  )
}

export default Card;