import { NextResponse } from 'next/server';
import { fotografiaService } from '@/backend/fotografias';
import { escolaService } from '@/backend/escolas';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const escola = await escolaService.getById(id);

  if (!escola) {
    return NextResponse.json({ error: 'Registro não encontrado.' }, { status: 404 });
  }

  const fotografias = await fotografiaService.listByEscolaId(id);
  return NextResponse.json(fotografias, { status: 200 });
}
