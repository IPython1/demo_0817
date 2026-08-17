# 电商交易系统

这是一个前后端分离的电商交易系统 Demo，主要实现商品浏览、加入购物车、创建订单、订单查询和模拟支付流程。

## 项目内容

- `frontend/`: Vue 3 + TypeScript + Element Plus + vue-router + Pinia 前端应用
- `backend/`: NestJS + TypeScript + TypeORM + MySQL + Redis 后端应用
- `docker-compose.yml`: 本地 MySQL 和 Redis 容器配置
- `openspec/changes/build-ecommerce-transaction-system/`: OpenSpec 需求、设计、规格和任务记录
- `prompt.md`: Codex prompt 日志和对话轨迹说明
- `架构设计.md`: 后端分层架构参考说明

## 功能说明

- 商品列表和商品详情展示
- 商品加入购物车、调整数量、移除商品
- 创建待支付订单，并扣减库存
- 查询订单详情和订单商品明细
- 模拟支付订单，支付成功后更新订单状态
- 使用 Redis 缓存商品列表和商品详情；缓存不可用时回退到 MySQL
- 后端启动时，如果商品表为空，会自动写入演示商品数据

## 技术架构

后端按 `架构设计.md` 中的分层思路组织：

- `ecommerce-api`: REST API 入口和 DTO 校验
- `ecommerce-service`: 用例服务层
- `ecommerce-manager`: 核心业务编排，如库存校验、下单事务、支付状态流转
- `ecommerce-dal`: TypeORM 实体、仓储和种子数据
- `ecommerce-sal`: Redis 缓存、模拟支付网关等外部适配
- `ecommerce-events`: 支付完成事件和监听器
- `ecommerce-common`: 配置、枚举、响应包装、公共转换器

前端主要页面：

- `/products`: 商品列表
- `/products/:id`: 商品详情
- `/cart`: 购物车和下单页
- `/orders/:id`: 订单详情和支付页

## 本地运行

### 1. 启动 MySQL 和 Redis

如果本机安装了 Docker，可以直接使用：

```bash
docker compose up -d
```

如果不用 Docker，也可以本机手动安装 MySQL 和 Redis。需要保证：

- MySQL 监听 `localhost:3306`
- Redis 监听 `localhost:6379`
- MySQL 中存在数据库 `ecommerce`
- MySQL 中存在用户 `ecommerce`，密码 `ecommerce`

手动初始化 MySQL 示例：

```sql
CREATE DATABASE ecommerce CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'ecommerce'@'localhost' IDENTIFIED BY 'ecommerce';
GRANT ALL PRIVILEGES ON ecommerce.* TO 'ecommerce'@'localhost';
FLUSH PRIVILEGES;
```

### 2. 启动后端

```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
```

后端默认地址：`http://localhost:3000/api`

### 3. 启动前端

```bash
cd frontend
npm install
npm run dev
```

前端默认地址：`http://localhost:5173`

如果前端需要显式指定后端地址，可以在 `frontend/.env.local` 中配置：

```bash
VITE_API_BASE_URL=http://localhost:3000/api
```

## 核心接口

- `GET /api/products`: 查询商品列表
- `GET /api/products/:id`: 查询商品详情
- `POST /api/orders`: 创建待支付订单
- `GET /api/orders/:id`: 查询订单详情
- `POST /api/payments`: 支付订单

创建订单请求示例：

```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 2
    }
  ]
}
```

支付请求示例：

```json
{
  "orderId": "订单ID",
  "channel": "MOCK_CARD"
}
```

## 验证结果

已执行并通过以下构建验证：

```bash
cd backend && npm run build
cd frontend && npm run build
cd backend && npm audit --audit-level=high
cd frontend && npm audit --audit-level=high
```

说明：前后端构建均通过，依赖审计结果均为 `found 0 vulnerabilities`。后端运行依赖 MySQL 和 Redis 服务；如果本机没有启动数据库服务，后端开发进程会因为无法连接数据库而不能完整运行。

## 提交说明

建议提交以下内容：

- `backend/`
- `frontend/`
- `docker-compose.yml`
- `README.md`
- `prompt.md`
- `openspec/`
- `架构设计.md`

不建议提交：

- `node_modules/`
- `dist/`
- `.env`
- `.idea/`
- `.codegraph/`
