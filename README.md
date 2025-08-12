Teste técnico INMETA – API de Gerenciamento de Documentação de Colaboradores

Este projeto é uma API RESTful desenvolvida em Node.js + TypeScript para gerenciar o fluxo de documentação obrigatória de colaboradores, permitindo cadastro, vinculação de documentos, envio e acompanhamento do status.
Funcionalidades Implementadas

    Cadastro e atualização de colaboradores

    Cadastro de tipos de documentos

    Vinculação e desvinculação de múltiplos tipos de documentos

    Envio de documento vinculado a colaborador e tipo específico

    Consulta de status de documentos (enviados e pendentes)

    Listagem de documentos pendentes de todos os colaboradores (com paginação e filtros)

Tecnologias Utilizadas

    Node.js + TypeScript

    Express para criação da API

    Prisma ORM para comunicação com o banco de dados

    SQLite como banco padrão (pode ser trocado por outro relacional)

    Jest para testes automatizados

    ESLint e Prettier para padronização

Instalação e Execução

   Clonar o repositório

    git clone https://github.com/leandroOliveiraP/inmeta-backend.git
    cd inmeta-backend

Instalar dependências
     
      npm install

Configurar variáveis de ambiente
  
   Criar um arquivo .env:

    DATABASE_URL="file:./dev.db"
    PORT=3000

  Criar banco e rodar migrations

    npx prisma migrate dev

   Rodar a API

    npm run dev

A API ficará disponível em:

    http://localhost:3000

Endpoints e Exemplos
   1. Cadastrar colaborador

    POST /employees
     {
      "name": "João Silva",
      "document": "12345678900",
      "hiredAt": "2025-08-01"
    }

   Resposta:

    {
     "id": 1,
     "name": "João Silva",
     "document": "12345678900",
     "hiredAt": "2025-08-01"
    }

2. Cadastrar tipo de documento

       POST /document-types

        {
        "name": "CPF"
       }

  Resposta:

    {
      "id": 1,
      "name": "CPF"
    }

3. Vincular documentos a colaborador

       POST /employees/1/documents/link
       
       {
         "documentTypeIds": [1, 2]
       }

Resposta:

    {
      "message": "Documentos vinculados com sucesso."
    }

4. Enviar documento

       POST /employees/1/documents/1
       
       {
         "name": "CPF - João.pdf",
         "status": "sent"
       }

 Resposta:
          {
          "id": 10,
           "name": "CPF - João.pdf",
           "status": "sent",
           "employeeId": 1,
           "documentTypeId": 1
            }
              
6. Consultar status da documentação

       GET /employees/1/documents/status
       Resposta:
       
       {
         "employeeId": 1,
         "name": "João Silva",
         "sent": [
           { "id": 10, "type": "CPF" }
         ],
         "pending": [
           { "type": "Carteira de Trabalho" }
         ]
       }

7. Listar pendências com filtros e paginação

       GET /documents/pendings?page=1&limit=10&employeeId=1&typeId=2
       Resposta:
       {
          "page": 1,
          "total": 1,
          "data": [
           {
              "employeeId": 1,
              "employeeName": "João Silva",
              "type": "Carteira de Trabalho"
            }
          ]
        }

Tratamento de Erros:
   Ainda em produção



Observações

    Desenvolvido como parte do Teste Técnico – Back-End Pleno para a INMETA
