import { describe, expect, test } from 'bun:test';
import { PrismaEscolaRepository } from './escola.repository';
import type { CreateEscolaInput, Escola, UpdateEscolaInput } from './escola.types';

function createMockEscolaModel() {
  const store = new Map<string, Escola>();

  return {
    async all() {
      return Array.from(store.values());
    },
    async first({ id }: { id: string }) {
      return store.get(id) ?? null;
    },
    async create(data: CreateEscolaInput) {
      const created: Escola = { id: `uuid-${store.size + 1}`, ...data };
      store.set(created.id, created);
      return created;
    },
    where({ id }: { id: string }) {
      return {
        async update(data: UpdateEscolaInput) {
          const existing = store.get(id);
          if (!existing) return null;
          const updated: Escola = { ...existing, ...data };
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

describe('PrismaEscolaRepository', () => {
  test('performs full CRUD lifecycle', async () => {
    const repo = new PrismaEscolaRepository(createMockEscolaModel() as never);

    const created = await repo.create({ nome: 'Escola Central' });
    expect(created).toEqual({ id: 'uuid-1', nome: 'Escola Central' });
    expect(await repo.findAll()).toEqual([created]);
    expect(await repo.findById('uuid-1')).toEqual(created);

    const updated = await repo.update('uuid-1', { nome: 'Nova Escola Central' });
    expect(updated?.nome).toBe('Nova Escola Central');

    expect(await repo.delete('uuid-1')).toBe(true);
    expect(await repo.findById('uuid-1')).toBeNull();
  });
});
