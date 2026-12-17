import { NextResponse } from 'next/server';

export class NotImplementedError extends Error {
  readonly statusCode = 501;

  constructor(message = 'Repositório ainda não implementado.') {
    super(message);
    this.name = 'NotImplementedError';
  }
}

export class ConflictError extends Error {
  readonly statusCode = 409;

  constructor(message: string) {
    super(message);
    this.name = 'ConflictError';
  }
}

export class InvalidJsonBodyError extends Error {
  readonly statusCode = 400;

  constructor(message = 'Corpo da requisição JSON inválido.') {
    super(message);
    this.name = 'InvalidJsonBodyError';
  }
}

export class InvalidBodyError extends Error {
  readonly statusCode = 400;
  readonly details: unknown;

  constructor(message: string, details: unknown) {
    super(message);
    this.name = 'InvalidBodyError';
    this.details = details;
  }
}

export async function parseJsonBody<T>(request: Request): Promise<T> {
  try {
    return (await request.json()) as T;
  } catch {
    throw new InvalidJsonBodyError();
  }
}

export function handleControllerError(error: unknown): NextResponse {
  if (
    error instanceof NotImplementedError ||
    error instanceof InvalidJsonBodyError ||
    error instanceof ConflictError
  ) {
    return NextResponse.json({ error: error.message }, { status: error.statusCode });
  }

  if (error instanceof InvalidBodyError) {
    return NextResponse.json(
      { error: error.message, details: error.details },
      { status: error.statusCode },
    );
  }

  return NextResponse.json({ error: 'Erro interno do servidor.' }, { status: 500 });
}
