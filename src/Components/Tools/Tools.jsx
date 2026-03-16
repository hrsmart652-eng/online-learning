import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import tools from '../../assets/Group 122.png'

const Tools = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  return (
    <div className="px-6 md:px-20 py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
        <div className="flex-1 order-2 md:order-1" data-aos="fade-right">
          <h2 className="text-[#2F327D] text-3xl md:text-5xl font-bold leading-tight mb-6">
            <span className="text-[#F48C06]">Tools</span> For Teachers <br className="hidden md:block" /> And Learners
          </h2>
          <p className="text-[#696984] text-lg leading-relaxed max-w-2xl">
            Class has a dynamic set of teaching tools built to be deployed and used during class. 
            Teachers can handout assignments in real-time for students to complete and submit.
          </p>
        </div>
        <div className="flex-1 order-1 md:order-2" data-aos="fade-left">
          <div className="relative">
            <img 
              src={tools} 
              className="w-full h-auto object-contain drop-shadow-2xl" 
              alt="teaching tools" 
            />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Tools