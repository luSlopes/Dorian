import { ConflictError } from '../shared/http';
import { userRepository, type UserRepository } from './user.repository';
import type { CreateUserInput, LoginUserInput, User } from './user.types';

export async function hashPassword(password: string): Promise<string> {
  return await Bun.password.hash(password, { algorithm: 'argon2i' });
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await Bun.password.verify(password, hash);
}

export class UserService {
  constructor(private readonly repository: UserRepository = userRepository) {}

  async register(data: CreateUserInput): Promise<User> {
    const existingUser = await this.repository.findByNome(data.nome);
    if (existingUser) {
      throw new ConflictError('Já existe um usuário com esse nome.');
    }

    return await this.repository.create({
      ...data,
      senha: await hashPassword(data.senha),
    });
  }

  async authenticate(data: LoginUserInput): Promise<User | null> {
    const user = await this.repository.findByNome(data.nome);
    if (!user || !(await verifyPassword(data.senha, user.senha))) {
      return null;
    }

    return user;
  }
}

export const userService = new UserService();
