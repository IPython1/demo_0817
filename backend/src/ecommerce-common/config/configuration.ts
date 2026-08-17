export default () => ({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    username: process.env.DB_USERNAME || 'ecommerce',
    password: process.env.DB_PASSWORD || 'ecommerce',
    name: process.env.DB_DATABASE || 'ecommerce',
    synchronize: (process.env.DB_SYNCHRONIZE || 'true') === 'true',
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT || 6379),
    password: process.env.REDIS_PASSWORD || undefined,
    productCacheTtlSeconds: Number(process.env.PRODUCT_CACHE_TTL_SECONDS || 300),
  },
});
