import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import logoImg from '../../assets/Polygon 3.png';

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  return (
    <footer id="Footer" className="bg-[#252641] py-16 px-6 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
          <div className="relative flex items-center justify-center w-48 h-16">
            <img 
              src={logoImg} 
              className="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-16 z-0 opacity-80" 
              alt="logo" 
            />
            <h2 className="relative z-10 text-2xl font-bold tracking-widest uppercase ml-8">
              DevFlow
            </h2>
          </div>
          
          <div className="hidden md:block w-[1px] h-10 bg-gray-500"></div>
          
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold tracking-wider">Virtual Class <br /> for Zoom</p>
          </div>
        </div>
        <div className="w-full max-w-2xl mb-16 text-center">
          <h4 className="text-xl md:text-2xl font-medium text-gray-300 mb-8">
            Subscribe to get our Newsletter
          </h4>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="bg-transparent border border-gray-500 rounded-full px-8 py-3 w-full md:w-96 outline-none focus:border-[#4449D4]"
            />
            <button className="bg-[#4449D4] hover:bg-[#363ab3] text-white px-10 py-3 rounded-full font-bold transition-all shadow-lg w-full md:w-auto">
              Subscribe
            </button>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Careers</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
          <p className="text-gray-500 text-sm mt-4">
            © 2026 DevFlow Technologies Inc.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;