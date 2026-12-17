import { db } from '@/prisma/db';
import type { CrudRepository } from '../shared/crud';
import { PrismaCrudRepository } from '../shared/prisma-crud-repository';
import type {
  CreateResponsavelInput,
  Responsavel,
  UpdateResponsavelInput,
} from './responsavel.types';

export type ResponsavelRepository = CrudRepository<
  Responsavel,
  CreateResponsavelInput,
  UpdateResponsavelInput
>;

export class PrismaResponsavelRepository extends PrismaCrudRepository<
  Responsavel,
  CreateResponsavelInput,
  UpdateResponsavelInput
> {
  constructor(model = db.orm.public.Responsavel) {
    super(model);
  }
}

export const responsavelRepository: ResponsavelRepository = new PrismaResponsavelRepository();
