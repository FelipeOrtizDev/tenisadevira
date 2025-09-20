import { prisma } from "../database";
import { CreateStoreInput, UpdateStoreInput } from "../models/Store";

export class StoresRepository {
  async create(data: CreateStoreInput) {
    return prisma.store.create({ data });
  }

  async findAll() {
    return prisma.store.findMany();
  }

  async findById(id: string) {
    return prisma.store.findUnique({
      where: { id },
    });
  }

  async update(id: string, data: UpdateStoreInput) {
    return prisma.store.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.store.delete({ where: { id } });
  }

  async getCheapestSneakersByStore(storeId: string, limit: number = 10) {
    return prisma.price.findMany({
      where: { storeId },
      orderBy: { price: "asc" },
      take: limit,
      include: { sneaker: true },
    });
  }

  async getPricesForSneakerInStores(sneakerId: string) {
    return prisma.price.findMany({
      where: { sneakerId },
      include: { store: true },
      orderBy: { price: "asc" },
    });
  }
}

export const storesRepository = new StoresRepository();

