import { describe, expect, test } from 'bun:test';
import { PrismaResponsavelRepository } from './responsavel.repository';
import type { Responsavel } from './responsavel.types';

function createMockResponsavelModel(initial: Responsavel[] = []) {
  const store = new Map<string, Responsavel>(initial.map((item) => [item.id, item]));

  return {
    async all() {
      return Array.from(store.values());
    },
    async first({ id }: { id: string }) {
      return store.get(id) ?? null;
    },
    async create(data: { nomeCompleto: string; telefone: string }) {
      const created: Responsavel = {
        id: `uuid-${store.size + 1}`,
        nomeCompleto: data.nomeCompleto,
        telefone: data.telefone,
      };
      store.set(created.id, created);
      return created;
    },
    where(filter: { id?: string; nomeCompleto?: string; telefone?: string }) {
      const existing = filter.id
        ? store.get(filter.id) ?? null
        : Array.from(store.values()).find(
            (item) => item.nomeCompleto === filter.nomeCompleto && item.telefone === filter.telefone,
          ) ?? null;
      return {
        async first() {
          return existing;
        },
        async update(data: { nomeCompleto?: string; telefone?: string }) {
          if (!filter.id || !existing) return null;
          const updated: Responsavel = { ...existing, ...data };
          store.set(filter.id, updated);
          return updated;
        },
        async delete() {
          if (!filter.id || !existing) return null;
          store.delete(filter.id);
          return existing;
        },
      };
    },
  };
}

describe('PrismaResponsavelRepository', () => {
  test('performs full CRUD lifecycle (create, findAll, findById, update, delete)', async () => {
    const model = createMockResponsavelModel();
    const repo = new PrismaResponsavelRepository(model as never);

    const created = await repo.create({
      nomeCompleto: 'Maria Silva',
      telefone: '11999999999',
    });
    expect(created).toEqual({
      id: 'uuid-1',
      nomeCompleto: 'Maria Silva',
      telefone: '11999999999',
    });
    expect(await repo.create({
      nomeCompleto: 'Maria Silva',
      telefone: '11999999999',
    })).toEqual(created);

    const all = await repo.findAll();
    expect(all).toHaveLength(1);
    expect(all[0]).toEqual(created);

    const found = await repo.findById('uuid-1');
    expect(found).toEqual(created);

    const updated = await repo.update('uuid-1', { telefone: '11988888888' });
    expect(updated).toEqual({
      id: 'uuid-1',
      nomeCompleto: 'Maria Silva',
      telefone: '11988888888',
    });

    const deleted = await repo.delete('uuid-1');
    expect(deleted).toBe(true);

    expect(await repo.findById('uuid-1')).toBeNull();
    expect(await repo.update('uuid-1', { telefone: '000' })).toBeNull();
    expect(await repo.delete('uuid-1')).toBe(false);
  });
});
