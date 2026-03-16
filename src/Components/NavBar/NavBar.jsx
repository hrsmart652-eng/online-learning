import React, { useState } from 'react';
import polygon from '../../assets/Polygon 1.png';
import Home from '../Home/Home';
import { Menu, X } from 'lucide-react';

const NavBar = () => {
  const [activeNav, setActiveNav] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'DevFlow', label: 'About Us' },
    { id: 'Class', label: 'Careers' },
    { id: 'Footer', label: 'Blog' },
    
  ];

  const handleNavClick = (id) => {
    setActiveNav(id);
    setMenuOpen(false);

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
   <div className="bg-[#FFF3E4] clip-ellipse overflow-hidden pb-20">

      <nav className="flex items-center justify-between px-6 md:px-12 py-6 sticky top-0 z-50">
        <div className="relative flex items-center flex-1">
          <img 
            src={polygon} 
            alt="shape" 
            className="absolute -left-6 -top-4 w-14 h-14 md:w-20 md:h-20 object-contain opacity-70 -z-10"
          />
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 md:mt-2">
            DevFlow
          </h1>
        </div>
  <ul className="hidden md:flex items-center gap-12 mr-12">
  {navItems.map((item) => (
    <li
      key={item.id}
      onClick={() => handleNavClick(item.id)}
      className={`cursor-pointer font-semibold transition-all duration-500 relative py-2
        ${activeNav === item.id 
          ? 'text-orange-500 -translate-y-2' 
          : 'text-gray-600 hover:text-orange-400 hover:-translate-y-1'}
      `}
    >
      {item.label}

      {activeNav === item.id && (
        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-orange-500"></span>
      )}

    </li>
  ))}
</ul>
        <div className="hidden md:flex gap-4">
          <button className="px-6 py-2 bg-white rounded-full text-gray-800 hover:text-orange-500 transition hover:scale-105 transition-all duration-300">
            Login
          </button>
          <button className="px-6 py-2 bg-[#F48C06] text-white rounded-full hover:bg-orange-500 transition hover:scale-105 transition-all duration-300">
            Sign Up
          </button>
        </div>
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="md:hidden bg-[#FFF3E4] px-6 pb-6">
          <ul className="flex flex-col gap-6 text-center font-semibold text-gray-700">
            {navItems.map((item) => (
              <li
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="hover:text-orange-500 transition cursor-pointer"
              >
                {item.label}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 mt-6">
            <button className="py-2 bg-white rounded-full hover:scale-105 transition-all duration-300">
              Login
            </button>
            <button className="py-2 bg-[#F48C06] text-white rounded-full hover:scale-105 transition-all duration-300">
              Sign Up
            </button>
          </div>
        </div>
      )}

      <Home />

      <div className="h-20"></div>
    </div>
  );
};

export default NavBar;