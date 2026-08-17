import { ValueTransformer } from 'typeorm';

export const decimalTransformer: ValueTransformer = {
  to: (value?: number | string | null) => value,
  from: (value?: string | null) => (value == null ? 0 : Number(value)),
};
