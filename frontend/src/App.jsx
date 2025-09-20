import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { SearchPage } from './pages/Search';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Stores } from './pages/Stores';
import { apiClient } from './lib/api';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar se há um token salvo e validar
    const token = localStorage.getItem('token');
    if (token) {
      apiClient.setToken(token);
      // Aqui você poderia fazer uma verificação do token com o backend
      // Por simplicidade, vamos assumir que o token é válido se existir
      setUser({ name: 'Usuário', email: 'user@example.com' });
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    apiClient.logout();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-orange"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header user={user} onLogout={handleLogout} />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/search" element={<SearchPage user={user} />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register onLogin={handleLogin} />} />
            {/* Adicionar mais rotas conforme necessário */}
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;

