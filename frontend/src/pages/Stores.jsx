import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Store, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { apiClient } from '../lib/api';
import '../App.css';

export function Stores() {
  const [stores, setStores] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      setIsLoading(true);
      const storesData = await apiClient.getStores();
      setStores(storesData);
    } catch (error) {
      console.error('Erro ao carregar lojas:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStoreDescription = (storeName) => {
    const descriptions = {
      'mercadolivre': 'O maior marketplace da América Latina com milhares de ofertas de tênis.',
      'amazon': 'Gigante do e-commerce com entrega rápida e grande variedade de marcas.',
      'netshoes': 'Especialista em artigos esportivos com foco em tênis e calçados.',
    };
    
    return descriptions[storeName.toLowerCase()] || 'Loja parceira com ótimas ofertas de tênis.';
  };

  const getStoreColor = (storeName) => {
    const colors = {
      'mercadolivre': 'bg-yellow-100 text-yellow-800',
      'amazon': 'bg-orange-100 text-orange-800',
      'netshoes': 'bg-purple-100 text-purple-800',
    };
    
    return colors[storeName.toLowerCase()] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 fade-in">
            Nossas Lojas Parceiras
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto fade-in">
            Trabalhamos com as principais lojas do mercado para garantir os melhores preços e a segurança na sua compra.
          </p>
        </div>

        {/* Grid de Lojas */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white animate-pulse rounded-lg h-64"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => (
              <Card key={store.id} className="hover-scale hover:shadow-lg transition-all duration-300 fade-in">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-orange-100 p-2 rounded-lg">
                        <Store className="h-6 w-6 text-brand-orange" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{store.name}</CardTitle>
                        <Badge className={getStoreColor(store.name)}>
                          {store.isActive ? 'Ativa' : 'Inativa'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <CardDescription className="text-gray-600">
                    {getStoreDescription(store.name)}
                  </CardDescription>

                  <div className="flex flex-col space-y-3">
                    <Link to={`/store/${store.id}/cheapest`}>
                      <Button 
                        variant="outline" 
                        className="w-full border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white"
                      >
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Ver Tênis Mais Baratos
                      </Button>
                    </Link>

                    <Button
                      asChild
                      className="w-full bg-brand-orange hover:bg-brand-orange/90"
                    >
                      <a
                        href={store.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Visitar Loja
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Seção de Benefícios */}
        <div className="mt-16 bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Por que nossas lojas parceiras?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Store className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Lojas Confiáveis</h3>
              <p className="text-gray-600">
                Todas as lojas são verificadas e possuem boa reputação no mercado.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Variedade</h3>
              <p className="text-gray-600">
                Ampla seleção de marcas e modelos para todos os gostos e bolsos.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ExternalLink className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Compra Segura</h3>
              <p className="text-gray-600">
                Links diretos para as lojas oficiais garantem segurança na compra.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Pronto para encontrar seu tênis ideal?
          </h3>
          <Link to="/search">
            <Button size="lg" className="bg-brand-orange hover:bg-brand-orange/90">
              Começar a Buscar
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

