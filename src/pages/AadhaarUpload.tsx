import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const AadhaarUpload = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    navigate('/pan-verification');
  };

  return (
    <div className="min-h-screen bg-white">
      

      {/* Content */}
      <div className="px-6 pt-6 pb-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <h1 className="text-xl font-bold text-gray-900">KYC Verification</h1>
          </div>
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex-1 h-1 bg-green-500 rounded-full"></div>
            <div className="flex-1 h-1 bg-gray-200 rounded-full"></div>
            <div className="flex-1 h-1 bg-gray-200 rounded-full"></div>
            <div className="flex-1 h-1 bg-gray-200 rounded-full"></div>
          </div>
        </div>

        {/* Title and Description */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Aadhaar Card Verification</h2>
          <p className="text-gray-600 text-sm">Upload your aadhaar card for identity verification</p>
        </div>

        {/* Aadhaar Card Preview */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div className="text-xs font-semibold">भारत सरकार</div>
              <div className="text-xs">GOVERNMENT OF INDIA</div>
            </div>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-20 bg-gray-300 rounded flex items-center justify-center">
                <div className="w-12 h-16 bg-gray-400 rounded"></div>
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold mb-1">XXXX XXXX</div>
                <div className="text-xs opacity-90">DOB / जन्म तिथि: XXXX</div>
                <div className="text-xs opacity-90">Male / पुरुष</div>
              </div>
              <div className="w-16 h-16 bg-black flex items-center justify-center">
                <div className="w-12 h-12 bg-white"></div>
              </div>
            </div>
            
            <div className="text-lg font-bold tracking-wider">XXXX XXXX 6666</div>
            
            <div className="mt-4 text-xs">
              <div className="flex justify-between">
                <span>आधार - आम आदमी का अधिकार</span>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-green-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Processing...
            </div>
          ) : (
            'Submit'
          )}
        </button>
      </div>
    </div>
  );
};

export default AadhaarUpload;