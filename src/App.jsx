import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import LeftBox from './components/LeftBox'
import RightBox from './components/RightBox'
const App = () => {
   let arr=[
        {
            image:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D",
            btnNo:1,
            bgcol:"bg-amber-400",
            para:"lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, expedita? Lorem ipsum dolor sit amet consectetur adipisicing elit",
            btntext:"Satisfied"
        },
        {
            image:"https://images.unsplash.com/photo-1587614298171-a223667e51c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D",
            btnNo:2,
            bgcol:"bg-green-400",
            para:"lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, expedita? Lorem ipsum dolor sit amet consectetur adipisicing elit",
            btntext:"Undeserved"
        },
        {
            image:"https://images.unsplash.com/photo-1752170080622-18196de87763?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
            btnNo:3,
            bgcol:"bg-blue-400",
            para:"lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, expedita? Lorem ipsum dolor sit amet consectetur adipisicing elit",
            btntext:"Underbanked"
        },
        {
            image:"https://media.istockphoto.com/id/2193065392/photo/young-business-professionals-collaborating-in-a-modern-meeting-room.webp?a=1&b=1&s=612x612&w=0&k=20&c=Y_bBV3QOniNMQ2WGLu0FwymTEqs_4Yiw6v0mWfFPYiY=",
            btnNo:4,
            bgcol:"bg-red-400",
            para:"lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, expedita? Lorem ipsum dolor sit amet consectetur adipisicing elit",
            btntext:"Undersplit"
        }
    ]
  return (
    <>
    <Navbar/>
    <div className='flex h-[87.5vh]'>
    <LeftBox/>
    <RightBox arr={arr}/>
    </div>
    </>
  )
}

export default App;