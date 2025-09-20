import { useState } from 'react';
import { Heart, ExternalLink, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { apiClient } from '../lib/api';
import '../App.css';

export function SneakerCard({ sneaker, user, onFavoriteChange }) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFavoriteToggle = async () => {
    if (!user) {
      // Redirecionar para login ou mostrar modal
      return;
    }

    setIsLoading(true);
    try {
      if (isFavorited) {
        await apiClient.removeFromFavorites(sneaker.id);
        setIsFavorited(false);
      } else {
        await apiClient.addToFavorites(sneaker.id);
        setIsFavorited(true);
      }
      
      if (onFavoriteChange) {
        onFavoriteChange(sneaker.id, !isFavorited);
      }
    } catch (error) {
      console.error('Erro ao alterar favorito:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getLowestPrice = () => {
    if (!sneaker.prices || sneaker.prices.length === 0) {
      return null;
    }
    
    return sneaker.prices.reduce((lowest, current) => {
      return current.price < lowest.price ? current : lowest;
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const lowestPrice = getLowestPrice();

  return (
    <Card className="group hover-scale hover:shadow-lg transition-all duration-300 fade-in">
      <CardContent className="p-4">
        <div className="relative">
          {/* Imagem do Tênis */}
          <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden">
            {sneaker.imageUrl ? (
              <img
                src={sneaker.imageUrl}
                alt={sneaker.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <ShoppingCart className="h-12 w-12" />
              </div>
            )}
          </div>

          {/* Botão de Favorito */}
          {user && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-2 right-2 bg-white/80 hover:bg-white"
              onClick={handleFavoriteToggle}
              disabled={isLoading}
            >
              <Heart
                className={`h-4 w-4 ${
                  isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-600'
                }`}
              />
            </Button>
          )}

          {/* Badge de Estilo */}
          {sneaker.style && (
            <Badge variant="secondary" className="absolute top-2 left-2">
              {sneaker.style}
            </Badge>
          )}
        </div>

        {/* Informações do Tênis */}
        <div className="space-y-2">
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-brand-orange transition-colors">
            {sneaker.name}
          </h3>
          
          <div className="flex items-center space-x-2">
            <Badge variant="outline">{sneaker.brand}</Badge>
            <span className="text-sm text-gray-500">{sneaker.model}</span>
          </div>

          {/* Preços */}
          {lowestPrice ? (
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-brand-orange">
                  {formatPrice(lowestPrice.price)}
                </span>
                {lowestPrice.originalPrice && lowestPrice.originalPrice > lowestPrice.price && (
                  <span className="text-sm text-gray-500 line-through">
                    {formatPrice(lowestPrice.originalPrice)}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500">
                Melhor preço em {lowestPrice.store?.name}
              </p>
              {sneaker.prices.length > 1 && (
                <p className="text-xs text-brand-orange">
                  +{sneaker.prices.length - 1} {sneaker.prices.length === 2 ? 'outra loja' : 'outras lojas'}
                </p>
              )}
            </div>
          ) : (
            <div className="text-gray-500">
              <p>Preço não disponível</p>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <div className="flex space-x-2 w-full">
          {lowestPrice && (
            <Button
              asChild
              className="flex-1 bg-brand-orange hover:bg-brand-orange/90"
            >
              <a
                href={lowestPrice.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Comprar
              </a>
            </Button>
          )}
          
          <Button
            variant="outline"
            className="flex-1 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white"
            asChild
          >
            <a href={`/sneaker/${sneaker.id}`}>
              Ver Detalhes
            </a>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

