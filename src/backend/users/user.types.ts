import { z } from 'zod';

export const userSchema = z.object({
  id: z.uuid(),
  nome: z.string().trim().min(1).max(255),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  senha: z.string().min(8).max(255),
});

export const createUserSchema = userSchema.omit({ id: true });
export const loginUserSchema = userSchema.pick({ email: true, senha: true });
export const publicUserSchema = userSchema.omit({ senha: true });

export type User = z.infer<typeof userSchema>;
export type CreateUserInput = z.input<typeof createUserSchema>;
export type LoginUserInput = z.input<typeof loginUserSchema>;
export type PublicUser = z.infer<typeof publicUserSchema>;
