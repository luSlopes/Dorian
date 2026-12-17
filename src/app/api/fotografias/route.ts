import { fotografiaController } from "@/backend/fotografias";

export async function GET() {
  return fotografiaController.list();
}

export async function POST(request: Request) {
  return fotografiaController.create(request);
}
