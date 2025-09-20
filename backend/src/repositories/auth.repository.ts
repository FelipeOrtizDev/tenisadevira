import { prisma } from "../database";
import { CreateUserInput } from "../models/User";

export class AuthRepository {
  async findUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async createUser(data: CreateUserInput) {
    return prisma.user.create({
      data,
    });
  }
}

export const authRepository = new AuthRepository();

