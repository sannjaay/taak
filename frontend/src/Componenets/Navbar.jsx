import React from "react";
const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-[#8ec5ff] to-[#6ba6ff] p-4 border-b-2 border-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-shadow-emerald-950 text-shadow-2xs text-3xl font-bold tracking-wider hover:scale-105 transition-transform duration-300 cursor-pointer">
          Taak
        </h1>
        <div className="hidden md:flex space-x-6">
          <a href="#" className="text-white hover:text-gray-200 transition-colors duration-300">Home</a>
          <a href="#" className="text-white hover:text-gray-200 transition-colors duration-300">About</a>
          <a href="#" className="text-white hover:text-gray-200 transition-colors duration-300">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;