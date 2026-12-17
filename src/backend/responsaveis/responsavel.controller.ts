import { createCrudController } from '../shared/crud';
import { responsavelService } from './responsavel.service';
import { createResponsavelSchema, updateResponsavelSchema } from './responsavel.types';

export const responsavelController = createCrudController(responsavelService, {
  create: createResponsavelSchema,
  update: updateResponsavelSchema,
});
