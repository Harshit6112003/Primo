import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone } from 'lucide-react';
import img1 from '../assets/image 1.png'

const PhoneVerification = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetOTP = async () => {
    if (phoneNumber.length < 10) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    navigate('/otp');
  };

  return (
    <div className="min-h-screen bg-white">
     

      {/* Content */}
      <div className="px-6 pt-16 pb-8">
        {/* Logo */}
        <div className="flex items-center justify-center mb-16">
          <img src={img1}/>
        </div>

        {/* Title and Description */}
        <div className="text-center mb-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Get Salary Early</h1>
          <p className="text-gray-600 text-base px-4">
            Lets get your salary before your boss even knows
          </p>
        </div>

        {/* Phone Input */}
        <div className="mb-8">
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 flex items-center">
              <Phone className="w-5 h-5 text-gray-400 mr-2" />
              <span className="text-gray-600">+91</span>
            </div>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Enter 10 digit mobile number"
              className="w-full pl-20 pr-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:border-green-500 focus:outline-none transition-colors"
              maxLength={10}
            />
          </div>
        </div>

        {/* Terms */}
        <div className="mb-8">
          <div className="flex items-start space-x-2">
            <input
              type="checkbox"
              id="terms"
              className="mt-1 w-4 h-4 text-green-500 border-2 border-gray-300 rounded focus:ring-green-500"
              defaultChecked
            />
            <label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
              By ticking you agree with our <span className="text-green-500 underline">Terms of use</span> and <span className="text-green-500 underline">Privacy policy</span>
            </label>
          </div>
        </div>

        {/* Get OTP Button */}
        <button
          onClick={handleGetOTP}
          disabled={phoneNumber.length < 10 || isLoading}
          className="w-full bg-green-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Sending OTP...
            </div>
          ) : (
            'Get OTP'
          )}
        </button>
      </div>
    </div>
  );
};

export default PhoneVerification;