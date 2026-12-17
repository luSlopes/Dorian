import { db } from '@/prisma/db';
import type { CrudRepository } from '../shared/crud';
import { PrismaCrudRepository } from '../shared/prisma-crud-repository';
import type {
  CreateFotografiaInput,
  Fotografia,
  UpdateFotografiaInput,
} from './fotografia.types';

export type FotografiaRepository = CrudRepository<
  Fotografia,
  CreateFotografiaInput,
  UpdateFotografiaInput
> & {
  findByEscolaId(idEscola: string): Promise<Fotografia[]>;
};

export class PrismaFotografiaRepository extends PrismaCrudRepository<
  Fotografia,
  CreateFotografiaInput,
  UpdateFotografiaInput
> {
  constructor(model = db.orm.public.Fotografia) {
    super(model);
  }

  async findByEscolaId(idEscola: string): Promise<Fotografia[]> {
    const schoolFilter = this.model as unknown as {
      where(where: { idEscola: string }): { all(): PromiseLike<Fotografia[]> };
    };
    return await schoolFilter.where({ idEscola }).all();
  }
}

export const fotografiaRepository: FotografiaRepository = new PrismaFotografiaRepository();
