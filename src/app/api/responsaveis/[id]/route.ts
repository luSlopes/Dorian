import { responsavelController } from "@/backend/responsaveis";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  return responsavelController.getById(id);
}

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  return responsavelController.update(id, request);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  return responsavelController.remove(id);
}
