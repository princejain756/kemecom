
import React from 'react';
import { CURRENCY_SYMBOL } from '../constants';

interface MiniCartProps {
  count: number;
  total: number;
  onViewCart: () => void;
}

const MiniCart: React.FC<MiniCartProps> = ({ count, total, onViewCart }) => {
  if (count === 0) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-40 animate-slide-up">
      <div 
        onClick={onViewCart}
        className="bg-gray-900 text-white rounded-xl p-4 shadow-xl flex justify-between items-center cursor-pointer hover:bg-gray-800 transition-colors"
      >
        <div className="flex flex-col">
           <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">{count} {count === 1 ? 'Item' : 'Items'}</span>
           <span className="text-lg font-bold">{CURRENCY_SYMBOL}{total}</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold text-white">
           View Cart
           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </div>
      </div>
    </div>
  );
};

export default MiniCart;
