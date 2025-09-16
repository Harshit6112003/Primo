import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import img1 from '../assets/image 1.png'

const OTPVerification = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^[0-9]*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    if (otp.every(digit => digit !== '')) {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsLoading(false);
      navigate('/personal-info');
    }
  };

  const isOtpComplete = otp.every(digit => digit !== '');

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      

      {/* Content */}
      <div className="px-6 pt-16 pb-8">
        {/* Logo */}
        <div className="flex items-center justify-center mb-16">
          <img src={img1}/>
        </div>

        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-xl font-semibold text-gray-900 mb-2">Enter 6 digit OTP to get you in</h1>
        </div>

        {/* OTP Input */}
        <div className="flex justify-center space-x-3 mb-12">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={el => inputRefs.current[index] = el}
              type="text"
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 text-center text-xl font-semibold border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors bg-gray-50"
              maxLength={1}
              inputMode="numeric"
            />
          ))}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!isOtpComplete || isLoading}
          className="w-full bg-green-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Verifying...
            </div>
          ) : (
            'Submit'
          )}
        </button>

        {/* Resend OTP */}
        <div className="text-center mt-6">
          <button className="text-green-500 font-semibold hover:text-green-600 transition-colors">
            Resend OTP
          </button>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;