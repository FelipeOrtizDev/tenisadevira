import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';

export async function errorHandler(
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply
) {
  // Log do erro
  request.log.error(error);

  // Erro de validação do Zod
  if (error instanceof ZodError) {
    return reply.status(400).send({
      error: 'Validation Error',
      message: 'Dados inválidos fornecidos',
      details: error.issues,
    });
  }

  // Erro de JWT
  if (error.code === 'FST_JWT_NO_AUTHORIZATION_IN_HEADER') {
    return reply.status(401).send({
      error: 'Unauthorized',
      message: 'Token de acesso necessário',
    });
  }

  if (error.code === 'FST_JWT_AUTHORIZATION_TOKEN_INVALID') {
    return reply.status(401).send({
      error: 'Unauthorized',
      message: 'Token de acesso inválido',
    });
  }

  // Erro genérico do servidor
  const statusCode = error.statusCode || 500;
  const message = statusCode === 500 ? 'Erro interno do servidor' : error.message;

  return reply.status(statusCode).send({
    error: 'Server Error',
    message,
  });
}

