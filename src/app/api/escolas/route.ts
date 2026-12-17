import { escolaController } from '@/backend/escolas';

export async function GET() {
  return escolaController.list();
}

export async function POST(request: Request) {
  return escolaController.create(request);
}
