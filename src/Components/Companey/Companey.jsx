import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import google from '../../assets/google-2015 1.png'
import net from '../../assets/netflix-3 1.png'
import air from '../../assets/airbnb 1.png'
import amazon from '../../assets/Group (1).png'
import face from '../../assets/facebook (1).png'
import grap from '../../assets/grab-logo.png'

const Companey = () => {
  useEffect(() => {
    AOS.init({ 
      duration: 1000, 
      once: false,
      mirror: true 
    });
  }, []);
  const logos = [
    { src: google, alt: "google" },
    { src: net, alt: "netflix" },
    { src: air, alt: "airbnb" },
    { src: amazon, alt: "amazon" },
    { src: face, alt: "facebook" },
    { src: grap, alt: "grab" },
  ];

  return (
    <div className="py-10 mt-6 overflow-hidden"> 
      <div data-aos="fade-up">
        <h4 className='text-center text-[#696984] text-xl mb-12 tracking-wider leading-tight'>
          Trusted by 5,000+ Companies Worldwide
        </h4>
      </div>

      <div className='flex flex-wrap justify-center items-center gap-10 md:gap-16 px-4'>
        {logos.map((logo, index) => (
          <img 
            key={index}
            src={logo.src} 
            alt={logo.alt}
            data-aos="fade-up"
            data-aos-delay={index * 100} 
            className="w-24 md:w-28 object-contain opacity-60 hover:opacity-100 cursor-pointer hover:scale-110 transition-all duration-700 ease-in-out" 
          />
        ))}
      </div>
    </div>
  )
}

export default Companey