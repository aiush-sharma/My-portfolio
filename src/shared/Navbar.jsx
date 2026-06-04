import { FaLinkedin, FaInstagram } from "react-icons/fa";
import React from "react";

function Navbar() {
  return (
    <>
      <header className="header w-screen flex justify-around  items-center py-5">
        <h1 className="logo">Ayush</h1>
        <nav className="navbar  ">
          <ul className="links flex gap-5 cursor-pointer  ">
            <li className="Home hover:text-blue-700 transition-colors duration-200 ease-in-out">
              Home
            </li>
            <li className="Skills hover:text-blue-700 transition-colors duration-200 ease-in-out">
              Skills
            </li>
            <li className="Contact hover:text-blue-700 transition-colors duration-200 ease-in-out">
              Contact
            </li>
          </ul>
        </nav>
        <button className="bg-blue-400 px-3 py-1.5 text-white rounded-sm ">
          Download CV
        </button>
      </header>
    </>
  );
}

export default Navbar;
