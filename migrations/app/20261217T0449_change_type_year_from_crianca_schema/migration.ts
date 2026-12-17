#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/ca433d41533fa0392bb7c207b3bba442b7ca9edbaffd36c8ca7f0ffc2ebaa8c9/contract';
import startContract from '../../snapshots/ca433d41533fa0392bb7c207b3bba442b7ca9edbaffd36c8ca7f0ffc2ebaa8c9/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/d4e5a84aed2791e5cc944efed697ee2874aebb1796da2073fdc1e7049bde1a33/contract';
import endContract from '../../snapshots/d4e5a84aed2791e5cc944efed697ee2874aebb1796da2073fdc1e7049bde1a33/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.alterColumnType({
        schema: 'public',
        table: 'crianca',
        column: 'ano',
        type: 'character varying(255)',
        using: sql`"ano"::character varying(255)`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
