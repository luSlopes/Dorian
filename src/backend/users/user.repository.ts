import { db } from '@/prisma/db';
import type { CreateUserInput, User } from './user.types';

export interface UserRepository {
  findByNome(nome: string): Promise<User | null>;
  create(data: CreateUserInput): Promise<User>;
}

export class PrismaUserRepository implements UserRepository {
  constructor(private readonly model = db.orm.public.User) {}

  async findByNome(nome: string): Promise<User | null> {
    return await this.model.where({ nome }).first();
  }

  async create(data: CreateUserInput): Promise<User> {
    return await this.model.create(data);
  }
}

export const userRepository: UserRepository = new PrismaUserRepository();
