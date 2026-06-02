# 🎮 Games API

API REST para gerenciar uma biblioteca pessoal de jogos e avaliações, com banco de dados PostgreSQL.

---

## Configuração

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar o banco
Crie um arquivo `.env` na raiz do projeto (baseado no `.env.example`):

```env
DATABASE_URL=postgresql://usuario:senha@localhost:5432/games_api
PORT=3000
```

### 3. Rodar
```bash
npm start      # produção
npm run dev    # desenvolvimento com hot-reload
```

A API cria a tabela `jogos` automaticamente e insere 2 registros iniciais se o banco estiver vazio.

---

## Endpoints

| Método   | Rota          | Status de sucesso |
|----------|---------------|-------------------|
| POST     | /login        | 200               |
| GET      | /jogos        | 200               |
| GET      | /jogos/:id    | 200               |
| POST     | /jogos        | 201               |
| PUT      | /jogos/:id    | 200               |
| DELETE   | /jogos/:id    | 204 (sem corpo)   |

### POST /login
```json
// Request
{ "email": "usuario@esoft.com", "password": "Abc123" }

// Response 200
{ "token": "550e8400-e29b-41d4-a716-446655440000" }
```

### GET /jogos — Response 200
```json
[
  { "id": 1, "nome": "The Legend of Zelda", "tipo": "Aventura", "nota": 10, "review": "Um clássico absoluto." },
  { "id": 2, "nome": "FIFA 23", "tipo": "Esporte", "nota": 7, "review": "Bom para jogar com amigos." }
]
```

### POST /jogos
```json
// Request
{ "nome": "Elden Ring", "tipo": "RPG", "nota": 9, "review": "Desafiador e visualmente impecável." }

// Response 201
{ "id": 3, "nome": "Elden Ring", "tipo": "RPG", "nota": 9, "review": "Desafiador e visualmente impecável." }
```

### PUT /jogos/:id — todos os campos obrigatórios
```json
// Request
{ "nome": "Elden Ring", "tipo": "Action RPG", "nota": 10, "review": "Obra-prima." }

// Response 200
{ "id": 3, "nome": "Elden Ring", "tipo": "Action RPG", "nota": 10, "review": "Obra-prima." }
```

### DELETE /jogos/:id — Response 204 sem corpo

---

## Deploy gratuito (Render.com) — recomendado

1. Crie conta em [render.com](https://render.com)
2. **New → PostgreSQL** → crie o banco, copie a *Internal Database URL*
3. **New → Web Service** → conecte seu repositório GitHub
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Em **Environment Variables**, adicione:
   - `DATABASE_URL` = URL copiada no passo 2
6. Deploy! A API já cria a tabela sozinha na primeira execução.

---

## Estrutura do projeto

```
games-api/
├── src/
│   ├── index.js   ← rotas e servidor Express
│   └── db.js      ← pool PostgreSQL + inicialização da tabela
├── .env.example
├── .gitignore
└── package.json
```
# crud-jogos
