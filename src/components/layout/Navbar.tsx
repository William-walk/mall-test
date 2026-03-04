import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const cartItems = useCartStore((state) => state.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Handle scroll effect
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white",
        isScrolled ? "shadow-sm py-4" : "py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-tighter uppercase">
            MODA
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-wide">
            <Link to="/products?category=new" className="hover:text-gray-600 transition-colors">
              新品上市
            </Link>
            <Link to="/products" className="hover:text-gray-600 transition-colors">
              全系列
            </Link>
            <Link to="/products?category=dresses" className="hover:text-gray-600 transition-colors">
              连衣裙
            </Link>
            <Link to="/products?category=tops" className="hover:text-gray-600 transition-colors">
              上装
            </Link>
            <Link to="/products?category=men" className="hover:text-gray-600 transition-colors">
              男装
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search size={20} />
            </button>
            <Link to="/login" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User size={20} />
            </Link>
            <Link to="/cart" className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t py-4 px-4 shadow-lg animate-in slide-in-from-top-5">
            <div className="flex flex-col space-y-4 text-sm font-medium uppercase">
              <Link
                to="/products?category=new"
                className="py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                新品上市
              </Link>
              <Link
                to="/products"
                className="py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                全系列
              </Link>
              <Link
                to="/products?category=dresses"
                className="py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                连衣裙
              </Link>
              <Link
                to="/products?category=tops"
                className="py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                上装
              </Link>
              <Link
                to="/products?category=men"
                className="py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                男装
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
