import { NextResponse } from 'next/server';
import {
  InvalidBodyError,
  InvalidJsonBodyError,
  handleControllerError,
  parseJsonBody,
} from '../shared/http';
import { userService } from '../users';
import { createUserSchema, loginUserSchema } from '../users/user.types';
import { authenticateUser, TOKEN_MAX_AGE_SECONDS, verifyAuthToken } from './auth.service';

function parseBody<T>(body: unknown, schema: { safeParse(value: unknown): { success: true; data: T } | { success: false; error: { issues: unknown } } }): T {
  const result = schema.safeParse(body);
  if (!result.success) {
    throw new InvalidBodyError('Dados da requisição inválidos.', result.error.issues);
  }

  return result.data;
}

function isSecureRequest(request: Request): boolean {
  const forwardedProtocol = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
  return forwardedProtocol === 'https' || new URL(request.url).protocol === 'https:';
}

export const authController = {
  async register(request: Request) {
    try {
      const body = parseBody(await parseJsonBody<unknown>(request), createUserSchema);
      const user = await userService.register(body);
      return NextResponse.json({ id: user.id, nome: user.nome, email: user.email }, { status: 201 });
    } catch (error) {
      return handleControllerError(error);
    }
  },

  async login(request: Request) {
    try {
      const body = parseBody(await parseJsonBody<unknown>(request), loginUserSchema);
      const authenticated = await authenticateUser(body);
      if (!authenticated) {
        return NextResponse.json({ error: 'Credenciais inválidas.' }, { status: 401 });
      }

      const response = NextResponse.json({ user: authenticated.user }, { status: 200 });
      response.cookies.set({
        name: 'auth_token',
        value: authenticated.token,
        httpOnly: true,
        secure: isSecureRequest(request),
        sameSite: 'lax',
        path: '/',
        maxAge: TOKEN_MAX_AGE_SECONDS,
      });
      return response;
    } catch (error) {
      if (error instanceof InvalidBodyError || error instanceof InvalidJsonBodyError) {
        return NextResponse.json({ error: 'Credenciais inválidas.' }, { status: 401 });
      }

      return handleControllerError(error);
    }
  },

  async me(token?: string) {
    if (!token) {
      return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });
    }

    const user = await verifyAuthToken(token);
    if (!user) {
      return NextResponse.json({ error: 'Sessão inválida ou expirada.' }, { status: 401 });
    }

    return NextResponse.json({ user }, { status: 200 });
  },

  async logout(request: Request) {
    const response = NextResponse.json({ loggedOut: true }, { status: 200 });
    response.cookies.set({
      name: 'auth_token',
      value: '',
      httpOnly: true,
      secure: isSecureRequest(request),
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });
    return response;
  },
};
