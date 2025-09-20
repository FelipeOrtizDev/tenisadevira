import { FastifyRequest, FastifyReply } from 'fastify';
import { authService } from '../services/auth.service';
import { CreateUserSchema, LoginUserSchema } from '../models/User';

declare module 'fastify' {
  interface FastifyRequest {
    jwtVerify: () => Promise<void>;
    user?: { userId: string };
  }
  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
  }
}

export const authController = {
  async register(request: FastifyRequest, reply: FastifyReply) {
    const userData = CreateUserSchema.parse(request.body);
    const result = await authService.register(userData);
    reply.status(201).send(result);
  },

  async login(request: FastifyRequest, reply: FastifyReply) {
    const loginData = LoginUserSchema.parse(request.body);
    const result = await authService.login(loginData);
    reply.status(200).send(result);
  },

  async verify(request: FastifyRequest, reply: FastifyReply) {
    // Se chegou aqui, o token foi verificado pelo preHandler
    reply.status(200).send({ message: 'Token válido', userId: request.user?.userId });
  },

  async refresh(request: FastifyRequest, reply: FastifyReply) {
    const { token } = request.body as { token: string };
    const result = await authService.refreshToken(token);
    reply.status(200).send(result);
  },
};

