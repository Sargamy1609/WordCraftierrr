import React from 'react'
import Navbar from './Navbar'
import { AiOutlinePhone } from 'react-icons/ai'
import { BsChatDots } from 'react-icons/bs'

const Main = () => {
  return (
    <div className="relative h-[50vh] w-full bg-[url('/images/background1.png')] bg-cover bg-center bg-no-repeat">
      {/* Decorative dots pattern - top left */}
      <div className="absolute left-32 top-40 grid grid-cols-7 gap-3">
        {[...Array(28)].map((_, index) => (
          <div key={index} className="h-1.5 w-1.5 rounded-full bg-[#FF5C29]" />
        ))}
      </div>
      
      {/* Decorative dots pattern - bottom right */}
      <div className="absolute bottom-40 right-32 grid grid-cols-7 gap-3">
        {[...Array(28)].map((_, index) => (
          <div key={index} className="h-1.5 w-1.5 rounded-full bg-[#FF5C29]" />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Navbar */}
        <Navbar />

        {/* Page Title Section */}
        <div className="mt-32 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-semibold">Contact Us</h1>
          {/*<div className="mt-6 flex items-center gap-3 bg-[#F0EBDE] px-6 py-2 text-lg">
            <span>Home</span>
            <span className="text-[#FF5C29]">›</span>
            <span>Contact</span>
          </div>*/}
        </div>
      </div>
    </div>
  )
}

export default Main