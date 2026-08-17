interface EnvConfig {
  [key: string]: string | undefined;
}

function readNumber(config: EnvConfig, key: string, fallback: number): number {
  const value = config[key];
  if (!value) return fallback;

  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    throw new Error(`${key} must be a number`);
  }

  return parsed;
}

export function validateEnv(config: EnvConfig) {
  readNumber(config, 'PORT', 3000);
  readNumber(config, 'DB_PORT', 3306);
  readNumber(config, 'REDIS_PORT', 6379);
  readNumber(config, 'PRODUCT_CACHE_TTL_SECONDS', 300);

  return config;
}
