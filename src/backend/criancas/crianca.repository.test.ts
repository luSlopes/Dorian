import { describe, expect, test } from 'bun:test';
import { PrismaCriancaRepository } from './crianca.repository';
import type { CreateCriancaInput, Crianca, UpdateCriancaInput } from './crianca.types';

function createMockCriancaModel() {
  const store = new Map<string, Crianca>();

  return {
    async all() {
      return Array.from(store.values());
    },
    async first({ id }: { id: string }) {
      return store.get(id) ?? null;
    },
    async create(data: CreateCriancaInput) {
      const created: Crianca = { id: `uuid-${store.size + 1}`, ...data };
      store.set(created.id, created);
      return created;
    },
    where(filter: { id?: string; nome?: string; idResponsavel?: string; escola?: string }) {
      const existing = filter.id
        ? store.get(filter.id) ?? null
        : Array.from(store.values()).find(
            (item) => item.nome === filter.nome && item.idResponsavel === filter.idResponsavel && item.escola === filter.escola,
          ) ?? null;
      return {
        async first() {
          return existing;
        },
        async update(data: UpdateCriancaInput) {
          if (!filter.id || !existing) return null;
          const updated: Crianca = { ...existing, ...data };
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

describe('PrismaCriancaRepository', () => {
  test('performs full CRUD lifecycle (create, findAll, findById, update, delete)', async () => {
    const repo = new PrismaCriancaRepository(createMockCriancaModel() as never);

    const created = await repo.create({
      nome: 'João Silva',
      idResponsavel: 'resp-1',
      escola: 'Escola Central',
      turma: '3A',
      ano: '2026',
    });
    expect(created).toEqual({
      id: 'uuid-1',
      nome: 'João Silva',
      idResponsavel: 'resp-1',
      escola: 'Escola Central',
      turma: '3A',
      ano: '2026',
    });
    expect(await repo.create({
      nome: 'João Silva',
      idResponsavel: 'resp-1',
      escola: 'Escola Central',
      turma: '4A',
      ano: '2027',
    })).toEqual(created);

    expect(await repo.findAll()).toEqual([created]);
    expect(await repo.findById('uuid-1')).toEqual(created);

    const updated = await repo.update('uuid-1', { turma: '3B' });
    expect(updated?.turma).toBe('3B');

    expect(await repo.delete('uuid-1')).toBe(true);
    expect(await repo.findById('uuid-1')).toBeNull();
    expect(await repo.delete('uuid-1')).toBe(false);
  });
});
