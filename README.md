# Inmeta Backend

Backend desenvolvido em **NestJS** com **Prisma ORM** e **PostgreSQL** para gerenciamento de empregados, documentos, requisitos e tipos de documentos.

 ### Requisitos ###

- **Node.js** >= 18
- **npm** >= 9 (ou **yarn** / **pnpm**)
- **PostgreSQL** >= 14
- **Docker** (opcional, para rodar banco localmente)

---

### Instalação ###
   
   # Clonar o repositório
   ``bash
   git clone https://github.com/seu-usuario/inmeta-backend.git
   cd inmeta-backend

   # Instalar dependências

   npm install
   # ou
   yarn install

 # Configurar variáveis de ambiente
   Crie um arquivo .env na raiz do projeto:

    DATABASE_URL="postgresql://usuario:senha@localhost:5432/inmeta_db?schema=public"
    NODE_ENV=development

### Configuração do Banco de Dados ###

   # Criar o banco

   createdb inmeta_db

   # Ou, se estiver usando Docker:

   docker run --name inmeta_db -e POSTGRES_USER=usuario -e POSTGRES_PASSWORD=senha -e POSTGRES_DB=inmeta_db -p 5432:5432 -d postgres:14

   # Gerar o cliente Prisma

   npx prisma generate

   # Rodar migrações

   npx prisma migrate dev --name init

   (Opcional) Acessar o banco pelo Prisma Studio

    npx prisma studio

### Execução ###

   # Desenvolvimento

   npm run start:dev

   Servidor disponível em:

   http://localhost:3000

   # Produção

   npm run build
   npm run start:prod

### Endpoints Principais ###
   
   # Health Check

   GET /api/health
   Retorna o status da API e do banco de dados.

   # Exemplo de resposta:

   {
   "status": "API OK",
   "database": "OK",
   "version": "0.1.0",
   "uptime": "3s",
   "responseTime": "6ms",
   "timestamp": "2025-08-12T18:03:49.132Z",
   "environment": "development",
   "host": "Nitro",
   "memory": {
      "rss": "118.64 MB",
      "heapTotal": "51.75 MB",
      "heapUsed": "25.35 MB",
      "external": "2.26 MB"
      }
   }

### Estrutura do Projeto ###

src/
├── modules/               # Módulos da aplicação
 │    ├── employees/        # CRUD de empregados
 │    ├── document-types/   # CRUD de tipos de documentos
 │    ├── requirements/     # CRUD de requisitos
 │    └── documents/        # CRUD de documentos
 ├── prisma.service.ts      # Serviço de acesso ao banco
 ├── app.module.ts          # Módulo principal
 └── app.controller.ts      # Endpoint de health check

### Testes ###

   (Ainda não implementado) — Em produção, recomenda-se:

    Testes unitários (jest)

    Testes end-to-end (supertest)

### Licença ###

Este projeto está sob a licença MIT. Sinta-se livre para usar e modificar.