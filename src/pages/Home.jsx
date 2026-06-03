import React from "react";
import profilePic from "../assets/profile.png";
function Home() {
  return (
    <>
    <main className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-12">
       
        <div className="flex-1 space-y-6 text-center md:text-left">
          <h4 className="text-lg md:text-xl font-medium text-gray-600 tracking-wide">
            Hello, I am <span className="text-gray-900 font-semibold">Ayush</span>
          </h4>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-gray-900">
            REACT DEVELOPER
          </h1>
          <h3 className="text-xl md:text-2xl font-bold tracking-wider text-gray-500 uppercase">
            BMC CSIT STUDENT
          </h3>
          
          {/* Increased margin-top via wrapper to give the button breathing room */}
          <div className="pt-4">
            <button className="bg-[#EF4444] hover:bg-[#DC2626] text-white px-8 py-3.5 rounded-full font-semibold shadow-md transition-all transform hover:scale-105 tracking-wide">
              Hire Me
            </button>
          </div>
        </div>

        {/* Right Column: Profile Image */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white shadow-xl">
            <img 
              src={profilePic} 
              alt="Ayush Sharma" 
              className="w-full h-full object-cover object-center scale-115" 
            />
          </div>
        </div>
      </main>
   
 
    </>)

}

export default Home;
