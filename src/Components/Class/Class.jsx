import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { Typewriter } from 'react-simple-typewriter'
import video from '../../assets/Group 17.png'
import polygon from '../../assets/Polygon 2.png'
import circle1 from '../../assets/Ellipse 12.png'
import circle2 from '../../assets/Ellipse 13.png'
import rect1 from '../../assets/Rectangle 18.png'
import rect2 from '../../assets/Rectangle 17.png'

const Class = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  return (
    <div id="Class" className="relative px-6 md:px-20 py-32 bg-white overflow-hidden">
      

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-20">
        <div className="relative flex-1" data-aos="fade-right">
          <img 
            src={circle1} 
            className="absolute -top-10 -left-10 w-20 md:w-32 z-0 opacity-70" 
            alt="" 
          />
          
          <div className="relative z-10">
          <h2 className="text-[#2F327D] text-2xl md:text-3xl mb-8 font-bold min-h-[80px] tracking-wider leading-tight">
  Everything you can do in a physical classroom,
  <span className="text-[#F48C06]">
    <Typewriter
      words={[
        'you can do with DevFlow', 
        'is now more interactive', 
        'is simpler than ever'
      ]}
      loop={0}
      cursor
      cursorStyle='|'
      typeSpeed={70}
      deleteSpeed={50}
      delaySpeed={1500}
    />
  </span>
</h2>
            <p className="text-[#696984] text-lg leading-relaxed max-w-lg mb-10">
              DevFlow’s school management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system.
            </p>
            <a href="#" className="text-[#696984] underline font-medium hover:text-[#F48C06] transition-colors">Learn more</a>
          </div>
          <img 
            src={circle2} 
            className="absolute bottom-[-20px] right-0 w-12 md:w-16 z-0" 
            alt="" 
          />
        </div>
        <div className="relative flex-1 flex justify-center items-center" data-aos="fade-left">
          <img 
            src={rect1} 
            className="absolute -top-8 -left-2 md:-top-12 md:-left-8 w-32 md:w-48 z-0" 
            alt="" 
          />
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
            <img src={video} className="w-full h-auto object-cover" alt="video class" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                <img src={polygon} className="w-5 h-5 md:w-6 md:h-6 ml-1" alt="play" />
              </div>
            </div>
          </div>
          <img 
            src={rect2} 
            className="absolute -bottom-6 -right-4 md:-bottom-10 md:-right-8 w-28 md:w-40 z-0" 
            alt="" 
          />
        </div>

      </div>
    </div>
  )
}

export default Class