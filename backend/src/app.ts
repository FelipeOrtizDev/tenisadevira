import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import multipart from '@fastify/multipart';
import staticFiles from '@fastify/static';
import path from 'path';
import config from './config';
import { errorHandler } from './middlewares/error.middleware';
import { authRoutes } from './routes/auth.routes';
import { sneakersRoutes } from './routes/sneakers.routes';
import { storesRoutes } from './routes/stores.routes';

export async function buildApp(): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: config.nodeEnv === 'production' ? 'info' : 'debug',
    },
  });

  // Registrar plugins
  await app.register(cors, {
    origin: config.corsOrigin === '*' ? true : config.corsOrigin,
    credentials: true,
  });

  await app.register(jwt, {
    secret: config.jwtSecret,
  });

  await app.register(multipart);

  await app.register(staticFiles, {
    root: path.join(__dirname, '../public'),
    prefix: '/public/',
  });

  // Middleware de tratamento de erros
  app.setErrorHandler(errorHandler);

  // Registrar rotas
  await app.register(authRoutes, { prefix: '/api/auth' });
  await app.register(sneakersRoutes, { prefix: '/api/sneakers' });
  await app.register(storesRoutes, { prefix: '/api/stores' });

  // Rota de health check
  app.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  return app;
}

