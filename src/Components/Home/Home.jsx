import React from 'react'
import { Typewriter } from 'react-simple-typewriter' 
import polygon from '../../assets/Polygon 2.png'
import girl from '../../assets/lovely-teenage-girl-with-curly-hair-posing-yellow-tshirt-min 1.png'
import chart from '../../assets/Group 9.png'
import calender from '../../assets/Group 6.png'
import email from '../../assets/email.png'
import man from '../../assets/Ellipse.png'
import con from '../../assets/Group 11.png'

const Home = () => {
  return (
    <div className="w-full">
      
      <div id="home" className="relative min-h-screen flex flex-col lg:flex-row items-center justify-between px-6 md:px-10 lg:px-20 py-10 bg-[#FFF3E4]">
        <div className="flex-1 z-10 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#2F327D] leading-tight min-h-[120px] md:min-h-[180px]">
            <span className="text-orange-500 mb-4 inline-block">Studying</span> Online is <br />
            <span className="text-[#2F327D]">
              <Typewriter
                words={['now much easier', 'interactive', 'fun & engaging']}
                loop={0}
                cursor
                cursorStyle='|'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </h1>
          
          <p className="text-gray-500 text-base md:text-lg lg:text-xl max-w-md mx-auto lg:mx-0 mb-10">
            DevFlow is an interesting platform that will teach you in more an interactive way
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
            <button className="px-8 py-4 bg-[#F48C06] text-white rounded-full font-bold hover:bg-orange-600 transition-all shadow-lg">
              Join for free
            </button>
            
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <img src={polygon} className="w-4 h-4 md:w-4.5 md:h-4.5" alt="play" />
              </div>
              <p className="font-medium text-lg md:text-xl text-gray-600">Watch how it works</p>
            </div>
          </div>
        </div>
        <div className="flex-1 relative mt-16 lg:mt-0 flex justify-center items-center">
          <div className="relative z-0">
            <img src={girl} alt="girl" className="w-[260px] sm:w-[320px] md:w-[380px] lg:w-[450px] object-contain" />
            <div className="absolute -top-2 right-0 md:-right-10 p-3 rounded-xl animate-bounce-slow">
              <img src={chart} className="w-14 md:w-20 lg:w-24" alt="chart" />
            </div>
            <div className="absolute top-1/4 -left-4 md:-left-12 lg:-left-20 
                            w-[150px] sm:w-[180px] md:w-[230px] lg:w-[260px]
                            h-[70px] md:h-[80px] lg:h-[90px]
                            bg-white/60 backdrop-blur-md 
                            rounded-2xl shadow-2xl flex items-center 
                            border border-white/30 overflow-hidden">

              <div className="ml-2 md:ml-4 flex-shrink-0 p-2 rounded-lg bg-white/40">
                <img src={calender} className="w-6 h-6 md:w-8 md:h-8" alt="calender" />
              </div>

              <div className="ml-3 md:ml-4 flex flex-col justify-center">
                <h3 className="font-bold text-sm md:text-lg lg:text-xl text-[#595959] leading-none mb-1">250k</h3>
                <p className="text-[9px] md:text-xs text-gray-500 leading-tight">Assisted Student</p>
              </div>
            </div>
            <div className="absolute bottom-1/4 right-0 md:-right-20 lg:-right-28 
                            w-[200px] sm:w-[230px] md:w-[250px] lg:w-[270px]
                            bg-white/60 backdrop-blur-md 
                            rounded-2xl shadow-2xl 
                            p-3 md:p-4
                            border border-white/30 
                            z-10">

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg flex-shrink-0">
                  <img src={email} className="w-6 h-6 md:w-8 md:h-8" alt="email" />
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex items-center justify-between w-full">
                    <h3 className="font-bold text-xs md:text-sm lg:text-base text-[#595959] leading-tight">
                      Congratulations
                    </h3>

                    <img src={con} className="w-4 h-4 md:w-5 md:h-5" alt="con" />
                  </div>

                  <p className="text-[9px] md:text-xs text-gray-500 leading-tight mt-2">
                    Your admission completed
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-10 left-0 md:-left-6 lg:-left-12 
                            w-[180px] sm:w-[200px] md:w-[220px] lg:w-[250px]
                            bg-white/60 backdrop-blur-md 
                            p-3 rounded-2xl shadow-2xl border border-white/30 
                            flex items-center gap-3">

              <img src={man} className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full border-2 border-orange-400 object-cover flex-shrink-0" alt="user" />

              <div className="flex flex-col justify-center">
                <h3 className="font-bold text-[10px] md:text-xs lg:text-sm text-[#595959]">
                  User Experience Class
                </h3>

                <p className="text-[9px] md:text-[10px] text-gray-500 mt-2">
                  Today at 12.00 PM
                </p>

                <button className="mt-2 w-fit px-4 md:px-6 py-1.5 bg-[#D8587E] text-white text-[10px] md:text-[12px] rounded-full hover:scale-105 transition-transform shadow-md">
                  Join Now
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>

    </div>
  )
}

export default Home