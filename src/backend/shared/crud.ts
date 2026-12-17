import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  handleControllerError,
  InvalidBodyError,
  NotImplementedError,
  parseJsonBody,
} from './http';

export interface CrudRepository<TEntity, TCreateInput, TUpdateInput> {
  findAll(): Promise<TEntity[]>;
  findById(id: string): Promise<TEntity | null>;
  create(data: TCreateInput): Promise<TEntity>;
  update(id: string, data: TUpdateInput): Promise<TEntity | null>;
  delete(id: string): Promise<boolean>;
}

/** Placeholder repository until database persistence is implemented. */
export function createNotImplementedRepository<TEntity, TCreateInput, TUpdateInput>(
  entityName: string,
): CrudRepository<TEntity, TCreateInput, TUpdateInput> {
  const fail = (): never => {
    throw new NotImplementedError(`Repositório de ${entityName} ainda não implementado.`);
  };

  return {
    findAll: () => fail(),
    findById: () => fail(),
    create: () => fail(),
    update: () => fail(),
    delete: () => fail(),
  };
}

export interface CrudService<TEntity, TCreateInput, TUpdateInput> {
  list(): Promise<TEntity[]>;
  getById(id: string): Promise<TEntity | null>;
  create(data: TCreateInput): Promise<TEntity>;
  update(id: string, data: TUpdateInput): Promise<TEntity | null>;
  delete(id: string): Promise<boolean>;
}

export class BaseCrudService<TEntity, TCreateInput, TUpdateInput>
  implements CrudService<TEntity, TCreateInput, TUpdateInput>
{
  constructor(
    protected readonly repository: CrudRepository<TEntity, TCreateInput, TUpdateInput>,
  ) {}

  list(): Promise<TEntity[]> {
    return this.repository.findAll();
  }

  getById(id: string): Promise<TEntity | null> {
    return this.repository.findById(id);
  }

  create(data: TCreateInput): Promise<TEntity> {
    return this.repository.create(data);
  }

  update(id: string, data: TUpdateInput): Promise<TEntity | null> {
    return this.repository.update(id, data);
  }

  delete(id: string): Promise<boolean> {
    return this.repository.delete(id);
  }
}

export interface CrudController {
  list(): Promise<NextResponse>;
  getById(id: string): Promise<NextResponse>;
  create(request: Request): Promise<NextResponse>;
  update(id: string, request: Request): Promise<NextResponse>;
  remove(id: string): Promise<NextResponse>;
}

export interface CrudSchemas<TCreateInput, TUpdateInput> {
  create: z.ZodType<TCreateInput>;
  update: z.ZodType<TUpdateInput>;
}

function validateBody<T>(body: unknown, schema: z.ZodType<T> | undefined): T {
  if (!schema) return body as T;

  const result = schema.safeParse(body);
  if (!result.success) {
    throw new InvalidBodyError('Dados da requisição inválidos.', result.error.issues);
  }

  return result.data;
}

/** Builds standard REST handlers delegating to a CrudService. */
export function createCrudController<TEntity, TCreateInput, TUpdateInput>(
  service: CrudService<TEntity, TCreateInput, TUpdateInput>,
  schemas?: CrudSchemas<TCreateInput, TUpdateInput>,
): CrudController {
  return {
    async list() {
      try {
        const items = await service.list();
        return NextResponse.json(items, { status: 200 });
      } catch (error) {
        return handleControllerError(error);
      }
    },

    async getById(id: string) {
      try {
        const item = await service.getById(id);
        if (!item) {
          return NextResponse.json({ error: 'Registro não encontrado.' }, { status: 404 });
        }
        return NextResponse.json(item, { status: 200 });
      } catch (error) {
        return handleControllerError(error);
      }
    },

    async create(request: Request) {
      try {
        const body = validateBody(
          await parseJsonBody<unknown>(request),
          schemas?.create,
        );
        const created = await service.create(body);
        return NextResponse.json(created, { status: 201 });
      } catch (error) {
        return handleControllerError(error);
      }
    },

    async update(id: string, request: Request) {
      try {
        const body = validateBody(
          await parseJsonBody<unknown>(request),
          schemas?.update,
        );
        const updated = await service.update(id, body);
        if (!updated) {
          return NextResponse.json({ error: 'Registro não encontrado.' }, { status: 404 });
        }
        return NextResponse.json(updated, { status: 200 });
      } catch (error) {
        return handleControllerError(error);
      }
    },

    async remove(id: string) {
      try {
        const deleted = await service.delete(id);
        if (!deleted) {
          return NextResponse.json({ error: 'Registro não encontrado.' }, { status: 404 });
        }
        return NextResponse.json({ deleted: true }, { status: 200 });
      } catch (error) {
        return handleControllerError(error);
      }
    },
  };
}
