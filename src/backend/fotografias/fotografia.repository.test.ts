import { describe, expect, test } from 'bun:test';
import { PrismaFotografiaRepository } from './fotografia.repository';
import type {
  CreateFotografiaInput,
  Fotografia,
  UpdateFotografiaInput,
} from './fotografia.types';

function createMockFotografiaModel() {
  const store = new Map<string, Fotografia>();

  return {
    async all() {
      return Array.from(store.values());
    },
    async first({ id }: { id: string }) {
      return store.get(id) ?? null;
    },
    async create(data: CreateFotografiaInput) {
      const created: Fotografia = {
        id: `uuid-${store.size + 1}`,
        idCrianca: data.idCrianca,
        idResponsavel: data.idResponsavel,
        idEscola: data.idEscola,
        kit: data.kit,
        pago: data.pago ?? false,
        concluido: data.concluido ?? false,
      };
      store.set(created.id, created);
      return created;
    },
    where({ id }: { id: string }) {
      return {
        async update(data: UpdateFotografiaInput) {
          const existing = store.get(id);
          if (!existing) return null;
          const updated: Fotografia = { ...existing, ...data };
          store.set(id, updated);
          return updated;
        },
        async delete() {
          const existing = store.get(id);
          if (!existing) return null;
          store.delete(id);
          return existing;
        },
      };
    },
  };
}

describe('PrismaFotografiaRepository', () => {
  test('performs full CRUD lifecycle (create, findAll, findById, update, delete)', async () => {
    const repo = new PrismaFotografiaRepository(createMockFotografiaModel() as never);

    const created = await repo.create({
      idCrianca: 'crianca-1',
      idResponsavel: 'resp-1',
      idEscola: 'escola-1',
      kit: '2',
    });
    expect(created).toEqual({
      id: 'uuid-1',
      idCrianca: 'crianca-1',
      idResponsavel: 'resp-1',
      idEscola: 'escola-1',
      kit: '2',
      pago: false,
      concluido: false,
    });

    expect(await repo.findAll()).toEqual([created]);
    expect(await repo.findById('uuid-1')).toEqual(created);

    const updated = await repo.update('uuid-1', { pago: true });
    expect(updated?.pago).toBe(true);

    expect(await repo.delete('uuid-1')).toBe(true);
    expect(await repo.findById('uuid-1')).toBeNull();
    expect(await repo.delete('uuid-1')).toBe(false);
  });
});
