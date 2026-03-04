import React from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '@/store/useCartStore';
import { Button } from '@/components/ui/Button';
import { Trash2, Plus, Minus } from 'lucide-react';

export const Cart: React.FC = () => {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const total = totalPrice();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold uppercase tracking-wide mb-6">购物袋是空的</h1>
        <p className="text-gray-500 mb-8">看起来您还没有添加任何商品。</p>
        <Link to="/products">
          <Button size="lg">开始购物</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-8 py-10">
      <h1 className="text-2xl font-bold uppercase tracking-wide mb-10">购物袋 ({items.length})</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="flex-grow space-y-8">
          {items.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 border-b border-gray-100 pb-8">
              <Link to={`/product/${item.id}`} className="w-24 h-32 bg-gray-100 flex-shrink-0">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <Link to={`/product/${item.id}`} className="font-medium hover:underline">
                      {item.name}
                    </Link>
                    <span className="font-medium">¥ {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">尺码: {item.selectedSize}</p>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center border border-gray-200 rounded-sm">
                    <button
                      className="p-1 hover:bg-gray-50 transition-colors"
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      className="p-1 hover:bg-gray-50 transition-colors"
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id, item.selectedSize)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:w-96 flex-shrink-0">
          <div className="bg-gray-50 p-6 rounded-sm">
            <h2 className="text-lg font-bold uppercase tracking-wide mb-6">订单摘要</h2>
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">小计</span>
                <span className="font-medium">¥ {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">运费</span>
                <span className="font-medium">免费</span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-4 mt-4">
                <span className="font-bold">总计</span>
                <span className="font-bold text-lg">¥ {total.toFixed(2)}</span>
              </div>
            </div>
            <Link to="/checkout">
              <Button className="w-full" size="lg">结算</Button>
            </Link>
            <div className="mt-6 text-xs text-gray-500 text-center">
              <p>安全结算 - SSL加密</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
