#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/786c0cd19761cdda43b5e359aaa663cc0b5d5cbb5585d8ec9834d67461d5ddb0/contract';
import startContract from '../../snapshots/786c0cd19761cdda43b5e359aaa663cc0b5d5cbb5585d8ec9834d67461d5ddb0/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/ca433d41533fa0392bb7c207b3bba442b7ca9edbaffd36c8ca7f0ffc2ebaa8c9/contract';
import endContract from '../../snapshots/ca433d41533fa0392bb7c207b3bba442b7ca9edbaffd36c8ca7f0ffc2ebaa8c9/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({ schema: 'public', table: 'user', constraint: 'user_nome_key' }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'user',
        column: 'email',
        type: 'character varying(255)',
      }),
      this.addUnique({
        schema: 'public',
        table: 'user',
        constraint: 'user_email_key',
        columns: ['email'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
