import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { SneakerCard } from '../components/SneakerCard';
import { apiClient } from '../lib/api';
import '../App.css';

export function SearchPage({ user }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sneakers, setSneakers] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filtros
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [style, setStyle] = useState(searchParams.get('style') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [sortBy, setSortBy] = useState('price');
  const [page, setPage] = useState(1);

  useEffect(() => {
    performSearch();
  }, [searchParams]);

  const performSearch = async () => {
    setIsLoading(true);
    try {
      const params = {
        q: searchParams.get('q') || '',
        brand: searchParams.get('brand') || '',
        style: searchParams.get('style') || '',
        minPrice: searchParams.get('minPrice') || '',
        maxPrice: searchParams.get('maxPrice') || '',
        page: page,
        limit: 12,
      };

      // Remove parâmetros vazios
      Object.keys(params).forEach(key => {
        if (!params[key]) delete params[key];
      });

      const response = await apiClient.searchSneakers(params);
      setSneakers(response.sneakers || []);
      setTotal(response.total || 0);
    } catch (error) {
      console.error('Erro na busca:', error);
      setSneakers([]);
      setTotal(0);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateSearchParams();
  };

  const updateSearchParams = () => {
    const params = new URLSearchParams();
    
    if (searchQuery) params.set('q', searchQuery);
    if (brand) params.set('brand', brand);
    if (style) params.set('style', style);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    
    setSearchParams(params);
    setPage(1);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setBrand('');
    setStyle('');
    setMinPrice('');
    setMaxPrice('');
    setSearchParams(new URLSearchParams());
  };

  const brands = ['Nike', 'Adidas', 'Jordan', 'Puma', 'Vans', 'Converse', 'New Balance', 'Asics', 'Reebok', 'Fila'];
  const styles = ['esportivo', 'casual', 'streetwear', 'social'];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header da Busca */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Buscar tênis..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pr-10"
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                </div>
              </div>
              
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filtros
              </Button>
              
              <Button type="submit" className="bg-brand-orange hover:bg-brand-orange/90">
                Buscar
              </Button>
            </div>

            {/* Filtros */}
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 ${showFilters || window.innerWidth >= 1024 ? 'block' : 'hidden lg:grid'}`}>
              <Select value={brand} onValueChange={setBrand}>
                <SelectTrigger>
                  <SelectValue placeholder="Marca" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Todas as marcas</SelectItem>
                  {brands.map((brandOption) => (
                    <SelectItem key={brandOption} value={brandOption.toLowerCase()}>
                      {brandOption}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger>
                  <SelectValue placeholder="Estilo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Todos os estilos</SelectItem>
                  {styles.map((styleOption) => (
                    <SelectItem key={styleOption} value={styleOption}>
                      {styleOption.charAt(0).toUpperCase() + styleOption.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Input
                type="number"
                placeholder="Preço mín."
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />

              <Input
                type="number"
                placeholder="Preço máx."
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />

              <Button
                type="button"
                variant="outline"
                onClick={clearFilters}
                className="text-gray-600"
              >
                Limpar
              </Button>
            </div>
          </form>
        </div>

        {/* Resultados */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {searchQuery ? `Resultados para "${searchQuery}"` : 'Todos os Tênis'}
          </h1>
          <p className="text-gray-600">
            {total} {total === 1 ? 'resultado encontrado' : 'resultados encontrados'}
          </p>
        </div>

        {/* Grid de Produtos */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white animate-pulse rounded-lg h-96"></div>
            ))}
          </div>
        ) : sneakers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sneakers.map((sneaker) => (
              <SneakerCard
                key={sneaker.id}
                sneaker={sneaker}
                user={user}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum tênis encontrado
            </h3>
            <p className="text-gray-600 mb-4">
              Tente ajustar os filtros ou usar termos de busca diferentes.
            </p>
            <Button onClick={clearFilters} variant="outline">
              Limpar filtros
            </Button>
          </div>
        )}

        {/* Paginação (simplificada) */}
        {sneakers.length > 0 && total > 12 && (
          <div className="flex justify-center mt-8">
            <Button
              variant="outline"
              onClick={() => {
                setPage(page + 1);
                performSearch();
              }}
              disabled={isLoading}
            >
              Carregar mais
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

