import { z } from 'zod';

export const fotografiaSchema = z.object({
  id: z.uuid(),
  idCrianca: z.uuid(),
  idResponsavel: z.uuid(),
  idEscola: z.uuid(),
  kit: z.enum(['1', '2', '3']),
  pago: z.boolean().default(false),
  concluido: z.boolean().default(false),
});

export const createFotografiaSchema = fotografiaSchema.omit({ id: true });
export const updateFotografiaSchema = createFotografiaSchema.partial();

export type Fotografia = z.infer<typeof fotografiaSchema>;
export type Kit = Fotografia['kit'];
export type CreateFotografiaInput = z.input<typeof createFotografiaSchema>;
export type UpdateFotografiaInput = z.input<typeof updateFotografiaSchema>;
