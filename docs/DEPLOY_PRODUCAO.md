# Deploy em produção

## O que funciona hoje vs o que falta

| Funcionalidade | Status | Em produção |
|----------------|--------|-------------|
| Landing (`/`), links, navegação | OK | Funciona |
| Dashboard (`/dashboard`) e módulos | OK (placeholders) | Funciona |
| Middleware de autenticação | OK | Funciona |
| Login / Cadastro | OK (Supabase Auth) | Funciona |
| Logout | OK | Funciona |
| CRUD dos módulos (Oração, Crises, etc.) | Placeholder | Não funciona |
| Supabase (tabelas, RLS) | OK | Funciona |
| Stripe webhooks | Stub | Precisa configurar |

**Resumo:** Login e cadastro funcionam em produção. O fluxo de confirmação por e-mail usa `/auth/callback` (já coberto por `/**` nas Redirect URLs do Supabase).

---

## Como rodar em produção

### Opção 1: Vercel (recomendado para Next.js)

1. **Crie conta** em [vercel.com](https://vercel.com) e conecte o repositório Git.

2. **Variáveis de ambiente** no painel da Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL` — Project URL do Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — anon key do Supabase
   - `STRIPE_SECRET_KEY` — (opcional, para webhooks)
   - `STRIPE_WEBHOOK_SECRET` — (opcional, para webhooks)

3. **Deploy:** a Vercel faz o build e o deploy a cada push na branch principal.

4. **Supabase — URLs de produção:**
   - Authentication → URL Configuration
   - Site URL: `https://seu-dominio.vercel.app`
   - Redirect URLs: `https://seu-dominio.vercel.app/**` (inclui `/auth/callback` para confirmação de e-mail)

---

### Opção 2: Build local + servidor próprio

```bash
# Build de produção
npm run build

# Iniciar servidor (porta 3000 por padrão)
npm run start
```

Para rodar em outra porta:
```bash
PORT=3001 npm run start
```

No Windows (PowerShell):
```powershell
$env:PORT=3001; npm run start
```

---

### Opção 3: Docker

Crie um `Dockerfile` na raiz:

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

Para usar `standalone`, adicione em `next.config.js`:
```js
module.exports = {
  output: 'standalone',
  // ... resto da config
};
```

---

## Checklist antes de produção

- [ ] Variáveis de ambiente configuradas no host (Vercel, Railway, etc.)
- [ ] Supabase: Site URL e Redirect URLs apontando para o domínio de produção
- [ ] Stripe (se usar): webhook URL apontando para `https://seu-dominio.com/api/webhooks/stripe`
- [ ] HTTPS habilitado (Vercel e similares já fornecem)

---

## Testar build localmente

Antes de fazer deploy, teste o build:

```bash
npm run build
npm run start
```

Acesse `http://localhost:3000`. Se funcionar, o deploy tende a funcionar também.
