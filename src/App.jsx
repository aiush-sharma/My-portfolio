import React from "react";
import "./App.css";
import Navbar from "./shared/Navbar";
import Home from "./pages/Home"
function App() {
  return (
    <>
    <div className="min-h-screen bg-[#FFFBEB] text-gray-900 font-sans">
      <Navbar />
      <Home></Home>
      </div>
    </>
  );
}

export default App;
