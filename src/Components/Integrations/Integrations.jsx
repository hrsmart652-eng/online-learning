import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import onedrive from '../../assets/image 2.png'
import box from '../../assets/image 5.png'
import google from '../../assets/image 3.png'
import meet from '../../assets/image 6.png'

const Integrations = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  return (
    <div className="px-6 md:px-20 py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 md:gap-24">
        <div className="flex-1 grid grid-cols-2 gap-4 md:gap-4" data-aos="zoom-in-right">
          <div className="flex justify-center items-center p-6 hover:scale-105 transition-transform duration-500">
            <img src={onedrive} className="w-20 md:w-28 object-contain" alt="onedrive" />
          </div>
          <div className="flex justify-center items-center p-6 hover:scale-105 transition-transform duration-500">
            <img src={box} className="w-20 md:w-28 object-contain" alt="box" />
          </div>
          <div className="flex justify-center items-center p-6 hover:scale-105 transition-transform duration-500">
            <img src={google} className="w-20 md:w-28 object-contain" alt="google drive" />
          </div>
          <div className="flex justify-center items-center p-6 hover:scale-105 transition-transform duration-500">
            <img src={meet} className="w-20 md:w-28 object-contain" alt="google meet" />
          </div>
        </div>
        <div className="flex-1" data-aos="fade-left">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-[2px] bg-[#525596]"></div>
            <h6 className="text-[#525596] tracking-[0.2em] font-small text-sm">INTEGRATIONS</h6>
          </div>
          
          <h3 className="text-[#2F327D] text-3xl md:text-5xl leading-tight mb-8">
            200+ educational tools and platform <span className='text-[#F48C06]'>integrations</span>
          </h3>
          
          <p className="text-[#696984] text-lg leading-relaxed mb-10 max-w-lg">
            Schoology has every tool your classroom needs and comes pre-integrated with more than 200+ tools, student information systems (SIS), and education platforms.
          </p>
          
          <button className="text-[#F48C06] border border-[#F48C06] py-4 px-10 rounded-full hover:bg-[#F48C06] hover:text-white transition-all duration-300">
            See All Integrations
          </button>
        </div>

      </div>
    </div>
  )
}

export default Integrations