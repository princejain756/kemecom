import React, { useState } from 'react';
import { UserRole } from '../types';

interface KycScreenProps {
  role: UserRole;
  onComplete: (data: { businessName: string; gst: string; pan: string; address: string }) => void;
}

const KycScreen: React.FC<KycScreenProps> = ({ role, onComplete }) => {
  const [gst, setGst] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [fetched, setFetched] = useState(false);
  
  // Form State
  const [businessName, setBusinessName] = useState('');
  const [pan, setPan] = useState('');
  const [address, setAddress] = useState('');

  const handleFetchGst = () => {
    if (gst.length < 5) return;
    setIsFetching(true);
    
    // Simulate API Fetch
    setTimeout(() => {
      setIsFetching(false);
      setFetched(true);
      setBusinessName('QuickSteel Works Pvt Ltd');
      setAddress('Plot 45, Peenya Industrial Area, Phase 2, Bangalore - 560058');
      setPan('ABCDE1234F');
    }, 1500);
  };

  const handleSubmit = () => {
    onComplete({
        businessName,
        gst,
        pan,
        address
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6 mt-4">
          <h1 className="text-2xl font-bold text-gray-900">Complete KYC</h1>
          <p className="text-gray-500 text-sm">
            Verify your business to get the 
            <span className="font-bold text-green-600 mx-1">Verified {role === UserRole.TRADER ? 'Trader' : 'Buyer'}</span>
            badge.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* GST Section */}
            <div className="p-6 border-b border-gray-100">
                <label className="block text-sm font-semibold text-gray-900 mb-2">GST Number</label>
                <div className="flex gap-3">
                    <input 
                        type="text" 
                        value={gst}
                        onChange={(e) => setGst(e.target.value.toUpperCase())}
                        placeholder="29AAAAA0000A1Z5"
                        className="flex-1 p-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 outline-none uppercase"
                    />
                    <button 
                        onClick={handleFetchGst}
                        disabled={isFetching || gst.length < 3}
                        className="bg-indigo-50 text-indigo-600 px-4 rounded-xl font-semibold text-sm hover:bg-indigo-100 disabled:opacity-50 flex items-center"
                    >
                        {isFetching ? (
                            <span className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></span>
                        ) : 'Fetch Details'}
                    </button>
                </div>
                {!fetched && <p className="text-xs text-gray-400 mt-2">Enter GST to auto-fill business details.</p>}
            </div>

            {/* Details Form */}
            <div className={`p-6 space-y-5 transition-opacity duration-500 ${fetched ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                    <input 
                        type="text" 
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 font-medium focus:bg-white focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
                    <input 
                        type="text" 
                        value={pan}
                        onChange={(e) => setPan(e.target.value)}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Registered Address</label>
                    <textarea 
                        rows={3}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-2 focus:ring-orange-500 outline-none"
                    ></textarea>
                </div>

                <div className="pt-4">
                    <button 
                        onClick={handleSubmit}
                        className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-green-200 hover:bg-green-700 transition-all flex items-center justify-center"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Complete Verification
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default KycScreen;