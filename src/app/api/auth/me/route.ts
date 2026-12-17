import { cookies } from 'next/headers';
import { authController } from '@/backend/auth/auth.controller';

export async function GET() {
  const cookieStore = await cookies();
  return authController.me(cookieStore.get('auth_token')?.value);
}
