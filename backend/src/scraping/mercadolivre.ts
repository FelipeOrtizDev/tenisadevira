import axios from 'axios';
import * as cheerio from 'cheerio';
import { SneakerData } from './index';

export class MercadoLivreScraper {
  private baseUrl = 'https://lista.mercadolivre.com.br';
  private userAgent = process.env.USER_AGENT || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

  async search(query: string): Promise<SneakerData[]> {
    try {
      const searchUrl = `${this.baseUrl}/${encodeURIComponent(query)}-tenis`;
      
      const response = await axios.get(searchUrl, {
        headers: {
          'User-Agent': this.userAgent,
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8',
          'Accept-Encoding': 'gzip, deflate, br',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1',
        },
        timeout: 10000,
      });

      const $ = cheerio.load(response.data);
      const results: SneakerData[] = [];

      $('.ui-search-results__item').each((index, element) => {
        try {
          const $item = $(element);
          
          const name = $item.find('.ui-search-item__title').text().trim();
          const priceText = $item.find('.andes-money-amount__fraction').first().text().trim();
          const originalPriceText = $item.find('.andes-money-amount--previous .andes-money-amount__fraction').text().trim();
          const productUrl = $item.find('.ui-search-item__group__element a').attr('href') || '';
          const imageUrl = $item.find('.ui-search-result-image__element img').attr('src') || '';

          if (name && priceText && productUrl) {
            const price = this.parsePrice(priceText);
            const originalPrice = originalPriceText ? this.parsePrice(originalPriceText) : undefined;

            // Extrair marca e modelo do nome
            const { brand, model } = this.extractBrandAndModel(name);

            results.push({
              name,
              brand,
              model,
              description: name,
              imageUrl: imageUrl || undefined,
              style: this.inferStyle(name),
              price,
              originalPrice,
              productUrl,
              storeName: 'mercadolivre',
            });
          }
        } catch (error) {
          console.error('Erro ao processar item do Mercado Livre:', error);
        }
      });

      return results.slice(0, 20); // Limitar a 20 resultados
    } catch (error) {
      console.error('Erro no scraping do Mercado Livre:', error);
      return [];
    }
  }

  private parsePrice(priceText: string): number {
    const cleanPrice = priceText.replace(/[^\d,]/g, '').replace(',', '.');
    return parseFloat(cleanPrice) || 0;
  }

  private extractBrandAndModel(name: string): { brand: string; model: string } {
    const nameLower = name.toLowerCase();
    
    // Lista de marcas conhecidas
    const brands = ['nike', 'adidas', 'puma', 'vans', 'converse', 'new balance', 'asics', 'reebok', 'jordan', 'fila'];
    
    let brand = 'Outros';
    let model = name;

    for (const brandName of brands) {
      if (nameLower.includes(brandName)) {
        brand = brandName.charAt(0).toUpperCase() + brandName.slice(1);
        // Tentar extrair o modelo removendo a marca
        model = name.replace(new RegExp(brandName, 'gi'), '').trim();
        break;
      }
    }

    // Limpar o modelo
    model = model.replace(/^[^\w]+|[^\w]+$/g, '').trim();
    if (!model) {
      model = name;
    }

    return { brand, model };
  }

  private inferStyle(name: string): string {
    const nameLower = name.toLowerCase();
    
    if (nameLower.includes('corrida') || nameLower.includes('running')) {
      return 'esportivo';
    }
    if (nameLower.includes('casual') || nameLower.includes('lifestyle')) {
      return 'casual';
    }
    if (nameLower.includes('skateboard') || nameLower.includes('skate')) {
      return 'streetwear';
    }
    if (nameLower.includes('social') || nameLower.includes('formal')) {
      return 'social';
    }
    
    return 'casual';
  }
}

export const mercadoLivreScraper = new MercadoLivreScraper();

