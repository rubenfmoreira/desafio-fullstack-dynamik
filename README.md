🚀 Desafio Fullstack Dynamik

Aplicação fullstack para registo e gestão de desenvolvedores, desenvolvida no âmbito do desafio técnico da Dynamik.

O projeto inclui:

- API REST (Node.js + Express + TypeScript + Prisma + PostgreSQL)
- Frontend em React (Vite + TypeScript)
- Testes unitários (Jest + Supertest)
- Testes end-to-end (Cypress)
- Base de dados PostgreSQL em Docker

📖 Visão Geral

🧱 Stack Tecnológica

Backend
- Node.js v18+
- Express v5
- TypeScript v5
- Prisma ORM v6
- PostgreSQL v15 (via Docker)
- Jest v29
- Supertest v6

Frontend
- React v18
- TypeScript v5
- Vite v7
- Cypress v13

DevOps
- Docker
- Docker Compose

O sistema permite:

- Criar desenvolvedores;
- Listar desenvolvedores;
- Pesquisar desenvolvedores;
- Consultar detalhe por ID;
- Eliminar desenvolvedores.

Todos os endpoints, validações e códigos de estado seguem rigorosamente as especificações do desafio.

🧠 Decisões Técnicas

TypeScript:
Escolhido para garantir tipagem forte, maior robustez e melhor manutenção do código.

Prisma:
Queries tipadas
Sistema de migrações simples e seguro
Melhor experiência de desenvolvimento

Separação por Camadas:

O backend foi estruturado com:
Controllers (lógica HTTP)
Services (lógica de negócio)
Prisma (acesso a dados)

Esta separação melhora a organização e facilita manutenção e testes.

Docker:
Permite um ambiente de base de dados consistente e facilmente replicável.

Cypress:
Implementado para validar fluxos reais do utilizador:
- Criação;
- Validação de duplicados;
- Pesquisa;
- Eliminação;
- Validações no frontend.

📁 Estrutura do Projeto
Desafio/
│
├── dynamik-devs-api/   # Backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── lib/
│   │   ├── types/
│   │   └── tests/
│   └── prisma/
│   
├── frontend/           # Frontend React
│   ├── src/
│   │   ├── components/
│   │   ├── api/
│   │   └── types/
│   └── cypress/
│
└── docker-compose.yml
└── README.md

🚀 Como Executar o Projeto

🚀 Executar com Docker (Recomendado)

Na raiz do projeto:

docker compose up --build

Backend: http://localhost:3000  
Frontend: http://localhost:5173

Manualmente:

1️⃣ Clonar o repositório

git clone <url-do-repositório>
cd Desafio

2️⃣ Iniciar serviços com Docker (PostgreSQL)

Na raiz do projeto:
docker compose up -d

3️⃣ Backend

cd dynamik-devs-api
npm install
npx prisma migrate deploy
npm run dev

Servidor disponível em:
http://localhost:3000

4️⃣ Frontend

Abrir novo terminal:

cd frontend
npm install
npm run dev

Aplicação disponível em:
http://localhost:5173

🧪 Testes

Testes Unitários (Backend)
cd dynamik-devs-api
npm test

Incluem:
- Criação de developer;
- Validação de nickname duplicado;
- Listagem;
- Pesquisa;
- 404 para ID inexistente.

Testes End-to-End (Frontend)
cd frontend
npx cypress open

Fluxos cobertos:
- Criação com sucesso (201);
- Bloqueio de nickname duplicado (422);
- Validação de nome inválido;
- Pesquisa;
- Eliminação (204)

📌 Endpoints Implementados

POST /devs

Criação de developer
Retorna:
201 Created
Header Location: /devs/:id

GET /devs

Lista até 20 registos
Inclui header:
X-Total-Count

GET /devs/:id

Retorna developer por ID
200 se existir
404 se não existir

GET /devs?terms=texto
Pesquisa por:
- nickname;
- name;
- stack.

DELETE /devs/:id

Elimina developer
204 No Content

✅ Regras de Validação

nickname: obrigatório, único, máx. 32 caracteres, não pode ser apenas números
name: obrigatório, máx. 100 caracteres, não pode conter números
birth_date: obrigatório, formato YYYY-MM-DD
stack: opcional, array de strings, máx. 32 caracteres por elemento

📊 Cobertura de Funcionalidades

✔ Criação com validação robusta  
✔ Prevenção de duplicados  
✔ Pesquisa case-insensitive  
✔ Header X-Total-Count  
✔ Eliminação com confirmação no frontend  
✔ Testes unitários  
✔ Testes E2E  
✔ Dockerização completa 

🔮 Melhorias Futuras

Paginação real
Autenticação
Deploy público
Cache para pesquisa
CI/CD com GitHub Actions

🖥️ Interface

![App Screenshot](frontend/public/screenshot.png)

💬 Considerações Finais

Este projeto foi desenvolvido com foco em:

- Organização;
- Clareza estrutural;
- Separação de responsabilidades;
- Validações robustas;
- Cobertura de testes;
- Experiência de utilizador simples e funcional.

Reflete também o meu processo de evolução técnica enquanto desenvolvedor fullstack em aprendizagem ativa, com forte atenção a boas práticas e qualidade de código.

👤 Autor

Ruben Moreira
Aveiro, Portugal
Desenvolvedor Fullstack Junior (em evolução contínua!)

Nota pessoal:

O desenvolvimento deste projeto foi feito de forma incremental, com foco em aprendizagem contínua e melhoria progressiva da solução.
A abordagem seguiu as seguintes fases:
- Implementação inicial da API com validações e estrutura organizada;
- Integração com PostgreSQL utilizando Prisma;
- Criação de testes unitários no backend para garantir robustez;
- Containerização da base de dados com Docker;
- Desenvolvimento do frontend em React com foco em simplicidade e clareza;
- Implementação de testes end-to-end com Cypress para validar fluxos reais de utilizador;
- Melhoria progressiva da UX/UI;
- Refatorações para maior organização e separação de responsabilidades.

Este processo permitiu consolidar conceitos como:
- Estruturação de projetos fullstack;
- Validação de dados no backend;
- Testes automatizados;
- Comunicação entre frontend e backend;
- Organização de código segundo boas práticas.

O resultado final reflete não apenas o cumprimento dos requisitos, mas também a preocupação com qualidade, clareza e evolução técnica ao longo do desenvolvimento.