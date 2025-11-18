import React from 'react';
import { Product } from '../types';
import { Plus, Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  aiReasoning?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, aiReasoning }) => {
  return (
    <div className={`group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-natural-100 ${aiReasoning ? 'ring-2 ring-sage-500 ring-offset-2' : ''}`}>
      {aiReasoning && (
        <div className="absolute top-0 left-0 right-0 z-10 bg-sage-600 text-white text-xs font-bold px-3 py-1.5 text-center">
          ✨ Stylist Pick
        </div>
      )}
      
      <div className="relative aspect-[4/5] overflow-hidden bg-natural-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
        />
        <button className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white text-natural-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Heart size={18} />
        </button>
        
        {aiReasoning && (
           <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
             <p className="text-xs text-sage-600 italic">"{aiReasoning}"</p>
           </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-serif text-lg font-medium text-natural-900 leading-tight mb-1 line-clamp-1">
          {product.name}
        </h3>
        <div className="flex justify-between items-center mt-2">
          <span className="text-natural-600 font-sans">${product.price.toFixed(2)}</span>
          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-natural-100 hover:bg-natural-200 text-natural-800 transition-colors">
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};