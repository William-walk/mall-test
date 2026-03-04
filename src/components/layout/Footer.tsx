import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Newsletter */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider">订阅我们的通讯</h3>
            <p className="text-gray-400 mb-4 text-sm">
              订阅以获取最新资讯、独家优惠等信息。
            </p>
            <div className="flex max-w-md">
              <input
                type="email"
                placeholder="输入您的邮箱"
                className="flex-1 bg-transparent border-b border-gray-600 py-2 px-0 text-white focus:outline-none focus:border-white transition-colors placeholder-gray-500"
              />
              <button className="ml-4 text-sm font-bold uppercase tracking-wider hover:text-gray-300 transition-colors">
                订阅
              </button>
            </div>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-sm font-bold mb-4 uppercase tracking-wider">帮助中心</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/contact" className="hover:text-white transition-colors">联系我们</Link></li>
              <li><Link to="/shipping" className="hover:text-white transition-colors">配送信息</Link></li>
              <li><Link to="/returns" className="hover:text-white transition-colors">退换货政策</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">常见问题</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm font-bold mb-4 uppercase tracking-wider">关于我们</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">品牌故事</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">加入我们</Link></li>
              <li><Link to="/sustainability" className="hover:text-white transition-colors">可持续发展</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">隐私政策</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} MODA. 版权所有.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="mailto:contact@moda.com" className="text-gray-400 hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};
