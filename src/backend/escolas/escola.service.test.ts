import { describe, expect, test } from 'bun:test';
import { EscolaService } from './escola.service';
import type { Escola } from './escola.types';

function createRepository() {
  const school: Escola = { id: 'school-1', nome: 'Escola Central' };
  const deletedPhotographs: string[] = [];
  const deletedChildren: string[] = [];
  let schoolDeleted = false;

  const schoolRepository = {
    async findAll() {
      return [school];
    },
    async findById(id: string) {
      return id === school.id && !schoolDeleted ? school : null;
    },
    async create() {
      return school;
    },
    async update() {
      return school;
    },
    async delete(id: string) {
      if (id !== school.id || schoolDeleted) return false;
      schoolDeleted = true;
      return true;
    },
  };

  const fotografiaRepository = {
    async findAll() {
      return [];
    },
    async findById() {
      return null;
    },
    async create() {
      return {} as never;
    },
    async update() {
      return null;
    },
    async delete(id: string) {
      deletedPhotographs.push(id);
      return true;
    },
    async findByEscolaId() {
      return [
        { id: 'photo-1', idCrianca: 'child-1', idResponsavel: 'resp-1', idEscola: school.id, kit: '1', pago: false, concluido: false },
      ] as never;
    },
  };

  const criancaRepository = {
    async findAll() {
      return [];
    },
    async findById() {
      return null;
    },
    async create() {
      return {} as never;
    },
    async update() {
      return null;
    },
    async delete(id: string) {
      deletedChildren.push(id);
      return true;
    },
    async findByEscola() {
      return [{ id: 'child-1' }, { id: 'child-2' }] as never;
    },
  };

  return {
    schoolRepository,
    fotografiaRepository,
    criancaRepository,
    deletedPhotographs,
    deletedChildren,
    get schoolDeleted() {
      return schoolDeleted;
    },
  };
}

describe('EscolaService', () => {
  test('deletes the school records before deleting the school', async () => {
    const mocks = createRepository();
    const service = new EscolaService(
      mocks.schoolRepository as never,
      mocks.fotografiaRepository as never,
      mocks.criancaRepository as never,
    );

    expect(await service.delete('school-1')).toBe(true);
    expect(mocks.deletedPhotographs).toEqual(['photo-1']);
    expect(mocks.deletedChildren).toEqual(['child-1', 'child-2']);
    expect(mocks.schoolDeleted).toBe(true);
  });

  test('does not delete records when the school does not exist', async () => {
    const mocks = createRepository();
    const service = new EscolaService(
      mocks.schoolRepository as never,
      mocks.fotografiaRepository as never,
      mocks.criancaRepository as never,
    );

    expect(await service.delete('missing-school')).toBe(false);
    expect(mocks.deletedPhotographs).toEqual([]);
    expect(mocks.deletedChildren).toEqual([]);
    expect(mocks.schoolDeleted).toBe(false);
  });
});
