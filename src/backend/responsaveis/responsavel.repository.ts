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

type ResponsavelLookupModel = {
  where(where: { nomeCompleto: string; telefone: string }): {
    first(): PromiseLike<Responsavel | null>;
  };
};

export class PrismaResponsavelRepository extends PrismaCrudRepository<
  Responsavel,
  CreateResponsavelInput,
  UpdateResponsavelInput
> {
  constructor(model = db.orm.public.Responsavel) {
    super(model);
  }

  async findByNomeCompletoAndTelefone(
    nomeCompleto: string,
    telefone: string,
  ): Promise<Responsavel | null> {
    const lookupModel = this.model as unknown as ResponsavelLookupModel;
    return await lookupModel.where({ nomeCompleto, telefone }).first();
  }

  override async create(data: CreateResponsavelInput): Promise<Responsavel> {
    const existing = await this.findByNomeCompletoAndTelefone(
      data.nomeCompleto,
      data.telefone,
    );
    return existing ?? (await super.create(data));
  }
}

export const responsavelRepository: ResponsavelRepository = new PrismaResponsavelRepository();
