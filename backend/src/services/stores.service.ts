import { storesRepository } from "../repositories/stores.repository";
import { CreateStoreInput, UpdateStoreInput } from "../models/Store";
import { NotFoundError } from "../utils/appError";

export class StoresService {
  async create(data: CreateStoreInput) {
    return storesRepository.create(data);
  }

  async getAll() {
    return storesRepository.findAll();
  }

  async getById(id: string) {
    const store = await storesRepository.findById(id);
    if (!store) {
      throw new NotFoundError("Loja não encontrada.");
    }
    return store;
  }

  async update(id: string, data: UpdateStoreInput) {
    const existingStore = await storesRepository.findById(id);
    if (!existingStore) {
      throw new NotFoundError("Loja não encontrada para atualização.");
    }
    return storesRepository.update(id, data);
  }

  async delete(id: string) {
    const existingStore = await storesRepository.findById(id);
    if (!existingStore) {
      throw new NotFoundError("Loja não encontrada para exclusão.");
    }
    return storesRepository.delete(id);
  }

  async getCheapestSneakersByStore(storeId: string) {
    return storesRepository.getCheapestSneakersByStore(storeId);
  }

  async getPricesForSneaker(sneakerId: string) {
    return storesRepository.getPricesForSneakerInStores(sneakerId);
  }
}

export const storesService = new StoresService();

