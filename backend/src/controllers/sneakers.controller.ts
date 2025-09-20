import { FastifyRequest, FastifyReply } from 'fastify';
import { sneakersService } from '../services/sneakers.service';
import { SneakerSearchSchema } from '../models/Sneaker';

declare module 'fastify' {
  interface FastifyRequest {
    user?: { userId: string };
  }
}

export const sneakersController = {
  async search(request: FastifyRequest, reply: FastifyReply) {
    const filters = SneakerSearchSchema.parse(request.query);
    const { sneakers, total } = await sneakersService.search(filters);
    reply.status(200).send({ sneakers, total });
  },

  async getById(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const sneaker = await sneakersService.getById(id);
    reply.status(200).send(sneaker);
  },

  async getFeatured(request: FastifyRequest, reply: FastifyReply) {
    const featuredSneakers = await sneakersService.getFeaturedSneakers();
    reply.status(200).send(featuredSneakers);
  },

  async getTrending(request: FastifyRequest, reply: FastifyReply) {
    const trendingSneakers = await sneakersService.getTrendingSneakers();
    reply.status(200).send(trendingSneakers);
  },

  async addToFavorites(request: FastifyRequest, reply: FastifyReply) {
    const { id: sneakerId } = request.params as { id: string };
    const userId = request.user?.userId;

    if (!userId) {
      return reply.status(401).send({ message: 'Usuário não autenticado.' });
    }

    await sneakersService.addToFavorites(userId, sneakerId);
    reply.status(201).send({ message: 'Tênis adicionado aos favoritos.' });
  },

  async removeFromFavorites(request: FastifyRequest, reply: FastifyReply) {
    const { id: sneakerId } = request.params as { id: string };
    const userId = request.user?.userId;

    if (!userId) {
      return reply.status(401).send({ message: 'Usuário não autenticado.' });
    }

    await sneakersService.removeFromFavorites(userId, sneakerId);
    reply.status(200).send({ message: 'Tênis removido dos favoritos.' });
  },

  async getUserFavorites(request: FastifyRequest, reply: FastifyReply) {
    const userId = request.user?.userId;

    if (!userId) {
      return reply.status(401).send({ message: 'Usuário não autenticado.' });
    }

    const favorites = await sneakersService.getUserFavorites(userId);
    reply.status(200).send(favorites);
  },

  async updatePrices(request: FastifyRequest, reply: FastifyReply) {
    const { id: sneakerId } = request.params as { id: string };
    await sneakersService.updateSneakerPrices(sneakerId);
    reply.status(200).send({ message: 'Preços do tênis atualizados com sucesso.' });
  },
};

