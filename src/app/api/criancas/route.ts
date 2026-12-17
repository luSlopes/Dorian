import { criancaController } from "@/backend/criancas";

export async function GET() {
  return criancaController.list();
}

export async function POST(request: Request) {
  return criancaController.create(request);
}
