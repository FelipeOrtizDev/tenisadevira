import { mercadoLivreScraper } from './mercadolivre';
import { amazonScraper } from './amazon';
import { netshoesScraper } from './netshoes';
import { prisma } from '../database';

export interface SneakerData {
  name: string;
  brand: string;
  model: string;
  description?: string;
  imageUrl?: string;
  style?: string;
  price: number;
  originalPrice?: number;
  productUrl: string;
  storeName: string;
}

export interface ScrapingResult {
  success: boolean;
  data?: SneakerData[];
  error?: string;
  count: number;
}

export class ScrapingManager {
  private scrapers = {
    'mercadolivre': mercadoLivreScraper,
    'amazon': amazonScraper,
    'netshoes': netshoesScraper,
  };

  async scrapeStore(storeName: keyof typeof this.scrapers, query: string): Promise<ScrapingResult> {
    try {
      const scraper = this.scrapers[storeName];
      if (!scraper) {
        return {
          success: false,
          error: `Scraper não encontrado para a loja: ${storeName}`,
          count: 0,
        };
      }

      const data = await scraper.search(query);
      
      return {
        success: true,
        data,
        count: data.length,
      };
    } catch (error) {
      console.error(`Erro ao fazer scraping da loja ${storeName}:`, error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro desconhecido',
        count: 0,
      };
    }
  }

  async scrapeAllStores(query: string): Promise<ScrapingResult[]> {
    const results: ScrapingResult[] = [];
    
    for (const storeName of Object.keys(this.scrapers) as Array<keyof typeof this.scrapers>) {
      const result = await this.scrapeStore(storeName, query);
      results.push(result);
      
      // Pequena pausa entre requisições para evitar rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    return results;
  }

  async updatePricesForSneaker(sneakerId: string): Promise<void> {
    try {
      const sneaker = await prisma.sneaker.findUnique({
        where: { id: sneakerId },
      });

      if (!sneaker) {
        throw new Error('Tênis não encontrado');
      }

      const searchQuery = `${sneaker.brand} ${sneaker.model}`;
      const results = await this.scrapeAllStores(searchQuery);

      for (const result of results) {
        if (result.success && result.data) {
          await this.savePricesToDatabase(result.data, sneakerId);
        }
      }
    } catch (error) {
      console.error('Erro ao atualizar preços:', error);
      throw error;
    }
  }

  private async savePricesToDatabase(data: SneakerData[], sneakerId?: string): Promise<void> {
    for (const item of data) {
      try {
        // Buscar ou criar a loja
        let store = await prisma.store.findUnique({
          where: { name: item.storeName },
        });

        if (!store) {
          store = await prisma.store.create({
            data: {
              name: item.storeName,
              url: this.getStoreBaseUrl(item.storeName),
            },
          });
        }

        // Buscar ou criar o tênis
        let sneaker;
        if (sneakerId) {
          sneaker = await prisma.sneaker.findUnique({
            where: { id: sneakerId },
          });
        } else {
          sneaker = await prisma.sneaker.findFirst({
            where: {
              AND: [
                { brand: item.brand },
                { model: item.model },
              ],
            },
          });

          if (!sneaker) {
            sneaker = await prisma.sneaker.create({
              data: {
                name: item.name,
                brand: item.brand,
                model: item.model,
                description: item.description,
                imageUrl: item.imageUrl,
                style: item.style,
              },
            });
          }
        }

        if (sneaker) {
          // Atualizar ou criar o preço
          await prisma.price.upsert({
            where: {
              sneakerId_storeId: {
                sneakerId: sneaker.id,
                storeId: store.id,
              },
            },
            update: {
              price: item.price,
              originalPrice: item.originalPrice,
              productUrl: item.productUrl,
              isAvailable: true,
              lastChecked: new Date(),
            },
            create: {
              sneakerId: sneaker.id,
              storeId: store.id,
              price: item.price,
              originalPrice: item.originalPrice,
              productUrl: item.productUrl,
              isAvailable: true,
              lastChecked: new Date(),
            },
          });
        }
      } catch (error) {
        console.error('Erro ao salvar item no banco:', error);
      }
    }
  }

  private getStoreBaseUrl(storeName: string): string {
    const urls: Record<string, string> = {
      'mercadolivre': 'https://www.mercadolivre.com.br',
      'amazon': 'https://www.amazon.com.br',
      'netshoes': 'https://www.netshoes.com.br',
    };
    
    return urls[storeName] || '';
  }
}

export const scrapingManager = new ScrapingManager();

