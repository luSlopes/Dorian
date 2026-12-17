import { authController } from "@/backend/auth/auth.controller";

export async function POST(request: Request) {
  return authController.register(request);
}
