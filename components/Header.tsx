import React from 'react';
import { UserRole, UserProfile, VerificationStatus } from '../types';

interface HeaderProps {
  user: UserProfile | null;
  setRole: (role: UserRole) => void;
  cartCount: number;
  setView: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ user, setRole, cartCount, setView }) => {
  const role = user?.role || UserRole.BUYER;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo & Branding */}
        <div className="flex items-center cursor-pointer" onClick={() => setView('home')}>
          <div className="flex flex-col justify-center h-10">
            <p className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mt-1">QuickSteel</p>
          </div>
        </div>

        {/* Role Switcher (Only if User exists, otherwise hidden during auth/kyc usually) */}
        {user && (
          <div className="hidden md:flex bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setRole(UserRole.BUYER)}
              className={`px-4 py-1 rounded-full text-sm font-medium transition-all ${
                role === UserRole.BUYER ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Buyer
            </button>
            <button
              onClick={() => setRole(UserRole.TRADER)}
              className={`px-4 py-1 rounded-full text-sm font-medium transition-all ${
                role === UserRole.TRADER ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Trader
            </button>
          </div>
        )}

        {/* Actions */}
        {user && (
          <div className="flex items-center space-x-3">
            {user.verificationStatus === VerificationStatus.VERIFIED && (
                <div className="hidden sm:flex items-center bg-green-50 px-2 py-1 rounded-full border border-green-100">
                   <svg className="w-3 h-3 text-green-600 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                   <span className="text-[10px] font-bold text-green-700 uppercase tracking-wide">Verified {role}</span>
                </div>
            )}

            {role === UserRole.BUYER && (
              <button 
                onClick={() => setView('cart')}
                className="relative p-2 text-gray-600 hover:text-orange-600 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-orange-600 rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            )}
            
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white font-bold text-xs border-2 border-white shadow-sm">
              {user.businessName ? user.businessName.charAt(0) : (role === UserRole.BUYER ? 'B' : 'T')}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;