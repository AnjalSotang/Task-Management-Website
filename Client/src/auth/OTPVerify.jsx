import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import OTPInput from './components/AuthForm/OTPInput';

const OTPVerify = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "user@example.com";
  const [loading, setLoading] = useState(false);

  const handleVerify = async (otp) => {
    console.log("Verifying OTP:", otp);
    setLoading(true);
    // Simulate verification
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    navigate("/setup-account", { state: { email } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark py-12 px-4 transition-colors duration-300">
      <div className="max-w-[450px] w-full bg-brand-light p-10 rounded-3xl shadow-2xl border border-brand-border flex flex-col items-center transition-all duration-300">
         {/* Logo */}
         <div className="flex items-center gap-3 mb-10 transition-transform hover:scale-105 duration-300">
            <div className="w-10 h-10 bg-brand rounded-xl transform rotate-45 flex items-center justify-center shadow-lg shadow-brand/20">
                <div className="w-5 h-5 bg-white rounded-full"></div>
            </div>
          <span className="text-text-primary text-3xl font-black tracking-tight uppercase">CollabSpace</span>
        </div>

        <h1 className="text-text-primary text-xl font-bold mb-3">We've emailed you a code</h1>
        <p className="text-sm text-text-secondary text-center mb-2 font-medium">
          To complete your account setup, enter the code we've sent to:
        </p>
        <p className="text-base font-bold text-text-primary mb-8 px-4 py-2 bg-brand-dark/50 rounded-xl border border-brand-border">{email}</p>

        <OTPInput onComplete={handleVerify} />

        <button
          onClick={() => handleVerify("123456")} // Example manual trigger
          disabled={loading}
          className={`w-full mt-10 py-4 rounded-xl font-bold text-white transition-all shadow-lg active:scale-95
            ${loading ? 'bg-brand/20 text-white/30 cursor-not-allowed border border-brand/10' : 'bg-brand hover:opacity-90 shadow-brand/20'}
          `}
        >
          {loading ? 'Verifying...' : 'Verify'}
        </button>

        <p className="mt-8 text-sm text-brand hover:underline cursor-pointer font-bold">
          Didn't receive an email? Resend email
        </p>

        <div className="mt-10 pt-8 border-t border-brand-border w-full flex flex-col items-center gap-4">
             <div className="flex items-center gap-2 opacity-40 hover:opacity-70 transition-opacity duration-300">
                <div className="w-5 h-5 bg-text-primary rounded-sm transform rotate-45"></div>
                <span className="text-text-primary text-xs font-bold uppercase tracking-widest">CollabSpace</span>
             </div>
             <p className="text-[11px] text-text-secondary text-center max-w-[320px] font-medium leading-relaxed">
                One account for Jira, Confluence, Trello and <a href="#" className="text-brand hover:underline font-bold">more</a>.
                This site is protected by reCAPTCHA and the Google <a href="#" className="text-brand hover:underline font-bold">Privacy Policy</a> and <a href="#" className="text-brand hover:underline font-bold">Terms of Service</a> apply.
             </p>
        </div>
      </div>
    </div>
  );
};

export default OTPVerify;
