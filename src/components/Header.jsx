import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContent } from '../context/AppContext';

const Header = () => {

  const {userData} = useContext(AppContent)
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gradient-to-b">
      <img 
        src={assets.header_img} 
        alt="Header" 
        className="w-36 h-36 rounded-full shadow-lg mb-6 object-cover border-4 border-blue-500"
      />

      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2 flex items-center gap-2">
        Hey {userData ? userData.name: "Developer"}  
        <img 
          className="w-8 h-8 aspect-square animate-wiggle" 
          src={assets.hand_wave} 
          alt="👋" 
        />
      </h1>

      <h2 className="text-xl sm:text-2xl font-medium text-gray-600 mb-4">
        Welcome to our app
      </h2>

      <p className="text-base sm:text-lg text-gray-500 max-w-md mb-6">
        Let's start with a quick product tour and we will have you up and running in no time!
      </p>

      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl shadow-md transition-all duration-300">
        Get Started
      </button>
    </div>
  );
};


export default Header
