import { describe, expect, test } from 'bun:test';
import { createUserSchema, loginUserSchema } from './user.types';

describe('user schemas', () => {
  test('normalizes the email on registration', () => {
    const result = createUserSchema.parse({
      nome: 'Maria Silva',
      email: '  MARIA@EXAMPLE.COM ',
      senha: 'senha-segura',
    });

    expect(result.email).toBe('maria@example.com');
  });

  test('uses email and password as login credentials', () => {
    expect(
      loginUserSchema.safeParse({ email: 'maria@example.com', senha: 'senha-segura' })
        .success,
    ).toBe(true);
    expect(loginUserSchema.safeParse({ nome: 'Maria', senha: 'senha-segura' }).success).toBe(false);
  });
});
