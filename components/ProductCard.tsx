import React from 'react';
import { Product, UserRole } from '../types';
import { CURRENCY_SYMBOL } from '../constants';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
  role: UserRole;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd, role }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="relative h-32 bg-gray-100">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
        {product.isVerified && (
           <div className="absolute top-2 left-2 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center">
             <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
             MTC Verified
           </div>
        )}
        <div className="absolute bottom-2 right-2 bg-white/90 text-gray-700 text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm">
           {product.deliveryTimeHours}h Delivery
        </div>
      </div>

      <div className="p-3 flex flex-col flex-grow">
        <div className="flex justify-between items-start">
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
        </div>
        <p className="text-xs text-gray-500 mt-1">{product.dimensions}</p>
        <p className="text-xs text-gray-400 mt-0.5 flex items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mr-1"></span>
          {product.traderName} ({product.distance}km)
        </p>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <div>
             <span className="text-xs text-gray-500 line-through mr-1">{CURRENCY_SYMBOL}{Math.round(product.pricePerUnit * 1.1)}</span>
             <span className="text-base font-bold text-gray-900">{CURRENCY_SYMBOL}{product.pricePerUnit}</span>
             <span className="text-xs text-gray-500">/{product.unit}</span>
          </div>
          
          {role === UserRole.BUYER && (
            <button 
                onClick={() => onAdd(product)}
                className="bg-orange-50 text-orange-600 border border-orange-100 hover:bg-orange-600 hover:text-white font-medium text-sm px-4 py-1.5 rounded-lg transition-colors"
            >
                ADD
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;