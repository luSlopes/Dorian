import { describe, expect, test } from 'bun:test';
import { updateFotografiaSchema } from './fotografia.types';

describe('fotografia update schema', () => {
  test('updates payment without changing work status', () => {
    expect(updateFotografiaSchema.parse({ pago: true })).toEqual({ pago: true });
  });

  test('updates work status without changing payment', () => {
    expect(updateFotografiaSchema.parse({ concluido: true })).toEqual({ concluido: true });
  });
});
