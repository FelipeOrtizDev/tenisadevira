import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, TrendingUp, Star, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { SneakerCard } from '../components/SneakerCard';
import { apiClient } from '../lib/api';
import '../App.css';

export function Home({ user }) {
  const [featuredSneakers, setFeaturedSneakers] = useState([]);
  const [trendingSneakers, setTrendingSneakers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    try {
      setIsLoading(true);
      const [featured, trending] = await Promise.all([
        apiClient.getFeaturedSneakers(),
        apiClient.getTrendingSneakers(),
      ]);
      
      setFeaturedSneakers(featured);
      setTrendingSneakers(trending);
    } catch (error) {
      console.error('Erro ao carregar dados da home:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-orange-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 fade-in">
            Encontre os <span className="text-brand-orange">Melhores Preços</span> de Tênis
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto fade-in">
            Compare ofertas das principais lojas em um só lugar e economize na sua próxima compra
          </p>
          
          {/* Search Bar Principal */}
          <div className="max-w-2xl mx-auto mb-8 fade-in">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Buscar tênis (ex: Nike Air Max, Jordan, Adidas...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-14 text-lg pr-16 border-2 border-orange-200 focus:border-brand-orange"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="absolute right-2 top-2 bg-brand-orange hover:bg-brand-orange/90"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </div>
            </form>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-4 fade-in">
            <Link to="/search?brand=nike">
              <Button variant="outline" className="border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white">
                Nike
              </Button>
            </Link>
            <Link to="/search?brand=adidas">
              <Button variant="outline" className="border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white">
                Adidas
              </Button>
            </Link>
            <Link to="/search?brand=jordan">
              <Button variant="outline" className="border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white">
                Jordan
              </Button>
            </Link>
            <Link to="/search?style=esportivo">
              <Button variant="outline" className="border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white">
                Esportivos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Sneakers */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Star className="h-6 w-6 text-brand-orange" />
              <h2 className="text-3xl font-bold text-gray-900">Tênis em Destaque</h2>
            </div>
            <Link to="/search">
              <Button variant="ghost" className="text-brand-orange hover:text-brand-orange/80">
                Ver todos
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-96"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredSneakers.slice(0, 4).map((sneaker) => (
                <SneakerCard
                  key={sneaker.id}
                  sneaker={sneaker}
                  user={user}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trending Sneakers */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-6 w-6 text-brand-orange" />
              <h2 className="text-3xl font-bold text-gray-900">Mais Buscados</h2>
            </div>
            <Link to="/search">
              <Button variant="ghost" className="text-brand-orange hover:text-brand-orange/80">
                Ver todos
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-96"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingSneakers.slice(0, 4).map((sneaker) => (
                <SneakerCard
                  key={sneaker.id}
                  sneaker={sneaker}
                  user={user}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Por que escolher o TenisADevira?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center fade-in">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-brand-orange" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Busca Inteligente</h3>
              <p className="text-gray-600">
                Encontre exatamente o que procura com nossa busca avançada por marca, modelo e estilo.
              </p>
            </div>
            
            <div className="text-center fade-in">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-brand-orange" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Preços Atualizados</h3>
              <p className="text-gray-600">
                Monitoramos os preços em tempo real para garantir que você sempre encontre as melhores ofertas.
              </p>
            </div>
            
            <div className="text-center fade-in">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-brand-orange" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lojas Confiáveis</h3>
              <p className="text-gray-600">
                Trabalhamos apenas com as principais lojas do mercado para garantir sua segurança na compra.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

