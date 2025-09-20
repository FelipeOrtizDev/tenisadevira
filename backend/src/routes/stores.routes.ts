import { FastifyInstance } from 'fastify';
import { storesController } from '../controllers/stores.controller';

export async function storesRoutes(fastify: FastifyInstance) {
  // Listar todas as lojas
  fastify.get('/', storesController.getAll);

  // Obter loja por ID
  fastify.get('/:id', storesController.getById);

  // Obter tênis mais baratos de uma loja
  fastify.get('/:id/cheapest', storesController.getCheapestSneakers);

  // Obter preços de um tênis em todas as lojas
  fastify.get('/prices/:sneakerId', storesController.getPricesForSneaker);
}

