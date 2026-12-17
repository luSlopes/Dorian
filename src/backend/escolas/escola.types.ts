import { z } from 'zod';

export const escolaSchema = z.object({
  id: z.uuid(),
  nome: z.string().trim().min(1).max(255),
});

export const createEscolaSchema = escolaSchema.omit({ id: true });
export const updateEscolaSchema = createEscolaSchema.partial();

export type Escola = z.infer<typeof escolaSchema>;
export type CreateEscolaInput = z.input<typeof createEscolaSchema>;
export type UpdateEscolaInput = z.input<typeof updateEscolaSchema>;
