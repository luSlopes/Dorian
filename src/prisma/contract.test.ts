import { describe, expect, test } from 'bun:test';
import contractJson from './contract.json' with { type: 'json' };

describe('Prisma data contract', () => {
  const models = contractJson.domain.namespaces.public.models;
  const enums = contractJson.domain.namespaces.public.enum;
  const tables = contractJson.storage.namespaces.public.entries.table;

  test('declares Responsavel model and table', () => {
    expect(models.Responsavel.storage.table).toBe('responsavel');
    expect(models.Responsavel.fields.id.type.codecId).toBe('pg/uuid@1');
    expect(models.Responsavel.fields.nomeCompleto.type).toEqual({
      codecId: 'sql/varchar@1',
      kind: 'scalar',
      typeParams: { length: 255 },
    });
    expect(models.Responsavel.fields.telefone.type).toEqual({
      codecId: 'sql/varchar@1',
      kind: 'scalar',
      typeParams: { length: 255 },
    });
    expect(tables.responsavel.primaryKey.columns).toEqual(['id']);
  });

  test('declares User email as the unique login field', () => {
    expect(models.User.storage.table).toBe('user');
    expect(models.User.fields.email.type).toEqual({
      codecId: 'sql/varchar@1',
      kind: 'scalar',
      typeParams: { length: 255 },
    });
    expect(tables.user.uniques).toEqual([{ columns: ['email'] }]);
  });

  test('declares Crianca model, table, and Responsavel relation', () => {
    expect(models.Crianca.storage.table).toBe('crianca');
    expect(models.Crianca.fields.id.type.codecId).toBe('pg/uuid@1');
    expect(models.Crianca.fields.nome.type).toEqual({
      codecId: 'sql/varchar@1',
      kind: 'scalar',
      typeParams: { length: 255 },
    });
    expect(models.Crianca.fields.idResponsavel.type.codecId).toBe('pg/uuid@1');
    expect(models.Crianca.fields.escola.type).toEqual({
      codecId: 'sql/varchar@1',
      kind: 'scalar',
      typeParams: { length: 255 },
    });
    expect(models.Crianca.fields.turma.type).toEqual({
      codecId: 'sql/varchar@1',
      kind: 'scalar',
      typeParams: { length: 255 },
    });
    expect(models.Crianca.fields.ano.type).toEqual({
      codecId: 'sql/varchar@1',
      kind: 'scalar',
      typeParams: { length: 255 },
    });
    expect(models.Crianca.relations.responsavel.to.model).toBe('Responsavel');
    expect(tables.crianca.primaryKey.columns).toEqual(['id']);
  });

  test('declares Fotografia model, Kit enum (1,2,3), and relations', () => {
    expect(enums.Kit.codecId).toBe('pg/text@1');
    expect(enums.Kit.members).toEqual([
      { name: 'KIT_1', value: '1' },
      { name: 'KIT_2', value: '2' },
      { name: 'KIT_3', value: '3' },
    ]);

    expect(models.Fotografia.storage.table).toBe('fotografia');
    expect(models.Fotografia.fields.id.type.codecId).toBe('pg/uuid@1');
    expect(models.Fotografia.fields.idCrianca.type.codecId).toBe('pg/uuid@1');
    expect(models.Fotografia.fields.idResponsavel.type.codecId).toBe('pg/uuid@1');
    expect(models.Fotografia.fields.idEscola.type.codecId).toBe('pg/uuid@1');
    expect(models.Fotografia.fields.kit.valueSet.entityName).toBe('Kit');
    expect(models.Fotografia.fields.pago.type.codecId).toBe('pg/bool@1');
    expect(models.Crianca.relations.fotografia.cardinality).toBe('1:1');
    expect(models.Fotografia.relations.crianca.to.model).toBe('Crianca');
    expect(models.Escola.relations.fotografias.cardinality).toBe('1:N');
    expect(models.Fotografia.relations.escola.to.model).toBe('Escola');
    expect(models.Fotografia.relations.responsavel.to.model).toBe('Responsavel');
    expect(tables.fotografia.primaryKey.columns).toEqual(['id']);
  });
});
