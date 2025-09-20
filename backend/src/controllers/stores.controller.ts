import { FastifyRequest, FastifyReply } from 'fastify';
import { storesService } from '../services/stores.service';

export const storesController = {
  async getAll(request: FastifyRequest, reply: FastifyReply) {
    const stores = await storesService.getAll();
    reply.status(200).send(stores);
  },

  async getById(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const store = await storesService.getById(id);
    reply.status(200).send(store);
  },

  async getCheapestSneakers(request: FastifyRequest, reply: FastifyReply) {
    const { id: storeId } = request.params as { id: string };
    const sneakers = await storesService.getCheapestSneakersByStore(storeId);
    reply.status(200).send(sneakers);
  },

  async getPricesForSneaker(request: FastifyRequest, reply: FastifyReply) {
    const { sneakerId } = request.params as { sneakerId: string };
    const prices = await storesService.getPricesForSneaker(sneakerId);
    reply.status(200).send(prices);
  },
};

