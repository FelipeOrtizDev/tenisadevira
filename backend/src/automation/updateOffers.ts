import { scrapingManager } from "../scraping";
import { prisma } from "../database";

async function automateOfferUpdate() {
  console.log("Iniciando automação de atualização de ofertas...");
  try {
    // Buscar todos os tênis existentes no banco de dados
    const allSneakers = await prisma.sneaker.findMany({
      select: { id: true, brand: true, model: true },
    });

    for (const sneaker of allSneakers) {
      console.log(`Atualizando preços para o tênis: ${sneaker.brand} ${sneaker.model} (ID: ${sneaker.id})`);
      await scrapingManager.updateSneakerPrices(sneaker.id);
      // Pequena pausa para evitar sobrecarga e respeitar limites de requisição
      await new Promise(resolve => setTimeout(resolve, 2000)); 
    }
    console.log("Automação de atualização de ofertas concluída com sucesso.");
  } catch (error) {
    console.error("Erro na automação de atualização de ofertas:", error);
  }
}

// Executar a função se o script for chamado diretamente
if (require.main === module) {
  automateOfferUpdate()
    .then(() => prisma.$disconnect())
    .catch((e) => {
      console.error(e);
      prisma.$disconnect();
      process.exit(1);
    });
}



