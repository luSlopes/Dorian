import { BaseCrudService } from '../shared/crud';
import { criancaRepository, type CriancaRepository } from './crianca.repository';
import type { CreateCriancaInput, Crianca, UpdateCriancaInput } from './crianca.types';

export class CriancaService extends BaseCrudService<
  Crianca,
  CreateCriancaInput,
  UpdateCriancaInput
> {
  constructor(repository: CriancaRepository = criancaRepository) {
    super(repository);
  }
}

export const criancaService = new CriancaService();
