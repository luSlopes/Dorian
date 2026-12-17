import { z } from 'zod';

export const criancaSchema = z.object({
  id: z.uuid(),
  nome: z.string().trim().min(1).max(255),
  idResponsavel: z.uuid(),
  escola: z.string().trim().min(1).max(255),
  turma: z.string().trim().min(1).max(255),
  ano: z.string().trim().min(1).max(255),
});

export const createCriancaSchema = criancaSchema.omit({ id: true });
export const updateCriancaSchema = createCriancaSchema.partial();

export type Crianca = z.infer<typeof criancaSchema>;
export type CreateCriancaInput = z.input<typeof createCriancaSchema>;
export type UpdateCriancaInput = z.input<typeof updateCriancaSchema>;
