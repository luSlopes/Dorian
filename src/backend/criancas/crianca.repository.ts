import { db } from '@/prisma/db';
import type { CrudRepository } from '../shared/crud';
import { PrismaCrudRepository } from '../shared/prisma-crud-repository';
import type { CreateCriancaInput, Crianca, UpdateCriancaInput } from './crianca.types';

export type CriancaRepository = CrudRepository<
  Crianca,
  CreateCriancaInput,
  UpdateCriancaInput
>;

export class PrismaCriancaRepository extends PrismaCrudRepository<
  Crianca,
  CreateCriancaInput,
  UpdateCriancaInput
> {
  constructor(model = db.orm.public.Crianca) {
    super(model);
  }
}

export const criancaRepository: CriancaRepository = new PrismaCriancaRepository();
