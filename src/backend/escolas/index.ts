export { escolaController } from './escola.controller';
export {
  escolaRepository,
  PrismaEscolaRepository,
  type EscolaRepository,
} from './escola.repository';
export { escolaService, EscolaService } from './escola.service';
export { createEscolaSchema, escolaSchema, updateEscolaSchema } from './escola.types';
export type { CreateEscolaInput, Escola, UpdateEscolaInput } from './escola.types';
