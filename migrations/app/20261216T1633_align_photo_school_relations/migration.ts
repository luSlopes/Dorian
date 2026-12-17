#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/5464ec8c030c5fbc6753c7e27188cd0cd99b09702473b3f84475628737154573/contract';
import startContract from '../../snapshots/5464ec8c030c5fbc6753c7e27188cd0cd99b09702473b3f84475628737154573/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/786c0cd19761cdda43b5e359aaa663cc0b5d5cbb5585d8ec9834d67461d5ddb0/contract';
import endContract from '../../snapshots/786c0cd19761cdda43b5e359aaa663cc0b5d5cbb5585d8ec9834d67461d5ddb0/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropIndex({
        schema: 'public',
        table: 'fotografia',
        index: 'fotografia_id_crianca_idx_d4fe57d4',
      }),
      this.createTable({
        schema: 'public',
        table: 'escola',
        columns: [
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('nome', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'fotografia',
        column: 'id_escola',
        type: 'uuid',
      }),
      this.addUnique({
        schema: 'public',
        table: 'fotografia',
        constraint: 'fotografia_id_crianca_key',
        columns: ['id_crianca'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'fotografia',
        index: 'fotografia_id_escola_idx_5337f316',
        columns: ['id_escola'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'fotografia',
        foreignKey: {
          name: 'fotografia_id_escola_fkey',
          columns: ['id_escola'],
          references: { schema: 'public', table: 'escola', columns: ['id'] },
          onDelete: 'restrict',
          onUpdate: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
