import React from 'react';
import { Button } from '@/components/ui/Button';

export const Profile: React.FC = () => {
  // Mock User Data
  const user = {
    name: 'Jane Doe',
    email: 'jane@example.com',
  };

  // Mock Order History
  const orders = [
    {
      id: 'ORD-2026-001',
      date: '2026-02-28',
      total: 598.00,
      status: '处理中',
      items: [
        { name: 'Oversized 纯棉衬衫', quantity: 1, price: 299 },
        { name: 'Oversized 纯棉衬衫', quantity: 1, price: 299 }
      ]
    },
    {
      id: 'ORD-2025-045',
      date: '2025-12-15',
      total: 399.00,
      status: '已送达',
      items: [
        { name: '高腰阔腿牛仔裤', quantity: 1, price: 399 }
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 md:px-8 py-10 max-w-4xl">
      <h1 className="text-2xl font-bold uppercase tracking-wide mb-10">我的账户</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="space-y-2">
          <Button variant="ghost" className="w-full justify-start font-bold bg-gray-100">总览</Button>
          <Button variant="ghost" className="w-full justify-start">订单</Button>
          <Button variant="ghost" className="w-full justify-start">地址</Button>
          <Button variant="ghost" className="w-full justify-start">账户详情</Button>
          <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50">退出登录</Button>
        </div>

        {/* Content */}
        <div className="md:col-span-3 space-y-10">
          {/* Profile Info */}
          <div>
            <h2 className="text-lg font-bold uppercase tracking-wide mb-4">个人信息</h2>
            <div className="bg-gray-50 p-6 rounded-sm">
              <p className="font-medium">{user.name}</p>
              <p className="text-gray-500">{user.email}</p>
            </div>
          </div>

          {/* Recent Orders */}
          <div>
            <h2 className="text-lg font-bold uppercase tracking-wide mb-4">最近订单</h2>
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-gray-200 p-6 rounded-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-bold">{order.id}</p>
                      <p className="text-xs text-gray-500">{order.date}</p>
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-xs font-bold uppercase tracking-wider rounded-full">
                      {order.status}
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span>{item.quantity}x {item.name}</span>
                        <span>¥ {item.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-4 flex justify-between font-bold">
                    <span>总计</span>
                    <span>¥ {order.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
