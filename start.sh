#!/bin/bash
echo "🚀 Iniciando setup do inmeta-backend..."

# 1. Instalar dependências
npm install

# 2. Subir banco com Docker
docker compose up -d

# 3. Rodar migrations
npx prisma migrate dev --name init

# 4. Iniciar servidor
npm run start:dev
