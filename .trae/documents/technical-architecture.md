## 1. 架构设计

```mermaid
graph TD
  A[用户浏览器] --> B[React前端应用]
  B --> C[Supabase客户端SDK]
  C --> D[Supabase服务]
  
  subgraph "前端层"
    B
  end
  
  subgraph "服务层（Supabase提供）"
    D
  end
  
  D --> E[身份验证]
  D --> F[PostgreSQL数据库]
  D --> G[对象存储]
```

## 2. 技术栈描述

* **前端**：React\@18 + Tailwind CSS\@3 + Vite

* **初始化工具**：vite-init

* **后端**：Supabase（BaaS平台）

* **状态管理**：React Context + useReducer

* **路由**：React Router\@6

* **UI组件**：HeadlessUI + 自定义组件

## 3. 路由定义

| 路由           | 用途              |
| ------------ | --------------- |
| /            | 首页，展示轮播图和商品推荐   |
| /login       | 登录页面，支持多种登录方式   |
| /register    | 注册页面，邮箱注册       |
| /products    | 商品列表页，展示所有商品    |
| /product/:id | 商品详情页，展示商品详细信息  |
| /cart        | 购物车页面，管理选购商品    |
| /checkout    | 结算页面，填写订单信息     |
| /payment     | 支付页面，选择支付方式     |
| <br />       | <br />          |
| /orders      | 订单管理页面，查看历史订单   |
| /profile     | 个人中心，管理个人信息     |
| /address     | 地址管理页面，维护收货地址   |
| /contact     | 联系客服页面，提供邮件联系方式 |

## 4. API定义

### 4.1 用户认证API

```
POST /auth/v1/token
```

请求参数：

| 参数名      | 参数类型   | 是否必需 | 描述     |
| -------- | ------ | ---- | ------ |
| email    | string | true | 用户邮箱地址 |
| password | string | true | 用户密码   |

响应参数：

| 参数名            | 参数类型   | 描述      |
| -------------- | ------ | ------- |
| access\_token  | string | JWT访问令牌 |
| refresh\_token | string | 刷新令牌    |
| user           | object | 用户信息对象  |

### 4.2 商品API

```
GET /rest/v1/products
```

查询参数：

| 参数名          | 参数类型   | 描述     |
| ------------ | ------ | ------ |
| category     | string | 商品分类筛选 |
| price\_range | string | 价格区间筛选 |
| sort         | string | 排序方式   |
| page         | number | 页码     |
| limit        | number | 每页数量   |

### 4.3 订单API

```
POST /rest/v1/orders
```

请求体：

| 参数名               | 参数类型   | 是否必需 | 描述     |
| ----------------- | ------ | ---- | ------ |
| items             | array  | true | 订单商品列表 |
| shipping\_address | object | true | 收货地址信息 |
| payment\_method   | string | true | 支付方式   |
| total\_amount     | number | true | 订单总金额  |

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
  USERS ||--o{ ORDERS : places
  USERS ||--o{ ADDRESSES : has
  ORDERS ||--o{ ORDER_ITEMS : contains
  PRODUCTS ||--o{ ORDER_ITEMS : included_in
  PRODUCTS ||--o{ PRODUCT_IMAGES : has
  PRODUCTS ||--o{ PRODUCT_REVIEWS : has
  
  USERS {
    uuid id PK
    string email UK
    string password_hash
    string full_name
    string phone
    timestamp created_at
    timestamp updated_at
  }
  
  ADDRESSES {
    uuid id PK
    uuid user_id FK
    string recipient_name
    string phone
    string province
    string city
    string district
    string detail_address
    boolean is_default
    timestamp created_at
  }
  
  PRODUCTS {
    uuid id PK
    string name
    string description
    decimal price
    string category
    json size_chart
    int stock_quantity
    boolean is_active
    timestamp created_at
  }
  
  PRODUCT_IMAGES {
    uuid id PK
    uuid product_id FK
    string image_url
    int sort_order
    boolean is_primary
  }
  
  PRODUCT_REVIEWS {
    uuid id PK
    uuid product_id FK
    uuid user_id FK
    int rating
    string comment
    timestamp created_at
  }
  
  ORDERS {
    uuid id PK
    uuid user_id FK
    string order_number UK
    decimal total_amount
    string status
    json shipping_address
    string payment_method
    timestamp created_at
    timestamp updated_at
  }
  
  ORDER_ITEMS {
    uuid id PK
    uuid order_id FK
    uuid product_id FK
    int quantity
    decimal unit_price
    string selected_size
  }
```

### 5.2 数据定义语言

用户表（users）

```sql
-- 创建用户表
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at DESC);
```

商品表（products）

```sql
-- 创建商品表
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL CHECK (price > 0),
  category VARCHAR(50) NOT NULL,
  size_chart JSONB,
  stock_quantity INTEGER DEFAULT 0 CHECK (stock_quantity >= 0),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_active ON products(is_active);
```

订单表（orders）

```sql
-- 创建订单表
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  order_number VARCHAR(20) UNIQUE NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL CHECK (total_amount > 0),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'shipped', 'delivered', 'cancelled')),
  shipping_address JSONB NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
```

### 5.3 权限设置

```sql
-- 匿名用户权限（只读）
GRANT SELECT ON products TO anon;
GRANT SELECT ON product_images TO anon;
GRANT SELECT ON product_reviews TO anon;

-- 认证用户权限（完全访问）
GRANT ALL PRIVILEGES ON users TO authenticated;
GRANT ALL PRIVILEGES ON addresses TO authenticated;
GRANT ALL PRIVILEGES ON orders TO authenticated;
GRANT ALL PRIVILEGES ON order_items TO authenticated;
GRANT ALL PRIVILEGES ON product_reviews TO authenticated;

-- RLS策略示例（订单表）
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- 用户只能查看自己的订单
CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

-- 用户只能创建自己的订单
CREATE POLICY "Users can create own orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

## 6. 部署建议

* **前端部署**：Vercel 或 Netlify，支持自动化部署

* **环境变量**：Supabase URL、Supabase Anon Key、支付接口配置

* **性能优化**：图片CDN加速、代码分割、懒加载

* **监控分析**：集成Google Analytics、错误监控Sentry

