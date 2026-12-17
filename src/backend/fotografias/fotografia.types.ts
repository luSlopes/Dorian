import { z } from 'zod';

const fotografiaFieldsSchema = z.object({
  idCrianca: z.uuid(),
  idResponsavel: z.uuid(),
  idEscola: z.uuid(),
  kit: z.enum(['1', '2', '3']),
  pago: z.boolean(),
  concluido: z.boolean(),
});

export const fotografiaSchema = fotografiaFieldsSchema.extend({
  id: z.uuid(),
  pago: z.boolean().default(false),
  concluido: z.boolean().default(false),
});

export const createFotografiaSchema = fotografiaSchema.omit({ id: true });
export const updateFotografiaSchema = fotografiaFieldsSchema.partial();

export type Fotografia = z.infer<typeof fotografiaSchema>;
export type Kit = Fotografia['kit'];
export type CreateFotografiaInput = z.input<typeof createFotografiaSchema>;
export type UpdateFotografiaInput = z.input<typeof updateFotografiaSchema>;
