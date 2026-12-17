import { jwtVerify, SignJWT } from 'jose';
import { userService } from '../users';
import type { LoginUserInput, PublicUser } from '../users/user.types';

const TOKEN_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export interface AuthenticatedUser {
  id: string;
  name: string;
}

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('A variável JWT_SECRET não foi configurada.');
  }

  return new TextEncoder().encode(secret);
}

function toPublicUser(user: { id: string; nome: string }): PublicUser {
  return { id: user.id, nome: user.nome };
}

export async function authenticateUser(data: LoginUserInput) {
  const user = await userService.authenticate(data);
  if (!user) return null;

  const token = await new SignJWT({ id: user.id, name: user.nome })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setIssuedAt()
    .setExpirationTime(`${TOKEN_MAX_AGE_SECONDS}s`)
    .sign(getJwtSecret());

  return { token, user: toPublicUser(user) };
}

export async function verifyAuthToken(token: string): Promise<AuthenticatedUser | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret(), {
      algorithms: ['HS256'],
    });

    if (typeof payload.id !== 'string') return null;

    const name =
      typeof payload.name === 'string'
        ? payload.name
        : typeof payload.nome === 'string'
          ? payload.nome
          : null;

    if (!name) return null;
    return { id: payload.id, name };
  } catch {
    return null;
  }
}

export { TOKEN_MAX_AGE_SECONDS };
