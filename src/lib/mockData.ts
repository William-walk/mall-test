import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Oversized 纯棉衬衫',
    description: '挺括的 Oversized 衬衫，采用 100% 有机棉制成。经典领口设计，前襟纽扣，落肩剪裁，打造轻松休闲的版型。',
    price: 299,
    category: 'tops',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1888&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=1934&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNew: true
  },
  {
    id: '2',
    name: '高腰阔腿牛仔裤',
    description: '复古风格阔腿牛仔裤，采用优质丹宁面料。高腰设计，经典五袋款式，修饰腿部线条。',
    price: 399,
    category: 'bottoms',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1887&auto=format&fit=crop'
    ],
    sizes: ['24', '25', '26', '27', '28', '29', '30'],
    isBestSeller: true
  },
  {
    id: '3',
    name: '罗纹针织中长裙',
    description: '无袖中长裙，采用柔软罗纹针织面料。修身剪裁，侧边开衩设计，展现优雅身姿。',
    price: 359,
    category: 'dresses',
    images: [
      'https://images.unsplash.com/photo-1612336307429-8a898d10e223?q=80&w=1887&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: '4',
    name: '亚麻混纺西装外套',
    description: '剪裁讲究的西装外套，采用轻盈亚麻混纺面料。单排扣设计，平驳领，适合通勤与休闲。',
    price: 599,
    category: 'outerwear',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    isNew: true
  },
  {
    id: '5',
    name: '缎面吊带连衣裙',
    description: '优雅吊带连衣裙，采用光泽缎面面料。荡领设计，可调节细肩带，尽显女性魅力。',
    price: 459,
    category: 'dresses',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1946&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    isBestSeller: true
  },
  {
    id: '6',
    name: '短款针织开衫',
    description: '柔软针织开衫，短款剪裁。V领设计，前襟纽扣，百搭实穿。',
    price: 259,
    category: 'tops',
    images: [
      'https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=2072&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: '7',
    name: '经典修身西装外套',
    description: '男士经典修身西装外套，适合商务和正式场合。',
    price: 899,
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: true
  },
  {
    id: '8',
    name: '休闲棉质T恤',
    description: '舒适透气的男士棉质T恤，简约百搭。',
    price: 159,
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '9',
    name: '真丝印花衬衫',
    description: '优雅真丝印花衬衫，独特的艺术图案设计，触感顺滑。',
    price: 699,
    category: 'tops',
    images: [
      'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?q=80&w=1963&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    isNew: true
  },
  {
    id: '10',
    name: '羊毛混纺大衣',
    description: '经典双排扣羊毛大衣，保暖舒适，冬季必备单品。',
    price: 1299,
    category: 'outerwear',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1887&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    isBestSeller: true
  },
  {
    id: '11',
    name: '修身牛仔夹克',
    description: '经典复古牛仔夹克，水洗工艺，修身剪裁。',
    price: 499,
    category: 'outerwear',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=1887&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: '12',
    name: '极简纯白连衣裙',
    description: '纯白极简设计连衣裙，适合夏日度假与日常穿着。',
    price: 329,
    category: 'dresses',
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1888&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    isNew: true
  },
  {
    id: '13',
    name: '男士休闲工装裤',
    description: '多口袋设计工装裤，耐磨面料，实用与时尚兼备。',
    price: 359,
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1897&auto=format&fit=crop'
    ],
    sizes: ['28', '30', '32', '34']
  },
  {
    id: '14',
    name: '男士连帽卫衣',
    description: '宽松版型连帽卫衣，加绒内里，街头潮流风格。',
    price: 299,
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isBestSeller: true
  },
  {
    id: '15',
    name: '金属质感耳环',
    description: '几何造型金属耳环，金色光泽，点亮整体造型。',
    price: 99,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a51?q=80&w=1962&auto=format&fit=crop'
    ],
    sizes: ['One Size']
  },
  {
    id: '16',
    name: '真皮单肩包',
    description: '极简设计真皮单肩包，容量适中，通勤百搭。',
    price: 899,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1935&auto=format&fit=crop'
    ],
    sizes: ['One Size'],
    isNew: true
  }
];
