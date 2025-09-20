import { FastifyInstance } from 'fastify';
import { sneakersController } from '../controllers/sneakers.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

export async function sneakersRoutes(fastify: FastifyInstance) {
  // Buscar tênis (público)
  fastify.get('/search', sneakersController.search);

  // Obter tênis por ID (público)
  fastify.get('/:id', sneakersController.getById);

  // Obter tênis em destaque (público)
  fastify.get('/featured', sneakersController.getFeatured);

  // Obter tênis mais buscados (público)
  fastify.get('/trending', sneakersController.getTrending);

  // Favoritar tênis (autenticado)
  fastify.post('/:id/favorite', {
    preHandler: [authMiddleware],
  }, sneakersController.addToFavorites);

  // Remover dos favoritos (autenticado)
  fastify.delete('/:id/favorite', {
    preHandler: [authMiddleware],
  }, sneakersController.removeFromFavorites);

  // Obter favoritos do usuário (autenticado)
  fastify.get('/user/favorites', {
    preHandler: [authMiddleware],
  }, sneakersController.getUserFavorites);
}



  // Atualizar preços de um tênis (autenticado, talvez admin)
  fastify.post("/:id/update-prices", {
    preHandler: [authMiddleware],
  }, sneakersController.updatePrices);


