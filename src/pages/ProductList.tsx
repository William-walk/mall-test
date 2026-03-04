import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '@/components/ui/ProductCard';
import { products } from '@/lib/mockData';
import { Filter, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export const ProductList: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const sortParam = searchParams.get('sort') || 'featured';
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Category
    if (categoryParam && categoryParam !== 'all') {
      if (categoryParam === 'new') {
        result = result.filter(p => p.isNew);
      } else {
        result = result.filter(p => p.category === categoryParam);
      }
    }

    // Sort
    switch (sortParam) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        break;
    }

    return result;
  }, [categoryParam, sortParam]);

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSearchParams(prev => {
      prev.set('sort', e.target.value);
      return prev;
    });
  };

  const categories = [
    { id: 'all', name: '全部' },
    { id: 'dresses', name: '连衣裙' },
    { id: 'tops', name: '上装' },
    { id: 'bottoms', name: '下装' },
    { id: 'outerwear', name: '外套' }
  ];

  const categoryTitle = useMemo(() => {
    if (categoryParam === 'new') return '新品上市';
    const cat = categories.find(c => c.id === categoryParam);
    return cat ? cat.name : '所有商品';
  }, [categoryParam]);

  return (
    <div className="container mx-auto px-4 md:px-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 pt-8">
        <h1 className="text-2xl font-bold uppercase tracking-wide mb-4 md:mb-0">
          {categoryTitle}
        </h1>

        <div className="flex items-center space-x-4">
          <button 
            className="flex items-center space-x-2 text-sm font-medium uppercase tracking-wide hover:text-gray-600 md:hidden"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter size={16} />
            <span>筛选</span>
          </button>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500 hidden md:inline">排序:</span>
            <div className="relative">
              <select
                value={sortParam}
                onChange={handleSortChange}
                className="appearance-none bg-transparent border-none text-sm font-medium uppercase tracking-wide pr-8 focus:outline-none cursor-pointer"
              >
                <option value="featured">推荐</option>
                <option value="newest">新品</option>
                <option value="price-asc">价格: 从低到高</option>
                <option value="price-desc">价格: 从高到低</option>
              </select>
              <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className={cn("mb-8 overflow-hidden transition-all duration-300 md:block", isFilterOpen ? "max-h-96" : "max-h-0 md:max-h-full")}>
        <div className="flex flex-wrap gap-4 border-b border-gray-100 pb-4">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSearchParams({ category: cat.id })}
              className={cn(
                "text-sm uppercase tracking-wide hover:text-black transition-colors",
                (categoryParam === cat.id || (!categoryParam && cat.id === 'all')) ? "text-black font-bold border-b border-black" : "text-gray-500"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">暂无商品。</p>
          <button 
            onClick={() => setSearchParams({})}
            className="mt-4 text-black underline hover:text-gray-600"
          >
            重置筛选
          </button>
        </div>
      )}
    </div>
  );
};
