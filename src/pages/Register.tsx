import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export const Register: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock register logic
    console.log("Register submitted");
  };

  return (
    <div className="container mx-auto px-4 max-w-md py-20">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold uppercase tracking-wide mb-2">创建账号</h1>
        <p className="text-gray-500 text-sm">注册以享受独家优惠和更快捷的结算体验</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs uppercase font-bold tracking-wider text-gray-500" htmlFor="name">
            姓名
          </label>
          <Input id="name" type="text" placeholder="您的姓名" required />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase font-bold tracking-wider text-gray-500" htmlFor="email">
            邮箱
          </label>
          <Input id="email" type="email" placeholder="name@example.com" required />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase font-bold tracking-wider text-gray-500" htmlFor="password">
            密码
          </label>
          <Input id="password" type="password" required />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase font-bold tracking-wider text-gray-500" htmlFor="confirm-password">
            确认密码
          </label>
          <Input id="confirm-password" type="password" required />
        </div>

        <div className="flex items-center space-x-2">
          <input type="checkbox" id="terms" className="rounded border-gray-300" required />
          <label htmlFor="terms" className="text-sm text-gray-500">
            我同意 <Link to="/terms" className="text-black hover:underline">服务条款</Link> 和 <Link to="/privacy" className="text-black hover:underline">隐私政策</Link>
          </label>
        </div>

        <Button type="submit" className="w-full" size="lg">
          创建账号
        </Button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          已有账号？{' '}
          <Link to="/login" className="text-black font-bold hover:underline">
            立即登录
          </Link>
        </p>
      </div>
    </div>
  );
};
