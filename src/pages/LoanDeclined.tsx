import React from 'react';
import { useNavigate } from 'react-router-dom';
import { XCircle } from 'lucide-react';

const LoanDeclined = () => {
  const navigate = useNavigate();

  const handleHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      

      {/* Content */}
      <div className="px-6 pt-16 pb-8 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
        {/* Illustration */}
        <div className="mb-12 relative">
          {/* Green circle background */}
          <div className="w-48 h-48 bg-green-500 rounded-full flex items-center justify-center relative">
            {/* Character illustration */}
            <div className="relative">
              {/* Body */}
              <div className="w-16 h-20 bg-white rounded-full relative">
                {/* Head */}
                <div className="w-12 h-12 bg-white rounded-full absolute -top-6 left-2"></div>
                {/* Arms */}
                <div className="absolute -left-4 top-4 w-8 h-2 bg-white rounded-full transform -rotate-12"></div>
                <div className="absolute -right-4 top-4 w-8 h-2 bg-white rounded-full transform rotate-12"></div>
                {/* Legs */}
                <div className="absolute -bottom-4 left-2 w-2 h-8 bg-white rounded-full"></div>
                <div className="absolute -bottom-4 right-2 w-2 h-8 bg-white rounded-full"></div>
              </div>
              
              {/* X mark */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <XCircle className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Title and Message */}
        <div className="text-center mb-12">
          <h1 className="text-xl font-bold text-gray-900 mb-4">Oops, we apologise</h1>
          <p className="text-gray-600 text-sm leading-relaxed px-4">
            We're sorry but we can't offer you anything today. 
            We'll keep you updated if anything changes in the future.
          </p>
        </div>

        {/* Home Button */}
        <button
          onClick={handleHome}
          className="w-full max-w-sm bg-green-500 text-white py-4 rounded-2xl font-bold text-lg hover:bg-green-600 transition-colors"
        >
          Home
        </button>
      </div>
    </div>
  );
};

export default LoanDeclined;