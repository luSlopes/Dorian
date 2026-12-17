import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./contract.d.js";
import contractJson from "./contract.json" with { type: "json" };

export const contract = contractFromJson<Contract>(contractJson);

const dbUrl =
  process.env.NODE_ENV === "production"
    ? process.env["DB_URL"]
    : process.env["DB_URL_DEV"];

if (!dbUrl) {
  const variableName =
    process.env.NODE_ENV === "production" ? "DB_URL" : "DB_URL_DEV";
  throw new Error(`A variável ${variableName} não foi configurada.`);
}

export const db = postgres({
  contract,
  url: dbUrl,
});
