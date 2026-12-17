import { describe, expect, test } from 'bun:test';
import * as criancasIdRoute from '@/app/api/criancas/[id]/route';
import * as criancasRoute from '@/app/api/criancas/route';
import * as escolasIdRoute from '@/app/api/escolas/[id]/route';
import * as escolasRoute from '@/app/api/escolas/route';
import * as escolasFotografiasRoute from '@/app/api/escolas/[id]/fotografias/route';
import * as fotografiasIdRoute from '@/app/api/fotografias/[id]/route';
import * as fotografiasRoute from '@/app/api/fotografias/route';
import * as responsaveisIdRoute from '@/app/api/responsaveis/[id]/route';
import * as responsaveisRoute from '@/app/api/responsaveis/route';
import { BaseCrudService, createCrudController, type CrudRepository } from './shared/crud';

describe('API route definitions', () => {
  const entities = [
    { name: 'responsaveis', collection: responsaveisRoute, item: responsaveisIdRoute },
    { name: 'criancas', collection: criancasRoute, item: criancasIdRoute },
    { name: 'escolas', collection: escolasRoute, item: escolasIdRoute },
    { name: 'fotografias', collection: fotografiasRoute, item: fotografiasIdRoute },
  ];

  for (const entity of entities) {
    test(`${entity.name} exports GET, POST, PATCH, and DELETE handlers`, () => {
      expect(typeof entity.collection.GET).toBe('function');
      expect(typeof entity.collection.POST).toBe('function');
      expect(typeof entity.item.GET).toBe('function');
      expect(typeof entity.item.PATCH).toBe('function');
      expect(typeof entity.item.DELETE).toBe('function');
    });
  }

  test('escolas fotografias exports GET handler', () => {
    expect(typeof escolasFotografiasRoute.GET).toBe('function');
  });

  test('POST returns 400 on invalid JSON body', async () => {
    const res = await responsaveisRoute.POST(
      new Request('http://localhost/api/responsaveis', {
        method: 'POST',
        body: 'not-json',
      }),
    );
    expect(res.status).toBe(400);
  });

  test('POST returns 400 when the body violates the entity schema', async () => {
    const res = await responsaveisRoute.POST(
      new Request('http://localhost/api/responsaveis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nomeCompleto: '', telefone: '' }),
      }),
    );

    expect(res.status).toBe(400);
    expect((await res.json()).details).toBeArray();
  });
});

describe('createCrudController with BaseCrudService', () => {
  interface Item {
    id: string;
    name: string;
  }

  function makeController() {
    const store = new Map<string, Item>();
    const repo: CrudRepository<Item, { name: string }, { name?: string }> = {
      async findAll() {
        return Array.from(store.values());
      },
      async findById(id) {
        return store.get(id) ?? null;
      },
      async create(data) {
        const item = { id: 'uuid-1', name: data.name };
        store.set(item.id, item);
        return item;
      },
      async update(id, data) {
        const current = store.get(id);
        if (!current) return null;
        const updated = { ...current, ...data };
        store.set(id, updated);
        return updated;
      },
      async delete(id) {
        return store.delete(id);
      },
    };

    return createCrudController(new BaseCrudService(repo));
  }

  test('supports full CRUD lifecycle and 404 handling', async () => {
    const controller = makeController();

    const created = await controller.create(
      new Request('http://localhost/api/items', {
        method: 'POST',
        body: JSON.stringify({ name: 'Teste' }),
      }),
    );
    expect(created.status).toBe(201);
    expect(await created.json()).toEqual({ id: 'uuid-1', name: 'Teste' });

    const list = await controller.list();
    expect(list.status).toBe(200);
    expect(await list.json()).toEqual([{ id: 'uuid-1', name: 'Teste' }]);

    const updated = await controller.update(
      'uuid-1',
      new Request('http://localhost/api/items/uuid-1', {
        method: 'PATCH',
        body: JSON.stringify({ name: 'Atualizado' }),
      }),
    );
    expect(updated.status).toBe(200);
    expect(await updated.json()).toEqual({ id: 'uuid-1', name: 'Atualizado' });

    const removed = await controller.remove('uuid-1');
    expect(removed.status).toBe(200);
    expect(await removed.json()).toEqual({ deleted: true });

    const missing = await controller.getById('uuid-1');
    expect(missing.status).toBe(404);
  });
});
