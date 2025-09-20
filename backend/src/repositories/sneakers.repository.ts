import { prisma } from "../database";
import { CreateSneakerInput, UpdateSneakerInput, SneakerSearchInput } from "../models/Sneaker";

export class SneakersRepository {
  async create(data: CreateSneakerInput) {
    return prisma.sneaker.create({ data });
  }

  async findById(id: string) {
    return prisma.sneaker.findUnique({
      where: { id },
      include: { prices: { include: { store: true } } },
    });
  }

  async search(filters: SneakerSearchInput) {
    const { q, brand, style, minPrice, maxPrice, page, limit } = filters;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (q) {
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { brand: { contains: q, mode: "insensitive" } },
        { model: { contains: q, mode: "insensitive" } },
      ];
    }
    if (brand) {
      where.brand = { equals: brand, mode: "insensitive" };
    }
    if (style) {
      where.style = { equals: style, mode: "insensitive" };
    }

    const sneakers = await prisma.sneaker.findMany({
      where,
      include: {
        prices: {
          where: {
            price: {
              gte: minPrice,
              lte: maxPrice,
            },
          },
          include: { store: true },
          orderBy: { price: "asc" },
        },
      },
      skip,
      take: limit,
    });

    const total = await prisma.sneaker.count({ where });

    return { sneakers, total };
  }

  async update(id: string, data: UpdateSneakerInput) {
    return prisma.sneaker.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.sneaker.delete({ where: { id } });
  }

  async addFavorite(userId: string, sneakerId: string) {
    return prisma.userFavorite.create({
      data: { userId, sneakerId },
    });
  }

  async removeFavorite(userId: string, sneakerId: string) {
    return prisma.userFavorite.delete({
      where: { userId_sneakerId: { userId, sneakerId } },
    });
  }

  async getUserFavorites(userId: string) {
    return prisma.userFavorite.findMany({
      where: { userId },
      include: { sneaker: true },
    });
  }

  async getFeaturedSneakers() {
    // Lógica para obter tênis em destaque (ex: mais vendidos, mais visualizados)
    // Por enquanto, retorna os 10 primeiros
    return prisma.sneaker.findMany({
      take: 10,
      include: { prices: { orderBy: { price: "asc" }, take: 1 } },
    });
  }

  async getTrendingSneakers() {
    // Lógica para obter tênis mais buscados
    // Por enquanto, retorna os 10 primeiros
    return prisma.sneaker.findMany({
      take: 10,
      include: { prices: { orderBy: { price: "asc" }, take: 1 } },
    });
  }
}

export const sneakersRepository = new SneakersRepository();

