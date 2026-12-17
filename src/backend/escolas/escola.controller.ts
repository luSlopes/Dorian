import { createCrudController } from '../shared/crud';
import { escolaService } from './escola.service';
import { createEscolaSchema, updateEscolaSchema } from './escola.types';

export const escolaController = createCrudController(escolaService, {
  create: createEscolaSchema,
  update: updateEscolaSchema,
});
