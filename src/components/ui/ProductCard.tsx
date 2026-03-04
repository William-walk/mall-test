import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-gray-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.isNew && (
          <span className="absolute top-2 left-2 bg-white text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
            新品
          </span>
        )}
        {product.isBestSeller && (
          <span className="absolute top-2 left-2 bg-white text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
            热销
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-white/90 py-3 px-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-xs uppercase font-bold tracking-wider text-center">快速预览</p>
        </div>
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-gray-900 group-hover:underline decoration-1 underline-offset-4">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500">¥ {product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
};
