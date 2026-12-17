import { fotografiaController } from "@/backend/fotografias";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  return fotografiaController.getById(id);
}

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  return fotografiaController.update(id, request);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  return fotografiaController.remove(id);
}
