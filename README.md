# Diário de Oração

Ecossistema multiplataforma voltado ao público espiritualizado e confessional cristão. Web-first PWA com Capacitor.js para distribuição nativa (App Store, Play Store).

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React Server Components, TypeScript
- **UI:** Tailwind CSS, shadcn/ui
- **Backend:** Supabase (PostgreSQL, Auth)
- **Integrações:** Stripe (webhooks), Firebase Cloud Messaging (stubs)

## Estrutura

- `app/` — Rotas Next.js (landing, auth, dashboard)
- `components/` — Componentes React (layout, auth, módulos)
- `lib/` — Supabase client, Stripe, utilitários
- `hooks/` — usePinLock, useVisibilityChange
- `supabase/migrations/` — SQL schema, RLS, índices
- `docs/ARCHITECTURE_FOUNDATION.xml` — Especificação completa da arquitetura

## Setup

Guia completo: [docs/PASSO_A_PASSO_INICIO.md](docs/PASSO_A_PASSO_INICIO.md)

Resumo:
1. `npm install`
2. Copie `.env.example` para `.env` e preencha as variáveis
3. Configure o projeto Supabase e execute as migrations
4. `npm run dev`

## Módulos

- **Timeline de Oração** — Petições matriciais e sub-eventos
- **Inventário de Crises** — Dúvidas teológicas com tracking de longevidade
- **Rastreador de Jejum** — Cronômetros progressivos (4h–31d)
- **Gestão de Tentações** — Catálogo de gatilhos e botões SOS
- **Quadro de Oração** — Layout masonry com justificativa teológica

## Deploy em produção

Guia completo: [docs/DEPLOY_PRODUCAO.md](docs/DEPLOY_PRODUCAO.md)

Resumo: `npm run build` + `npm run start`, ou use Vercel conectando o repositório.

## Segurança

- RLS em todas as tabelas; owner-only access
- PIN lock no retorno do app (visibilitychange)
- Nenhum admin pode ler conteúdo sensível do usuário
