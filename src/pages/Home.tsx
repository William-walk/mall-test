import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '@/lib/mockData';

const BANNER_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop',
    title: '2026 春季系列',
    subtitle: '探索现代剪裁与永恒优雅的完美融合。'
  },
  {
    url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop',
    title: '都市极简风',
    subtitle: '为都市女性打造的日常穿搭指南。'
  },
  {
    url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop',
    title: '全新连衣裙系列',
    subtitle: '展现自信与魅力的最佳选择。'
  }
];

export const Home: React.FC = () => {
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % BANNER_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % BANNER_IMAGES.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + BANNER_IMAGES.length) % BANNER_IMAGES.length);
  };

  // 获取不同类型的商品
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section (Carousel) */}
      <section className="relative h-[85vh] w-full overflow-hidden group">
        {BANNER_IMAGES.map((banner, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentBanner ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={banner.url}
              alt={banner.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter uppercase animate-in slide-in-from-bottom-4 duration-700 fade-in">
                {banner.title}
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-lg font-light animate-in slide-in-from-bottom-6 duration-700 fade-in delay-100">
                {banner.subtitle}
              </p>
              <Link
                to="/products"
                className="bg-white text-black px-8 py-3 uppercase tracking-widest text-sm font-bold hover:bg-black hover:text-white transition-colors duration-300 animate-in slide-in-from-bottom-8 duration-700 fade-in delay-200"
              >
                立即选购
              </Link>
            </div>
          </div>
        ))}
        
        {/* Carousel Controls */}
        <button 
          onClick={prevBanner}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/30 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <ChevronLeft size={32} />
        </button>
        <button 
          onClick={nextBanner}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/30 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <ChevronRight size={32} />
        </button>
        
        {/* Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
          {BANNER_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBanner(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentBanner ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4 md:px-8">
        <h2 className="text-2xl font-bold mb-8 uppercase tracking-wide text-center">按分类选购</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { name: '连衣裙', linkName: 'dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1966&auto=format&fit=crop' },
            { name: '上装', linkName: 'tops', image: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=1911&auto=format&fit=crop' },
            { name: '配饰', linkName: 'accessories', image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=1887&auto=format&fit=crop' },
            { name: '男装', linkName: 'men', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop' }
          ].map((category) => (
            <Link key={category.name} to={`/products?category=${category.linkName}`} className="group relative h-[500px] overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-2xl font-bold uppercase tracking-wider flex items-center gap-2">
                  {category.name} <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-2 duration-300" />
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-bold uppercase tracking-wide">新品上市</h2>
          <Link to="/products?category=new" className="text-sm border-b border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
            查看全部
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
          {newArrivals.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="group cursor-pointer">
              <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-gray-100">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.isNew && <span className="absolute top-2 left-2 bg-white text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider">New</span>}
              </div>
              <h3 className="text-sm font-medium mb-1 group-hover:underline decoration-1 underline-offset-4">{product.name}</h3>
              <p className="text-sm text-gray-500">¥ {product.price.toFixed(2)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold uppercase tracking-wide mb-4">本周热销</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">探索最受欢迎的时尚单品，打造您的独特风格。</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
            {bestSellers.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="group cursor-pointer">
                <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-white">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2 left-2 bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">Hot</span>
                </div>
                <h3 className="text-sm font-medium mb-1 group-hover:underline decoration-1 underline-offset-4">{product.name}</h3>
                <p className="text-sm text-gray-500">¥ {product.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-block border border-black px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
            >
              浏览更多热销
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial / Feature Section */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="relative h-[600px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=2073&auto=format&fit=crop" 
            alt="Summer Editorial" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute bottom-0 left-0 p-8 md:p-16 text-white max-w-xl">
            <h2 className="text-4xl font-bold uppercase tracking-tighter mb-4">2026 夏季预览</h2>
            <p className="text-lg mb-8 font-light">轻盈面料与清新配色的碰撞，为您的夏日衣橱注入全新活力。</p>
            <Link
              to="/products?category=dresses"
              className="bg-white text-black px-8 py-3 uppercase tracking-widest text-sm font-bold hover:bg-black hover:text-white transition-colors duration-300"
            >
              探索系列
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
