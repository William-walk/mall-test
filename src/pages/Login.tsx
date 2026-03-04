import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export const Login: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login logic
    console.log("Login submitted");
  };

  return (
    <div className="container mx-auto px-4 max-w-md py-20">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold uppercase tracking-wide mb-2">登录</h1>
        <p className="text-gray-500 text-sm">欢迎回到 MODA</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs uppercase font-bold tracking-wider text-gray-500" htmlFor="email">
            邮箱
          </label>
          <Input id="email" type="email" placeholder="name@example.com" required />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-xs uppercase font-bold tracking-wider text-gray-500" htmlFor="password">
              密码
            </label>
            <Link to="/forgot-password" className="text-xs text-gray-500 hover:text-black hover:underline">
              忘记密码？
            </Link>
          </div>
          <Input id="password" type="password" required />
        </div>

        <Button type="submit" className="w-full" size="lg">
          登录
        </Button>
      </form>

      <div className="mt-8 text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-gray-500">或通过以下方式登录</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline">微信</Button>
          <Button variant="outline">支付宝</Button>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          还没有账号？{' '}
          <Link to="/register" className="text-black font-bold hover:underline">
            立即注册
          </Link>
        </p>
      </div>
    </div>
  );
};
