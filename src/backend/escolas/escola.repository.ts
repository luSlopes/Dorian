import { db } from '@/prisma/db';
import type { CrudRepository } from '../shared/crud';
import { PrismaCrudRepository } from '../shared/prisma-crud-repository';
import type { CreateEscolaInput, Escola, UpdateEscolaInput } from './escola.types';

export type EscolaRepository = CrudRepository<Escola, CreateEscolaInput, UpdateEscolaInput>;

export class PrismaEscolaRepository extends PrismaCrudRepository<
  Escola,
  CreateEscolaInput,
  UpdateEscolaInput
> {
  constructor(model = db.orm.public.Escola) {
    super(model);
  }
}

export const escolaRepository: EscolaRepository = new PrismaEscolaRepository();
