import { authRepository } from "../repositories/auth.repository";
import { CreateUserInput, LoginUserInput } from "../models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config";
import { AppError, UnauthorizedError, ConflictError } from "../utils/appError";

export class AuthService {
  async register(data: CreateUserInput) {
    const existingUser = await authRepository.findUserByEmail(data.email);
    if (existingUser) {
      throw new ConflictError("Usuário com este e-mail já existe.");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await authRepository.createUser({
      ...data,
      password: hashedPassword,
    });

    // Gerar token JWT
    const token = jwt.sign({ userId: user.id }, config.jwtSecret, { expiresIn: "1h" });
    return { user: { id: user.id, name: user.name, email: user.email }, token };
  }

  async login(data: LoginUserInput) {
    const user = await authRepository.findUserByEmail(data.email);
    if (!user) {
      throw new UnauthorizedError("Credenciais inválidas.");
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedError("Credenciais inválidas.");
    }

    const token = jwt.sign({ userId: user.id }, config.jwtSecret, { expiresIn: "1h" });
    return { user: { id: user.id, name: user.name, email: user.email }, token };
  }

  async verifyToken(token: string) {
    try {
      const decoded = jwt.verify(token, config.jwtSecret) as { userId: string };
      return decoded.userId;
    } catch (error) {
      throw new UnauthorizedError("Token inválido ou expirado.");
    }
  }

  async refreshToken(oldToken: string) {
    const userId = await this.verifyToken(oldToken);
    const newToken = jwt.sign({ userId }, config.jwtSecret, { expiresIn: "1h" });
    return { token: newToken };
  }
}

export const authService = new AuthService();

