import React from "react";
import ProfilePic from "../assets/profile.png";
import { CiFacebook } from "react-icons/ci";
import { IoLogoInstagram } from "react-icons/io";
import { FaGithub } from "react-icons/fa";
import { IoBag } from "react-icons/io5";

function Home() {
  return (
    <>
      <div className="hero flex h-[60vh]  justify-around  w-screen  ">
        <div className="hero-icons flex flex-col flex-1 text-3xl gap-4 items-center justify-center ">
          <CiFacebook className="hover:cursor-pointer" />
          <IoLogoInstagram className="hover:cursor-pointer"></IoLogoInstagram>

          <FaGithub className="hover:cursor-pointer" />
        </div>
        <div
          className="herodescription flex flex-col flex-2
       justify-center gap-2 
        "
        >
          <h1 className="  text-xl ">
            Hi,<span className="text-2xl font-bold "> I am Aiush</span>
          </h1>
          <h2 className="text-xl text-black">Frontend Designer (UI/UX)</h2>
          <p className="text-lg ">
        I turn complex designs into pixel-perfect, responsive web apps. Having worked across multiple languages, I focus on writing adaptable code that just works.
          </p>
          <button className="bg-blue-600 px-3 py-2.5 mt-8 w-40 text-white rounded-sm flex justify-center items-center gap-2 ">
            Hire Me <IoBag></IoBag>
          </button>
        </div>
        <div className="hero-img flex flex-2 justify-center items-center">
          <img
            src={ProfilePic}
            alt=""
            className=" max-w-70 shadow-lg rounded-full"
          />
        </div>
      </div>
    </>
  );
}

export default Home;
