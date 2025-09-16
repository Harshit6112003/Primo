import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Zap } from 'lucide-react';

const LoanApproved = () => {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-green-500">
      {/* Header */}
     

      {/* Status Badge and Main Content */}
      <div className="px-6 pt-6 pb-8 flex-1 flex flex-col justify-center">
        {/* Status Badge */}
        <div className="mb-8">
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-3 py-1 inline-block">
            <span className="text-white text-sm font-medium">loan approved</span>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-3xl p-8 w-full shadow-2xl">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Zap className="w-6 h-6 text-green-500" />
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-3">Eligible</h1>
            <p className="text-gray-600 text-sm leading-relaxed px-2">
              Congratulations! You are eligible for salary advance. You can use your approved limit anytime.
            </p>
          </div>

          {/* Approved Limit */}
          <div className="text-center mb-8">
            <div className="text-sm text-gray-500 mb-2">Approved Limit</div>
            <div className="text-4xl font-bold text-green-500">₹2,00,000</div>
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            className="w-full bg-yellow-400 text-black py-4 rounded-2xl font-bold text-lg hover:bg-yellow-500 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoanApproved;