import type { CrudRepository } from './crud';

export interface PrismaCrudModel<TEntity, TCreateInput, TUpdateInput> {
  all(): PromiseLike<TEntity[]>;
  first(where: { id: string }): PromiseLike<TEntity | null>;
  create(data: TCreateInput): PromiseLike<TEntity>;
  where(where: { id: string }): {
    update(data: TUpdateInput): PromiseLike<TEntity | null>;
    delete(): PromiseLike<TEntity | null>;
  };
}

export class PrismaCrudRepository<TEntity, TCreateInput, TUpdateInput>
  implements CrudRepository<TEntity, TCreateInput, TUpdateInput>
{
  constructor(
    protected readonly model: PrismaCrudModel<TEntity, TCreateInput, TUpdateInput>,
  ) {}

  async findAll(): Promise<TEntity[]> {
    return await this.model.all();
  }

  async findById(id: string): Promise<TEntity | null> {
    return await this.model.first({ id });
  }

  async create(data: TCreateInput): Promise<TEntity> {
    return await this.model.create(data);
  }

  async update(id: string, data: TUpdateInput): Promise<TEntity | null> {
    return await this.model.where({ id }).update(data);
  }

  async delete(id: string): Promise<boolean> {
    const deleted = await this.model.where({ id }).delete();
    return deleted !== null;
  }
}
