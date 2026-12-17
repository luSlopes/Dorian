import { BaseCrudService } from '../shared/crud';
import { escolaRepository, type EscolaRepository } from './escola.repository';
import type { CreateEscolaInput, Escola, UpdateEscolaInput } from './escola.types';

export class EscolaService extends BaseCrudService<Escola, CreateEscolaInput, UpdateEscolaInput> {
  constructor(repository: EscolaRepository = escolaRepository) {
    super(repository);
  }
}

export const escolaService = new EscolaService();
