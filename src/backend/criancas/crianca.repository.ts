import { db } from '@/prisma/db';
import type { CrudRepository } from '../shared/crud';
import { PrismaCrudRepository } from '../shared/prisma-crud-repository';
import type { CreateCriancaInput, Crianca, UpdateCriancaInput } from './crianca.types';

export type CriancaRepository = CrudRepository<
  Crianca,
  CreateCriancaInput,
  UpdateCriancaInput
> & {
  findByEscola(escola: string): Promise<Crianca[]>;
};

type CriancaLookupModel = {
  where(where: { nome: string; idResponsavel: string; escola: string }): {
    first(): PromiseLike<Crianca | null>;
  };
};

type CriancaSchoolModel = {
  where(where: { escola: string }): { all(): PromiseLike<Crianca[]> };
};

export class PrismaCriancaRepository extends PrismaCrudRepository<
  Crianca,
  CreateCriancaInput,
  UpdateCriancaInput
> {
  constructor(model = db.orm.public.Crianca) {
    super(model);
  }

  async findByNomeResponsavelAndEscola(
    nome: string,
    idResponsavel: string,
    escola: string,
  ): Promise<Crianca | null> {
    const lookupModel = this.model as unknown as CriancaLookupModel;
    return await lookupModel.where({ nome, idResponsavel, escola }).first();
  }

  async findByEscola(escola: string): Promise<Crianca[]> {
    const schoolModel = this.model as unknown as CriancaSchoolModel;
    return await schoolModel.where({ escola }).all();
  }

  override async create(data: CreateCriancaInput): Promise<Crianca> {
    const existing = await this.findByNomeResponsavelAndEscola(
      data.nome,
      data.idResponsavel,
      data.escola,
    );
    return existing ?? (await super.create(data));
  }
}

export const criancaRepository: CriancaRepository = new PrismaCriancaRepository();
