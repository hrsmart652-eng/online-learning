import React, { useState, useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { ArrowRight, Star } from 'lucide-react'
import customer1 from '../../assets/smiling-woman-with-afro-posing-pink-sweater 1.png'
import customer2 from '../../assets/lovely-teenage-girl-with-curly-hair-posing-yellow-tshirt-min 1.png'
import customer3 from '../../assets/customer3.jpg'
import customer4 from '../../assets/customer4.jpg'

const Termination = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);
  const testimonials = [
    {
      id: 1,
      name: "Gloria Rose",
      text: "DevFlow has got more than 100k positive ratings from our users around the world. It's exactly what I've been looking for.",
      stars: 5,
      image: customer1
    },
    {
      id: 2,
      name: "hanya",
      text: "This platform changed the way we teach our students. The tools are incredibly intuitive and fast.",
      stars: 4,
      image: customer2 
    },
     {
      id: 2,
      name: "lala",
      text: "Thank you so much for your help. It's exactly what I've been looking for.",
      stars: 3,
      image: customer3 
    },
     {
      id: 2,
      name: "Ahmed",
      text: "DevFlow is exactly what our business has been lacking.",
      stars: 5,
      image: customer4
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const { name, text, stars, image } = testimonials[currentIndex];

  return (
    <div id="Terminal" className="px-6 md:px-20 py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
        <div className="flex-1 order-2 md:order-1" data-aos="fade-right">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-[2px] bg-[#525596]"></div>
            <h6 className="text-[#525596] tracking-widest text-sm">TESTIMONIAL</h6>
          </div>

          <h2 className="text-[#2F327D] text-6xl md:text-6xl font-bold mb-8">What They Say?</h2>
          
          <div className="space-y-4 mb-10 text-[#696984] text-lg leading-relaxed">
            <p>DevFlow has got more than 100k positive ratings from our users around the world.</p>
            <p>Some of the students and teachers were greatly helped by the DevFlow.</p>
            <p>Are you too? Please give your assessment</p>
          </div>
          <button className="group flex items-center text-[#F48C06] border border-[#F48C06] pl-8 pr-0 py-0 rounded-full hover:bg-[#F48C06] hover:text-white transition-all duration-300">
            <span className="mr-6">Write your assessment</span>
            <div className="w-14 h-14 bg-[#F48C06] text-white rounded-full flex items-center justify-center border-2 border-[#F48C06] group-hover:bg-white group-hover:text-[#F48C06] transition-all">
              <ArrowRight size={24} />
            </div>
          </button>
        </div>
        <div className="relative flex-1 order-1 md:order-2" data-aos="zoom-in-left">
<div className="relative rounded-3xl overflow-hidden flex items-center justify-center">
  <img 
    key={currentIndex}
    src={image} 
    className="w-full h-auto max-h-[600px] object-contain animate-fade-in" 
    alt={name} 
  />
</div>
          <div 
            onClick={nextTestimonial}
            className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer text-[#F48C06] hover:scale-110 active:scale-95 transition-all z-20"
          >
            <ArrowRight size={28} strokeWidth={3} />
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-white p-6 rounded-2xl shadow-2xl border-l-[8px] border-[#F67766] z-10 transition-all duration-500">
            <p className="text-[#696984] text-sm md:text-base mb-4 leading-relaxed italic">
              "{text}"
            </p>
            <div className="flex justify-between items-center">
              <h5 className="text-[#2F327D] font-bold text-lg">{name}</h5>
              <div className="flex gap-1 text-[#F48C06]">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < stars ? "#F48C06" : "none"} 
                    color={i < stars ? "#F48C06" : "#ccc"}
                    strokeWidth={i < stars ? 0 : 2} 
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Termination