#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/b3c9cfd2d7c7e26c2800e0613f4ec1d2b5f02650ba275bd0a382a72e13c6711d/contract';
import endContract from '../../snapshots/b3c9cfd2d7c7e26c2800e0613f4ec1d2b5f02650ba275bd0a382a72e13c6711d/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'crianca',
        columns: [
          col('ano', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('escola', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id_responsavel', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('nome', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
          col('turma', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'fotografia',
        columns: [
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id_crianca', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id_responsavel', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('kit', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('pago', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('fotografia_kit_check_b4ca0b7f', sql`"kit" IN ('1', '2', '3')`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'responsavel',
        columns: [
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('nome_completo', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
          col('telefone', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'user',
        columns: [
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('nome', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
          col('senha', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'user',
        constraint: 'user_nome_key',
        columns: ['nome'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'crianca',
        index: 'crianca_id_responsavel_idx_58fa9b2e',
        columns: ['id_responsavel'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'fotografia',
        index: 'fotografia_id_crianca_idx_d4fe57d4',
        columns: ['id_crianca'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'fotografia',
        index: 'fotografia_id_responsavel_idx_58fa9b2e',
        columns: ['id_responsavel'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'crianca',
        foreignKey: {
          name: 'crianca_id_responsavel_fkey',
          columns: ['id_responsavel'],
          references: { schema: 'public', table: 'responsavel', columns: ['id'] },
          onDelete: 'restrict',
          onUpdate: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'fotografia',
        foreignKey: {
          name: 'fotografia_id_crianca_fkey',
          columns: ['id_crianca'],
          references: { schema: 'public', table: 'crianca', columns: ['id'] },
          onDelete: 'restrict',
          onUpdate: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'fotografia',
        foreignKey: {
          name: 'fotografia_id_responsavel_fkey',
          columns: ['id_responsavel'],
          references: { schema: 'public', table: 'responsavel', columns: ['id'] },
          onDelete: 'restrict',
          onUpdate: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
