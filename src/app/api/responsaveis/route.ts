import { responsavelController } from "@/backend/responsaveis";

export async function GET() {
  return responsavelController.list();
}

export async function POST(request: Request) {
  return responsavelController.create(request);
}
