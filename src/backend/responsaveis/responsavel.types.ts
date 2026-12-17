import { z } from 'zod';

export const responsavelSchema = z.object({
  id: z.uuid(),
  nomeCompleto: z.string().trim().min(1).max(255),
  telefone: z.string().trim().min(1).max(255),
});

export const createResponsavelSchema = responsavelSchema.omit({ id: true });
export const updateResponsavelSchema = createResponsavelSchema.partial();

export type Responsavel = z.infer<typeof responsavelSchema>;
export type CreateResponsavelInput = z.input<typeof createResponsavelSchema>;
export type UpdateResponsavelInput = z.input<typeof updateResponsavelSchema>;
