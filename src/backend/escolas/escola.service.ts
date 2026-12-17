import { BaseCrudService } from '../shared/crud';
import { escolaRepository, type EscolaRepository } from './escola.repository';
import type { CreateEscolaInput, Escola, UpdateEscolaInput } from './escola.types';
import { criancaRepository, type CriancaRepository } from '../criancas/crianca.repository';
import { fotografiaRepository, type FotografiaRepository } from '../fotografias/fotografia.repository';

export class EscolaService extends BaseCrudService<Escola, CreateEscolaInput, UpdateEscolaInput> {
  constructor(
    repository: EscolaRepository = escolaRepository,
    fotografiaRepo: FotografiaRepository = fotografiaRepository,
    criancaRepo: CriancaRepository = criancaRepository,
  ) {
    super(repository);
    this.fotografiaRepository = fotografiaRepo;
    this.criancaRepository = criancaRepo;
  }

  private readonly fotografiaRepository: FotografiaRepository;
  private readonly criancaRepository: CriancaRepository;

  override async delete(id: string): Promise<boolean> {
    const school = await this.repository.findById(id);
    if (!school) return false;

    const photographs = await this.fotografiaRepository.findByEscolaId(id);
    for (const photograph of photographs) {
      await this.fotografiaRepository.delete(photograph.id);
    }

    const children = await this.criancaRepository.findByEscola(school.nome);
    for (const child of children) {
      await this.criancaRepository.delete(child.id);
    }

    return this.repository.delete(id);
  }
}

export const escolaService = new EscolaService();
