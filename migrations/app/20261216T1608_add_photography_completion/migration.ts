#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/5464ec8c030c5fbc6753c7e27188cd0cd99b09702473b3f84475628737154573/contract';
import endContract from '../../snapshots/5464ec8c030c5fbc6753c7e27188cd0cd99b09702473b3f84475628737154573/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/b3c9cfd2d7c7e26c2800e0613f4ec1d2b5f02650ba275bd0a382a72e13c6711d/contract';
import startContract from '../../snapshots/b3c9cfd2d7c7e26c2800e0613f4ec1d2b5f02650ba275bd0a382a72e13c6711d/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'fotografia',
        column: col('concluido', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
