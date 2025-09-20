# Guia de Deploy - TenisADevira

Este documento fornece instruções detalhadas para fazer o deploy do TenisADevira em produção.

## 🚀 Opções de Deploy

### 1. Deploy Completo (Recomendado)

#### Frontend (Vercel/Netlify)
```bash
# Build do frontend
cd frontend
npm run build

# Deploy no Vercel
npx vercel --prod

# Ou deploy no Netlify
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### Backend (Railway/Heroku/DigitalOcean)
```bash
# Preparar para produção
cd backend
npm run build

# Deploy no Railway
npm install -g @railway/cli
railway login
railway deploy

# Ou deploy no Heroku
heroku create tenisadevira-api
git push heroku main
```

#### Banco de Dados (PostgreSQL)
- **Supabase**: Gratuito com 500MB
- **Railway**: PostgreSQL integrado
- **Heroku Postgres**: Add-on oficial
- **DigitalOcean**: Managed Database

### 2. Deploy com Docker

#### Dockerfile (Backend)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

#### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - postgres
  
  postgres:
    image: postgres:15
    environment:
      - POSTGRES_DB=tenisadevira
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
  
  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  postgres_data:
```

### 3. Deploy Serverless

#### Vercel (Full-Stack)
```json
// vercel.json
{
  "builds": [
    {
      "src": "frontend/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    },
    {
      "src": "backend/src/server.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "backend/src/server.ts"
    },
    {
      "src": "/(.*)",
      "dest": "frontend/dist/$1"
    }
  ]
}
```

## 🔧 Configuração de Produção

### Variáveis de Ambiente

#### Backend (.env.production)
```env
NODE_ENV=production
PORT=3000
DATABASE_URL="postgresql://user:password@host:port/database"
JWT_SECRET="super-secure-jwt-secret-key-production"
CORS_ORIGIN="https://tenisadevira.com"
```

#### Frontend (.env.production)
```env
VITE_API_BASE_URL=https://api.tenisadevira.com
```

### Configurações de Segurança

#### Helmet.js (Backend)
```javascript
// src/app.ts
import helmet from '@fastify/helmet';

await fastify.register(helmet, {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
});
```

#### Rate Limiting
```javascript
import rateLimit from '@fastify/rate-limit';

await fastify.register(rateLimit, {
  max: 100,
  timeWindow: '1 minute'
});
```

## 📊 Monitoramento

### Health Checks
```javascript
// src/routes/health.ts
fastify.get('/health', async (request, reply) => {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV
  };
});
```

### Logging
```javascript
// src/config/logger.ts
import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: process.env.NODE_ENV === 'development' ? {
    target: 'pino-pretty'
  } : undefined
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway deploy
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        run: |
          npm install -g vercel
          vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

## 🗄️ Backup e Recuperação

### Backup do Banco de Dados
```bash
# Backup automático
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d_%H%M%S).sql

# Restauração
psql $DATABASE_URL < backup_file.sql
```

### Backup de Assets
```bash
# Sync de imagens para S3
aws s3 sync ./uploads s3://tenisadevira-assets/
```

## 📈 Performance

### CDN Configuration
```javascript
// Cloudflare/AWS CloudFront
const cdnConfig = {
  caching: {
    static: '1y',
    api: '5m',
    html: '1h'
  },
  compression: true,
  minification: true
};
```

### Database Optimization
```sql
-- Índices para performance
CREATE INDEX idx_sneakers_brand ON sneakers(brand);
CREATE INDEX idx_sneakers_style ON sneakers(style);
CREATE INDEX idx_prices_sneaker_id ON prices(sneaker_id);
CREATE INDEX idx_prices_store_id ON prices(store_id);
```

## 🔐 SSL/TLS

### Let's Encrypt (Certbot)
```bash
# Instalar certificado SSL
sudo certbot --nginx -d tenisadevira.com -d www.tenisadevira.com
```

### Cloudflare SSL
- Configure SSL/TLS mode para "Full (strict)"
- Ative "Always Use HTTPS"
- Configure HSTS

## 📱 PWA Configuration

### Service Worker
```javascript
// public/sw.js
const CACHE_NAME = 'tenisadevira-v1';
const urlsToCache = [
  '/',
  '/static/css/main.css',
  '/static/js/main.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});
```

### Web App Manifest
```json
{
  "name": "TenisADevira",
  "short_name": "TenisADevira",
  "description": "Compare preços de tênis",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#FF6600",
  "background_color": "#FFFFFF",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

## 🚨 Troubleshooting

### Problemas Comuns

1. **Erro de CORS**
   ```javascript
   // Verificar configuração CORS
   await fastify.register(cors, {
     origin: process.env.CORS_ORIGIN
   });
   ```

2. **Erro de Conexão com Banco**
   ```bash
   # Verificar string de conexão
   npx prisma db pull
   ```

3. **Build Failure**
   ```bash
   # Limpar cache
   rm -rf node_modules package-lock.json
   npm install
   ```

### Logs de Debug
```bash
# Backend logs
heroku logs --tail --app tenisadevira-api

# Frontend logs (Vercel)
vercel logs tenisadevira.com
```

## 📞 Suporte

Para problemas de deploy, consulte:
- [Documentação do Railway](https://docs.railway.app)
- [Documentação do Vercel](https://vercel.com/docs)
- [Documentação do Heroku](https://devcenter.heroku.com)

---

**Sucesso no seu deploy! 🚀**

