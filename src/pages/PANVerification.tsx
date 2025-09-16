import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload } from 'lucide-react';

const PANVerification = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    navigate('/selfie-verification');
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
            <div className="flex-1 h-1 bg-gray-200 rounded-full"></div>
          </div>
        </div>

        {/* Title and Description */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">PAN Card Verification</h2>
          <p className="text-gray-600 text-sm">Upload your PAN card for identity verification</p>
        </div>

        {/* Upload Area */}
        <div className="mb-8">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center bg-gray-50 hover:bg-gray-100 transition-colors">
            <input
              type="file"
              id="pan-upload"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={handleFileSelect}
              className="hidden"
            />
            <label htmlFor="pan-upload" className="cursor-pointer">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">
                {selectedFile ? selectedFile.name : 'Click to upload file'}
              </p>
              <p className="text-sm text-gray-500">File supported: JPG, PNG & PDF</p>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!selectedFile || isLoading}
          className="w-full bg-green-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Uploading...
            </div>
          ) : (
            'Submit'
          )}
        </button>
      </div>
    </div>
  );
};

export default PANVerification;