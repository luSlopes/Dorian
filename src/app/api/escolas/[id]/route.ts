import { escolaController } from '@/backend/escolas';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  return escolaController.getById(id);
}

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  return escolaController.update(id, request);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  return escolaController.remove(id);
}
