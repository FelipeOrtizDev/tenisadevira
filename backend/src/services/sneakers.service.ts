import { sneakersRepository } from "../repositories/sneakers.repository";
import { CreateSneakerInput, UpdateSneakerInput, SneakerSearchInput } from "../models/Sneaker";
import { AppError, NotFoundError } from "../utils/appError";
import { prisma } from "../database";
import { scrapingManager } from "../scraping";

export class SneakersService {
  async create(data: CreateSneakerInput) {
    return sneakersRepository.create(data);
  }

  async getById(id: string) {
    const sneaker = await sneakersRepository.findById(id);
    if (!sneaker) {
      throw new NotFoundError("Tênis não encontrado.");
    }
    return sneaker;
  }

  async search(filters: SneakerSearchInput) {
    return sneakersRepository.search(filters);
  }

  async update(id: string, data: UpdateSneakerInput) {
    const existingSneaker = await sneakersRepository.findById(id);
    if (!existingSneaker) {
      throw new NotFoundError("Tênis não encontrado para atualização.");
    }
    return sneakersRepository.update(id, data);
  }

  async delete(id: string) {
    const existingSneaker = await sneakersRepository.findById(id);
    if (!existingSneaker) {
      throw new NotFoundError("Tênis não encontrado para exclusão.");
    }
    return sneakersRepository.delete(id);
  }

  async addToFavorites(userId: string, sneakerId: string) {
    const existingFavorite = await prisma.userFavorite.findUnique({
      where: { userId_sneakerId: { userId, sneakerId } },
    });
    if (existingFavorite) {
      throw new AppError("Tênis já favoritado.", 409);
    }
    return sneakersRepository.addFavorite(userId, sneakerId);
  }

  async removeFromFavorites(userId: string, sneakerId: string) {
    const existingFavorite = await prisma.userFavorite.findUnique({
      where: { userId_sneakerId: { userId, sneakerId } },
    });
    if (!existingFavorite) {
      throw new NotFoundError("Tênis não encontrado nos favoritos.");
    }
    return sneakersRepository.removeFavorite(userId, sneakerId);
  }

  async getUserFavorites(userId: string) {
    return sneakersRepository.getUserFavorites(userId);
  }

  async getFeaturedSneakers() {
    return sneakersRepository.getFeaturedSneakers();
  }

  async getTrendingSneakers() {
    return sneakersRepository.getTrendingSneakers();
  }

  async updateSneakerPrices(sneakerId: string) {
    await scrapingManager.updatePricesForSneaker(sneakerId);
    return { message: "Preços atualizados com sucesso." };
  }
}

export const sneakersService = new SneakersService();

