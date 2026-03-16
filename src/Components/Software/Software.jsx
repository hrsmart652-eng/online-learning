import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import file from '../../assets/Group 79.png'
import calender from '../../assets/Group 80.png'
import user from '../../assets/Group 81.png'

const Software = () => {
  useEffect(() => {
    AOS.init({ 
      duration: 800, 
      once: false,
      mirror: true 
    });
  }, []);

  return (
    <div id='Software' className="px-10 md:px-20 py-24 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto mb-24" data-aos="fade-up">
        <div className='text-center text-3xl md:text-4xl font-bold '>
            <h3 className='text-[#2F327D] tracking-wider leading-tight'>
              All-In-One <span className='text-[#F48C06]'>Cloud Software.</span>
            </h3>
        </div>
        <p className='text-center mt-6 text-[#696984] text-lg max-w-xl mx-auto'>
          DevFlow is one powerful online software suite that combines all the tools needed to run a successful school or office.
        </p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-8 mt-20'>
        <div 
          data-aos="zoom-in-up" 
          className='relative bg-white p-8 pt-20 pb-10 rounded-[30px] shadow-xl border border-gray-50 flex flex-col items-center text-center'>
            <div className='absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 flex items-center justify-center scale-125'>
                <img src={file} className="w-full h-full object-contain" alt="billing" />
            </div>
            <div className="max-w-[280px]">
              <h2 className='text-[#2F327D] font-bold text-xl md:text-2xl mb-4 leading-tight'>
                Online Billing, Invoicing, & Contracts
              </h2>
              <p className='text-[#696984] text-sm md:text-base leading-relaxed'>
                Simple and secure control of your organization’s financial and legal transactions.Send customized invoices and contracts
              </p>
            </div>
        </div>
        <div 
          data-aos="zoom-in-up" data-aos-delay="100"
          className='relative bg-white p-8 pt-20 pb-10 rounded-[30px] shadow-xl border border-gray-50 flex flex-col items-center text-center'>
            <div className='absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 flex items-center justify-center scale-125'>
                <img src={calender} className="w-full h-full object-contain" alt="scheduling" />
            </div>
            
            <div className="max-w-[280px]">
              <h2 className='text-[#2F327D] font-bold text-xl md:text-2xl mb-4 leading-tight'>
                Easy Scheduling & Attendance Tracking
              </h2>
              <p className='text-[#696984] text-sm md:text-base leading-relaxed'>
                Schedule and reserve classrooms at one campus or multiple campuses  or multiple campuses. Keep detailed records of student attendance.
              </p>
            </div>
        </div>
        <div 
          data-aos="zoom-in-up" data-aos-delay="200"
          className='relative bg-white p-8 pt-20 pb-10 rounded-[30px] shadow-xl border border-gray-50 flex flex-col items-center text-center'>
            <div className='absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 flex items-center justify-center scale-125'>
                <img src={user} className="w-full h-full object-contain" alt="tracking" />
            </div>
            
            <div className="max-w-[280px]">
              <h2 className='text-[#2F327D] font-bold text-xl md:text-2xl mt-4 leading-tight'>
                Customer Tracking
              </h2>
              <p className='text-[#696984] text-sm md:text-base leading-relaxed mt-8'>
                Automate and track emails to individuals or groups. DevFlow’s built-in system helps organize your organization .
              </p>
            </div>
        </div>

      </div>
    </div>
  )
}

export default Software