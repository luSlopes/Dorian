import 'dotenv/config';
import { defineConfig as ormConfig, postgres18, postgresDriver } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

const dbUrl =
  process.env.NODE_ENV === 'production'
    ? process.env['DB_URL']
    : process.env['DB_URL_DEV'];

if (!dbUrl) {
  const variableName =
    process.env.NODE_ENV === 'production' ? 'DB_URL' : 'DB_URL_DEV';
  throw new Error(`A variável ${variableName} não foi configurada.`);
}

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./src/prisma/contract.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    db: {
      connection: dbUrl,
    },
  }),
});
