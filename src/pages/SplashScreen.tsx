import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import img1 from "../assets/image 1.png" 
const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/phone');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="flex items-center justify-center mb-4 animate-pulse">
          <div className="text-4xl font-bold">
            <img src={img1}></img>
          </div>
        </div>
        <div className="w-12 h-1 bg-green-700 mx-auto rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default SplashScreen;