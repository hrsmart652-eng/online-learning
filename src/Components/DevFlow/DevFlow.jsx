import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import class1 from '../../assets/Group 22.png'
import class2 from '../../assets/Rectangle 21.png'

const DevFlow = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  return (
    <div id='DevFlow' className="px-6 md:px-20 py-20 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto mb-20" data-aos="fade-up">
        <div className='text-center text-3xl md:text-4xl font-bold'>
          <h3 className='text-[#2F327D] tracking-wider leading-tight'>
            What is <span className='text-[#F48C06]'>DevFlow ?</span>
          </h3>
        </div>
        <p className='text-center mt-6 text-[#696984] text-lg max-w-2xl mx-auto leading-relaxed'>
          Skilline is a platform that allows educators to create online classes whereby they can store the course materials online; manage assignments, quizzes and exams.
        </p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto'>
        <div 
          data-aos="fade-right"
          className='relative group overflow-hidden rounded-3xl h-[300px] md:h-[400px] flex items-center justify-center text-center'>
          <div className="absolute inset-0 z-0">
            <img src={class1} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="instructors" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div> 
          </div>
          <div className="relative z-10 p-6">
            <h3 className='text-white text-2xl md:text-3xl font-bold mb-6 tracking-wide'>FOR INSTRUCTORS</h3>
            <button className='border-2 border-white px-8 py-3 rounded-full text-white font-semibold hover:bg-white hover:text-black transition-all duration-300'>
              Start a class today
            </button>
          </div>
        </div>
        <div 
          data-aos="fade-left"
          className='relative group overflow-hidden rounded-3xl h-[300px] md:h-[400px] flex items-center justify-center text-center'>
          <div className="absolute inset-0 z-0">
            <img src={class2} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="students" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
          </div>
          
          <div className="relative z-10 p-6">
            <h3 className='text-white text-2xl md:text-3xl font-bold mb-6 tracking-wide'>FOR STUDENTS</h3>
            <button className='bg-[#23BDEE]/70 backdrop-blur-sm px-8 py-3 rounded-full text-white font-semibold hover:bg-[#23BDEE] transition-all duration-300 border border-white/20'>
              Enter access code
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default DevFlow