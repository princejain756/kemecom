import React from 'react';
import { UserProfile, UserRole, VerificationStatus } from '../types';

interface AccountScreenProps {
  user: UserProfile;
  onLogout: () => void;
}

const AccountScreen: React.FC<AccountScreenProps> = ({ user, onLogout }) => {
  const isVerified = user.verificationStatus === VerificationStatus.VERIFIED;

  const QuickAction = ({ icon, label, colorClass }: { icon: React.ReactNode, label: string, colorClass: string }) => (
    <button className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all active:scale-95">
      <div className={`w-10 h-10 ${colorClass} rounded-full flex items-center justify-center mb-2`}>
        {icon}
      </div>
      <span className="text-xs font-medium text-gray-700">{label}</span>
    </button>
  );

  const MenuItem = ({ icon, label, subLabel, onClick, isDestructive = false }: { icon: React.ReactNode, label: string, subLabel?: string, onClick?: () => void, isDestructive?: boolean }) => (
    <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 bg-white border-b border-gray-50 last:border-b-0 hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center">
        <div className={`mr-4 ${isDestructive ? 'text-red-500' : 'text-gray-400'}`}>
            {icon}
        </div>
        <div className="text-left">
            <p className={`text-sm font-medium ${isDestructive ? 'text-red-600' : 'text-gray-900'}`}>{label}</p>
            {subLabel && <p className="text-xs text-gray-400 mt-0.5">{subLabel}</p>}
        </div>
      </div>
      <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-32 animate-fade-in">
      
      {/* 1. Profile Header */}
      <div className="bg-white px-6 pt-8 pb-6 rounded-b-3xl shadow-sm border-b border-gray-100">
        <div className="flex items-center justify-between mb-6">
           <h1 className="text-2xl font-bold text-gray-900">My Account</h1>
           <button className="text-sm text-orange-600 font-semibold">Edit</button>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-black rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg ring-4 ring-gray-50">
              {user.businessName ? user.businessName.charAt(0) : 'U'}
           </div>
           <div>
              <h2 className="text-lg font-bold text-gray-900 leading-tight">
                {user.businessName || 'QuickSteel User'}
              </h2>
              <p className="text-sm text-gray-500 mt-1">+91 {user.mobile}</p>
              <div className="mt-2 flex items-center gap-2">
                 <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider rounded-md border border-gray-200">
                    {user.role}
                 </span>
                 {isVerified ? (
                    <span className="flex items-center text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-md border border-green-100">
                        <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                        KYC Verified
                    </span>
                 ) : (
                    <span className="flex items-center text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100">
                        KYC Pending
                    </span>
                 )}
              </div>
           </div>
        </div>
      </div>

      {/* 2. Verification Banner (if needed) */}
      {!isVerified && (
        <div className="mx-4 mt-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-4 text-white shadow-lg shadow-orange-200 relative overflow-hidden">
            <div className="relative z-10">
                <h3 className="font-bold text-sm">Complete Business KYC</h3>
                <p className="text-xs text-orange-100 mt-1 pr-8">Verify your GST to unlock credit limits and wholesale pricing.</p>
                <button className="mt-3 bg-white text-orange-600 px-4 py-1.5 rounded-lg text-xs font-bold shadow-sm">
                    Verify Now
                </button>
            </div>
            <div className="absolute -right-2 -bottom-4 text-white opacity-10">
                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
            </div>
        </div>
      )}

      {/* 3. Quick Actions Grid */}
      <div className="mx-4 mt-6 grid grid-cols-4 gap-3">
        <QuickAction 
            label="Orders" 
            colorClass="bg-blue-50 text-blue-600"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>} 
        />
        <QuickAction 
            label="Wallet" 
            colorClass="bg-green-50 text-green-600"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>} 
        />
        <QuickAction 
            label="Address" 
            colorClass="bg-purple-50 text-purple-600"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} 
        />
        <QuickAction 
            label="Support" 
            colorClass="bg-pink-50 text-pink-600"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>} 
        />
      </div>

      {/* 4. Business Details Section */}
      <div className="mx-4 mt-6">
        <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">Business Profile</h3>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <MenuItem 
                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
                label="GST Details"
                subLabel={user.gstNumber || "Not Provided"}
            />
            <MenuItem 
                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>}
                label="PAN Information"
                subLabel={user.panNumber || "Not Provided"}
            />
            <MenuItem 
                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
                label="Registered Address"
                subLabel={user.address || "Not Provided"}
            />
        </div>
      </div>

      {/* 5. General Settings */}
      <div className="mx-4 mt-6">
        <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">General</h3>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
             <MenuItem 
                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                label="About QuickSteel"
            />
             <MenuItem 
                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
                label="Terms & Policies"
            />
            <MenuItem 
                icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>}
                label="Logout"
                isDestructive={true}
                onClick={onLogout}
            />
        </div>
      </div>
      
      <div className="text-center mt-8 text-xs text-gray-400">
         v1.0.0 • QuickSteel Ltd.
      </div>
    </div>
  );
};

export default AccountScreen;