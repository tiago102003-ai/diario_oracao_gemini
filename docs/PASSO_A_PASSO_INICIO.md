# Passo a passo para iniciar o aplicativo

## Pré-requisitos

- **Node.js** 18+ instalado
- **npm** ou **pnpm**
- Conta no [Supabase](https://supabase.com) (gratuita)

---

## Passo 1: Instalar dependências

No terminal, na pasta do projeto:

```bash
npm install
```

---

## Passo 2: Configurar variáveis de ambiente

1. Copie o arquivo de exemplo:
   ```bash
   copy .env.example .env
   ```
   (No Linux/Mac: `cp .env.example .env`)

2. Abra `.env` e preencha:

   | Variável | Onde obter |
   |----------|------------|
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API → anon public |
   | `STRIPE_SECRET_KEY` | Stripe Dashboard (opcional para rodar localmente) |
   | `STRIPE_WEBHOOK_SECRET` | Stripe Webhooks (opcional para rodar localmente) |

   **Para rodar só o frontend:** deixe `STRIPE_*` vazios. O app inicia sem Stripe.

---

## Passo 3: Criar e configurar o projeto Supabase

1. Acesse [supabase.com](https://supabase.com) e crie um projeto.
2. Anote a **Project URL** e a **anon key** (Passo 2).
3. No Supabase, vá em **SQL Editor** e execute as migrations **na ordem abaixo**.

   **Importante:** o SQL Editor executa comandos SQL, não lê arquivos. Você precisa **abrir cada arquivo no seu computador, copiar todo o conteúdo** e **colar no editor** do Supabase. Não cole o caminho do arquivo.

   Para cada migration:
   1. Abra o arquivo no VS Code/Cursor (ex.: `supabase/migrations/20250223000001_initial_schema.sql`)
   2. Selecione todo o conteúdo (Ctrl+A)
   3. Copie (Ctrl+C)
   4. No Supabase SQL Editor, cole (Ctrl+V)
   5. Clique em **Run** (ou Ctrl+Enter)
   6. Aguarde a mensagem de sucesso antes de passar para a próxima

   Arquivos a executar, **nesta ordem**:
   - `supabase/migrations/20250223000001_initial_schema.sql`
   - `supabase/migrations/20250223000002_indexes.sql`
   - `supabase/migrations/20250223000003_rls_policies.sql`
   - `supabase/migrations/20250223000004_auth_trigger.sql`

   **Ou** use a CLI do Supabase (se instalada):
   ```bash
   supabase link --project-ref SEU_PROJECT_ID
   supabase db push
   ```

---

## Passo 4: Habilitar autenticação no Supabase

1. No Supabase: **Authentication** → **Providers**
2. Ative **Email** (ou **Google**, etc.)
3. Em **URL Configuration**, adicione:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/**`

---

## Passo 5: Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

O app estará em: **http://localhost:3000**

---

## Passo 6: Testar o fluxo

1. **Landing** (`/`) — links para Entrar, Cadastrar, Painel
2. **Login** (`/login`) — formulário com e-mail e senha (Supabase Auth)
3. **Cadastro** (`/register`) — formulário com nome, e-mail e senha; envia confirmação por e-mail
4. **Painel** (`/dashboard`) — módulos: Oração, Crises, Jejum, Tentações, Quadro, Configurações

**Sem Supabase configurado:** o middleware não bloqueia; você pode acessar `/dashboard` direto.

**Com Supabase configurado:** usuários não autenticados são redirecionados para `/login`. Após cadastro, confirme o e-mail pelo link enviado.

---

## Resumo rápido (já com .env preenchido)

```bash
npm install
npm run dev
```

Acesse: http://localhost:3000

---

## Problemas comuns

| Problema | Solução |
|----------|---------|
| Erro ao acessar `/dashboard` | Configure `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` no `.env` |
| "Module not found" | Rode `npm install` novamente |
| Porta 3000 em uso | Use `npm run dev -- -p 3001` para outra porta |
| Migrations falham | Execute cada SQL manualmente no Supabase SQL Editor |
| Erro "syntax error at or near supabase" | Você colou o **caminho do arquivo** em vez do **conteúdo SQL**. Abra o arquivo, copie todo o conteúdo e cole no editor |

---

## Próximos passos: produção

Para rodar em produção, veja [DEPLOY_PRODUCAO.md](DEPLOY_PRODUCAO.md).
