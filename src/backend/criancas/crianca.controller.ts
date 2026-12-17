import { createCrudController } from '../shared/crud';
import { criancaService } from './crianca.service';
import { createCriancaSchema, updateCriancaSchema } from './crianca.types';

export const criancaController = createCrudController(criancaService, {
  create: createCriancaSchema,
  update: updateCriancaSchema,
});
