import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SplashScreen from './pages/SplashScreen';
import PhoneVerification from './pages/PhoneVerification';
import OTPVerification from './pages/OTPVerification';
import PersonalInformation from './pages/PersonalInformation';
import AadhaarVerification from './pages/AadhaarVerification';
import AadhaarUpload from './pages/AadhaarUpload';
import PANVerification from './pages/PANVerification';
import SelfieVerification from './pages/SelfieVerification';
import LoanApproved from './pages/LoanApproved';
import LoanDeclined from './pages/LoanDeclined';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/phone" element={<PhoneVerification />} />
          <Route path="/otp" element={<OTPVerification />} />
          <Route path="/personal-info" element={<PersonalInformation />} />
          <Route path="/aadhaar-verification" element={<AadhaarVerification />} />
          <Route path="/aadhaar-upload" element={<AadhaarUpload />} />
          <Route path="/pan-verification" element={<PANVerification />} />
          <Route path="/selfie-verification" element={<SelfieVerification />} />
          <Route path="/loan-approved" element={<LoanApproved />} />
          <Route path="/loan-declined" element={<LoanDeclined />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;