import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Check } from 'lucide-react';

const PersonalInformation = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: 'Sahil Kapoor',
    email: '',
    dateOfBirth: '18/12/2000',
    education: '',
    companyName: '',
    designation: '',
    monthlySalary: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const educationOptions = [
    'High School',
    'Bachelor\'s Degree',
    'Master\'s Degree',
    'PhD',
    'Diploma',
    'Other'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    // Navigate to success page or dashboard
    navigate('/aadhaar-verification');
  };

  const isFormValid = Object.values(formData).every(value => value.trim() !== '');

  return (
    <div className="min-h-screen bg-white">
    
     

      {/* Content */}
      <div className="px-6 pt-6 pb-8">
        {/* Title */}
        <div className="mb-8">
          <div className="flex items-center mb-2">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
              <Check className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">Personal Information</h1>
          </div>
          <div className="ml-9">
            <p className="text-lg font-semibold text-gray-900 mb-1">Tell us about yourself</p>
            <p className="text-sm text-gray-600">We need some basic information to process your loan</p>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:border-green-500 focus:outline-none transition-colors"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:border-green-500 focus:outline-none transition-colors"
              placeholder="Enter your email address"
            />
          </div>

          {/* Date of Birth */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
            <input
              type="text"
              value={formData.dateOfBirth}
              onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:border-green-500 focus:outline-none transition-colors"
              placeholder="DD/MM/YYYY"
            />
          </div>

          {/* Higher Education */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Higher Education</label>
            <div className="relative">
              <select
                value={formData.education}
                onChange={(e) => handleInputChange('education', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:border-green-500 focus:outline-none transition-colors appearance-none"
              >
                <option value="">Select your education level</option>
                {educationOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
            <div className="relative">
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:border-green-500 focus:outline-none transition-colors"
                placeholder="Enter your company name"
              />
              <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Designation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Designation</label>
            <input
              type="text"
              value={formData.designation}
              onChange={(e) => handleInputChange('designation', e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:border-green-500 focus:outline-none transition-colors"
              placeholder="Enter your designation"
            />
          </div>

          {/* Monthly Salary */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Salary</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
              <input
                type="number"
                value={formData.monthlySalary}
                onChange={(e) => handleInputChange('monthlySalary', e.target.value)}
                className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:border-green-500 focus:outline-none transition-colors"
                placeholder="Enter your monthly salary"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-8 pt-6">
          <button
            onClick={handleSubmit}
            disabled={!isFormValid || isLoading}
            className="w-full bg-green-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Processing...
              </div>
            ) : (
              'Continue'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonalInformation;