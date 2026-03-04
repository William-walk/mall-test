import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@/store/useCartStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCartStore();
  const total = totalPrice();

  const [step, setStep] = useState<'shipping' | 'payment'>('shipping');

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock payment processing
    setTimeout(() => {
      clearCart();
      navigate('/profile'); // Redirect to profile/orders
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 max-w-4xl">
      <h1 className="text-2xl font-bold uppercase tracking-wide mb-10 text-center">结算</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Forms */}
        <div className="lg:col-span-2">
          {step === 'shipping' ? (
            <form onSubmit={handleShippingSubmit} className="space-y-6">
              <h2 className="text-lg font-bold uppercase tracking-wide mb-4">收货地址</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-gray-500">姓名</label>
                  <Input required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-gray-500">手机号码</label>
                  <Input required type="tel" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-wider text-gray-500">详细地址</label>
                <Input required placeholder="街道、小区、门牌号" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-gray-500">城市</label>
                  <Input required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-wider text-gray-500">邮政编码</label>
                  <Input required />
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg">继续支付</Button>
            </form>
          ) : (
            <form onSubmit={handlePaymentSubmit} className="space-y-6">
              <h2 className="text-lg font-bold uppercase tracking-wide mb-4">支付方式</h2>
              
              <div className="space-y-4">
                <div className="border p-4 rounded-sm flex items-center space-x-3 cursor-pointer hover:border-black transition-colors">
                  <input type="radio" name="payment" id="alipay" className="accent-black" defaultChecked />
                  <label htmlFor="alipay" className="flex-grow cursor-pointer font-medium">支付宝</label>
                </div>
                <div className="border p-4 rounded-sm flex items-center space-x-3 cursor-pointer hover:border-black transition-colors">
                  <input type="radio" name="payment" id="wechat" className="accent-black" />
                  <label htmlFor="wechat" className="flex-grow cursor-pointer font-medium">微信支付</label>
                </div>
                <div className="border p-4 rounded-sm flex items-center space-x-3 cursor-pointer hover:border-black transition-colors">
                  <input type="radio" name="payment" id="card" className="accent-black" />
                  <label htmlFor="card" className="flex-grow cursor-pointer font-medium">银行卡支付</label>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button type="button" variant="outline" onClick={() => setStep('shipping')} className="flex-1">返回</Button>
                <Button type="submit" className="flex-1" size="lg">立即支付</Button>
              </div>
            </form>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 p-6 rounded-sm h-fit">
          <h2 className="text-lg font-bold uppercase tracking-wide mb-6">订单摘要</h2>
          <div className="space-y-4 mb-6">
            {items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                <div className="w-16 h-20 bg-gray-200 flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                  <p className="text-xs text-gray-500">尺码: {item.selectedSize} x {item.quantity}</p>
                  <p className="text-sm font-medium mt-1">¥ {(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">小计</span>
              <span className="font-medium">¥ {total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">运费</span>
              <span className="font-medium">免费</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200 mt-2">
              <span className="font-bold">总计</span>
              <span className="font-bold text-lg">¥ {total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
