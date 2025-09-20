# TenisADevira

Um site completo para comparação de preços de tênis, desenvolvido com tecnologias modernas e arquitetura escalável.

## 🚀 Visão Geral

O TenisADevira é uma plataforma que permite aos usuários encontrar os melhores preços de tênis em diversas lojas online. O sistema inclui funcionalidades de busca inteligente, comparação de preços, sistema de favoritos e recomendações personalizadas através de IA.

## 🎨 Design e Identidade Visual

- **Logo**: Criado especialmente para o projeto com fonte dirtylane
- **Cores**: 60% Laranja (#FF6600), 30% Branco (#FFFFFF), 10% Preto (#000000)
- **Design**: Responsivo e moderno, otimizado para desktop e mobile

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** com **Fastify** - Framework web rápido e eficiente
- **TypeScript** - Tipagem estática para maior segurança
- **PostgreSQL** - Banco de dados relacional
- **Prisma** - ORM moderno para TypeScript
- **JWT** - Autenticação segura
- **Bcrypt** - Hash de senhas
- **Zod** - Validação de dados

### Frontend
- **React** - Biblioteca para interfaces de usuário
- **React Router** - Roteamento do lado do cliente
- **Tailwind CSS** - Framework CSS utilitário
- **Shadcn/UI** - Componentes de interface modernos
- **Lucide React** - Ícones SVG
- **Vite** - Build tool rápido

### Scraping e APIs
- **Cheerio** - Parsing de HTML para scraping
- **Axios** - Cliente HTTP para requisições

### IA e Recomendações
- **Python** - Linguagem para o agente de IA
- **Scikit-learn** - Machine learning para recomendações
- **Pandas** - Manipulação de dados

## 📁 Estrutura do Projeto

```
TenisADevira/
├── backend/                 # API Node.js/Fastify
│   ├── src/
│   │   ├── config/         # Configurações
│   │   ├── controllers/    # Controladores
│   │   ├── services/       # Lógica de negócio
│   │   ├── repositories/   # Acesso a dados
│   │   ├── models/         # Modelos de dados
│   │   ├── routes/         # Rotas da API
│   │   ├── middlewares/    # Middlewares
│   │   ├── scraping/       # Módulos de scraping
│   │   ├── utils/          # Utilitários
│   │   └── database/       # Configuração do banco
│   ├── prisma/             # Schema e migrações
│   └── package.json
├── frontend/               # Interface React
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── lib/            # Utilitários e API client
│   │   ├── assets/         # Imagens e recursos
│   │   └── App.jsx         # Componente principal
│   └── package.json
├── ia-agent/               # Agente de IA Python
│   ├── src/
│   │   ├── models/         # Modelos de ML
│   │   ├── services/       # Serviços de dados
│   │   └── config/         # Configurações
│   ├── main.py             # Script principal
│   └── requirements.txt
└── docs/                   # Documentação
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- PostgreSQL
- Python 3.8+
- npm ou pnpm

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Configure as variáveis de ambiente no .env
npx prisma migrate dev
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Agente de IA
```bash
cd ia-agent
pip install -r requirements.txt
python main.py
```

## 🔧 Configuração

### Variáveis de Ambiente (Backend)
```env
NODE_ENV=development
PORT=3000
DATABASE_URL="sua_url_do_postgresql"
JWT_SECRET="sua_chave_secreta_jwt"
CORS_ORIGIN="*"
```

### Variáveis de Ambiente (Frontend)
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## 📊 Funcionalidades Principais

### ✅ Implementadas
- **Página Inicial**: Hero section com busca e tênis em destaque
- **Sistema de Busca**: Busca inteligente com filtros por marca, estilo e preço
- **Página de Lojas**: Lista de lojas parceiras com informações
- **Autenticação**: Sistema de login e registro de usuários
- **Design Responsivo**: Interface adaptável para todos os dispositivos
- **Logo Personalizado**: Identidade visual única
- **Arquitetura Escalável**: Código organizado seguindo princípios SOLID

### 🔄 Em Desenvolvimento
- **Sistema de Scraping**: Coleta automática de dados das lojas
- **Página de Produto**: Detalhes completos com comparação de preços
- **Sistema de Favoritos**: Salvar tênis para monitoramento
- **Recomendações IA**: Sugestões personalizadas
- **Monitoramento de Preços**: Alertas de queda de preço

## 🎯 Funcionalidades Futuras

- **Notificações Push**: Alertas em tempo real
- **Histórico de Preços**: Gráficos de variação de preços
- **Comparação Avançada**: Tabelas comparativas detalhadas
- **Reviews e Avaliações**: Sistema de avaliação de produtos
- **Wishlist Compartilhada**: Listas de desejos públicas
- **API Pública**: Endpoints para desenvolvedores terceiros

## 🔍 SEO e Performance

- **Meta Tags**: Otimizadas para cada página
- **Schema.org**: Marcação estruturada para produtos
- **Performance**: Carregamento otimizado com lazy loading
- **Acessibilidade**: Seguindo padrões WCAG
- **PWA Ready**: Preparado para Progressive Web App

## 🛡️ Segurança

- **Autenticação JWT**: Tokens seguros com expiração
- **Validação de Dados**: Validação rigorosa com Zod
- **CORS Configurado**: Proteção contra requisições maliciosas
- **Rate Limiting**: Proteção contra spam e ataques
- **Sanitização**: Limpeza de dados de entrada

## 📈 Monitoramento e Analytics

- **Logs Estruturados**: Sistema de logging completo
- **Métricas de Performance**: Monitoramento de velocidade
- **Analytics de Uso**: Tracking de comportamento do usuário
- **Health Checks**: Verificação de saúde dos serviços

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👥 Equipe

- **Desenvolvimento Full-Stack**: Implementação completa do sistema
- **Design UI/UX**: Interface moderna e responsiva
- **DevOps**: Configuração de infraestrutura e deploy
- **IA/ML**: Sistema de recomendações inteligentes

## 📞 Contato

- **Email**: contato@tenisadevira.com
- **Website**: [TenisADevira](https://tenisadevira.com)
- **Suporte**: Disponível 24/7

---

**TenisADevira** - Encontre os melhores preços de tênis em um só lugar! 👟✨

