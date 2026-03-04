import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '@/lib/mockData';
import { useCartStore } from '@/store/useCartStore';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { Star, Truck, ShieldCheck, RefreshCw } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const addItem = useCartStore((state) => state.addItem);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return <div className="text-center py-20">商品未找到</div>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem(product, selectedSize);
    // Optional: Show toast notification
    navigate('/cart');
  };

  return (
    <div className="container mx-auto px-4 md:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, index) => (
              <button
                key={index}
                className={cn(
                  "aspect-[3/4] overflow-hidden bg-gray-100 border-2 transition-colors",
                  activeImage === index ? "border-black" : "border-transparent"
                )}
                onClick={() => setActiveImage(index)}
              >
                <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold uppercase tracking-wide mb-2">{product.name}</h1>
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex text-yellow-500">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" className="text-gray-300" />
            </div>
            <span className="text-sm text-gray-500">(24 条评价)</span>
          </div>

          <p className="text-xl font-medium mb-8">¥ {product.price.toFixed(2)}</p>

          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Size Selection */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-bold uppercase tracking-wide">尺码</span>
              <button className="text-xs text-gray-500 underline">尺码指南</button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={cn(
                    "h-12 border flex items-center justify-center text-sm font-medium transition-all",
                    selectedSize === size
                      ? "border-black bg-black text-white"
                      : "border-gray-200 hover:border-black text-gray-900"
                  )}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && (
              <p className="text-red-500 text-xs mt-2">请选择尺码</p>
            )}
          </div>

          <Button
            size="lg"
            className="w-full mb-8"
            disabled={!selectedSize}
            onClick={handleAddToCart}
          >
            加入购物袋
          </Button>

          {/* Features */}
          <div className="space-y-4 text-sm text-gray-600 border-t pt-6">
            <div className="flex items-center space-x-3">
              <Truck size={18} />
              <span>满 ¥500 免运费</span>
            </div>
            <div className="flex items-center space-x-3">
              <RefreshCw size={18} />
              <span>30天内免费退换</span>
            </div>
            <div className="flex items-center space-x-3">
              <ShieldCheck size={18} />
              <span>安全支付保障</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
