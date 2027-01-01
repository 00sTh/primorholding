# Primor Holding

Site da **PRIMOR PARTNERSHIP HOLDING LTDA** (CNPJ 59.120.382/0001-30): as empresas Prisma Point e L'OR Parfum, formulário de contato e um painel admin para ler as mensagens.

## Stack

Next.js 16, TypeScript, Tailwind CSS v4, Prisma 7 com PostgreSQL (Neon em produção, Docker em desenvolvimento), sessão do admin com JWT e bcrypt. Deploy na Vercel.

## Configuracao Local

### Pre-requisitos

- Node.js 20+ (recomendado via [nvm](https://github.com/nvm-sh/nvm))
- pnpm: `npm install -g pnpm`
- Docker Desktop (para o PostgreSQL local)

### Instalacao

```bash
# 1. Clone o repositorio
git clone https://github.com/00sTh/primorholding.git
cd primorholding

# 2. Instale as dependencias
pnpm install

# 3. Copie o arquivo de variaveis de ambiente
cp .env.example .env.local
# Preencha os valores em .env.local

# 4. Suba o banco de dados local
docker compose up -d

# 5. Aplique o schema ao banco
pnpm db:push

# 6. Popule com dados iniciais
pnpm db:seed

# 7. Inicie o servidor de desenvolvimento
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Variaveis de Ambiente

Os nomes e o uso de cada uma estão em `.env.example`.

## Deploy no Vercel

1. Importe o repositório e configure `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET` e `NEXT_PUBLIC_SITE_URL`.
2. Em um banco novo, rode `pnpm db:push`.
3. Crie o admin com `SEED_ADMIN_PASSWORD` definida no terminal: `pnpm db:seed`.

## Comandos Uteis

```bash
pnpm dev          # Servidor de desenvolvimento
pnpm build        # Build de producao
pnpm type-check   # Verificacao de tipos TypeScript
pnpm db:push      # Aplica schema ao banco
pnpm db:seed      # Popula banco com dados iniciais
pnpm db:studio    # Abre Prisma Studio (UI do banco)
```

## Licenca

Projeto proprietario — PRIMOR PARTNERSHIP HOLDING LTDA. Todos os direitos reservados.
