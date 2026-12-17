import { BaseCrudService } from '../shared/crud';
import {
  fotografiaRepository,
  type FotografiaRepository,
} from './fotografia.repository';
import type {
  CreateFotografiaInput,
  Fotografia,
  UpdateFotografiaInput,
} from './fotografia.types';

export class FotografiaService extends BaseCrudService<
  Fotografia,
  CreateFotografiaInput,
  UpdateFotografiaInput
> {
  private readonly fotografiaRepository: FotografiaRepository;

  constructor(repository: FotografiaRepository = fotografiaRepository) {
    super(repository);
    this.fotografiaRepository = repository;
  }

  listByEscolaId(idEscola: string): Promise<Fotografia[]> {
    return this.fotografiaRepository.findByEscolaId(idEscola);
  }
}

export const fotografiaService = new FotografiaService();
