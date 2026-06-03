import { FaLinkedin, FaInstagram } from "react-icons/fa";
import React from "react";

function Navbar() {
  return (
    <>
     
        {/* HEADER / NAVIGATION */}
        <header className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Left Side: Navigation Links */}
          <nav className="flex items-center gap-8 font-medium text-gray-700">
            <a href="#home" className="hover:text-red-500 transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-red-500 transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-red-500 transition-colors">
              Skills
            </a>
            <a href="#contact" className="hover:text-red-500 transition-colors">
              Contact
            </a>
          </nav>

          {/* Right Side: Socials & CTA Button */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-xl text-gray-800">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-pink-600 transition-colors"
              >
                <FaInstagram />
              </a>
            </div>
            <a
              href="#cv"
              className="bg-[#EF4444] hover:bg-[#DC2626] text-white px-5 py-2.5 rounded-full font-medium shadow-sm transition-all transform hover:scale-105 text-sm"
            >
              Download CV
            </a>
          </div>
        </header>

    </>
  );
}

export default Navbar;
