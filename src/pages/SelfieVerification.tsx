import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {  Camera } from 'lucide-react';

const SelfieVerification = () => {
  const navigate = useNavigate();
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTakeSelfie = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCapturedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!capturedImage) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    const isApproved = Math.random() > 0.2;
    navigate(isApproved ? '/loan-approved' : '/loan-declined');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      

      {/* Content */}
      <div className="px-6 pt-6 pb-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <h1 className="text-xl font-bold text-gray-900">KYC Verification</h1>
          </div>
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex-1 h-1 bg-green-500 rounded-full"></div>
            <div className="flex-1 h-1 bg-green-500 rounded-full"></div>
            <div className="flex-1 h-1 bg-green-500 rounded-full"></div>
            <div className="flex-1 h-1 bg-green-500 rounded-full"></div>
          </div>
        </div>

        {/* Title and Description */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Selfie Verification</h2>
          <p className="text-gray-600 text-sm">Take a clear selfie for face verification</p>
        </div>

        {/* Camera Area */}
        <div className="mb-8">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50">
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              capture="user"
              onChange={handleFileSelect}
              className="hidden"
            />
            
            {capturedImage ? (
              <div className="relative">
                <img 
                  src={capturedImage} 
                  alt="Captured selfie" 
                  className="w-48 h-48 object-cover rounded-full mx-auto mb-4"
                />
                <button
                  onClick={handleTakeSelfie}
                  className="text-green-500 font-semibold hover:text-green-600 transition-colors"
                >
                  Retake Photo
                </button>
              </div>
            ) : (
              <div>
                <div className="w-32 h-32 border-2 border-dashed border-gray-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Camera className="w-12 h-12 text-gray-400" />
                </div>
                <p className="text-gray-600 mb-4">Click to take a selfie or upload photo</p>
                <button
                  onClick={handleTakeSelfie}
                  className="bg-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                >
                  Take Selfie
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!capturedImage || isLoading}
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

export default SelfieVerification;