import { FastifyInstance } from 'fastify';
import { authController } from '../controllers/auth.controller';

export async function authRoutes(fastify: FastifyInstance) {
  // Registro de usuário
  fastify.post('/register', authController.register);

  // Login de usuário
  fastify.post('/login', authController.login);

  // Verificar token
  fastify.get('/verify', {
    preHandler: [fastify.authenticate],
  }, authController.verify);

  // Refresh token
  fastify.post('/refresh', authController.refresh);
}

