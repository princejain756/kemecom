import React, { useState } from 'react';

interface AuthScreenProps {
  onLoginSuccess: (mobile: string) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLoginSuccess }) => {
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = () => {
    if (mobile.length < 10) return;
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleVerifyOtp = () => {
    if (otp.length !== 4) return;
    setIsLoading(true);
    // Simulate API verification
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(mobile);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 animate-fade-in">
        <div className="text-center mb-8">
          {/* <h1 className="text-2xl font-bold text-gray-900">KEMS Forging</h1> */}
          <p className="text-gray-500 text-sm mt-1">Connect with India's best steel network</p>
        </div>

        {step === 'mobile' ? (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-gray-500">+91</span>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  maxLength={10}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter 10 digit number"
                />
              </div>
            </div>
            <button
              onClick={handleSendOtp}
              disabled={mobile.length !== 10 || isLoading}
              className={`w-full py-3 rounded-xl font-bold text-white transition-all ${
                mobile.length === 10 && !isLoading
                  ? 'bg-gray-900 hover:bg-gray-800 shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {isLoading ? 'Sending...' : 'Get OTP'}
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="text-center">
              <p className="text-sm text-gray-600">Enter OTP sent to +91 {mobile}</p>
              <button onClick={() => setStep('mobile')} className="text-xs text-orange-600 font-semibold mt-1">Change Number</button>
            </div>
            
            <div className="flex justify-center gap-3">
              {[1, 2, 3, 4].map((_, idx) => (
                 <input
                   key={idx}
                   type="text"
                   maxLength={1}
                   className="w-12 h-12 text-center text-xl font-bold border border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none"
                   value={otp[idx] || ''}
                   onChange={(e) => {
                     const val = e.target.value;
                     if (!/^\d*$/.test(val)) return;
                     const newOtp = otp.split('');
                     newOtp[idx] = val;
                     setOtp(newOtp.join('').substring(0, 4));
                     // Auto focus next (simplified)
                     if(val && e.target.nextElementSibling) {
                         (e.target.nextElementSibling as HTMLElement).focus();
                     }
                   }}
                 />
              ))}
            </div>

            <button
              onClick={handleVerifyOtp}
              disabled={otp.length !== 4 || isLoading}
              className={`w-full py-3 rounded-xl font-bold text-white transition-all ${
                otp.length === 4 && !isLoading
                  ? 'bg-orange-600 hover:bg-orange-700 shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {isLoading ? 'Verifying...' : 'Verify & Login'}
            </button>
            <p className="text-center text-xs text-gray-400">Use OTP: 1234 (Demo)</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthScreen;