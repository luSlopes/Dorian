import { createCrudController } from '../shared/crud';
import { fotografiaService } from './fotografia.service';
import { createFotografiaSchema, updateFotografiaSchema } from './fotografia.types';

export const fotografiaController = createCrudController(fotografiaService, {
  create: createFotografiaSchema,
  update: updateFotografiaSchema,
});
