# Diário de Oração — Decisions and Learnings

## Project Goal

Build a Christian confessional multi-platform ecosystem: web-first PWA, Capacitor-wrapped for native distribution, subscription monetization via Stripe, no in-app ads.

## Architecture Decisions

| Date | Decision | Rationale | Alternatives Considered |
|------|----------|-----------|------------------------|
| 2025-02-23 | Strict zero-access for admin on private content | Confessional privacy; reduces insider threat | Break-glass; metadata-only |
| 2025-02-23 | Hybrid notification orchestration | Safari PWA push limits; offline resilience | Server-only; device-only |
| 2025-02-23 | Deny-by-default RLS | Constitutional rule; no accidental exposure | Allow-by-default |
| 2025-02-23 | Thread-based prayer model | Clear hierarchy; efficient queries | Adjacency list; closure table |
| 2025-02-23 | Fasting 4h–744h (31d) bounds | Product requirement | Unbounded |
| 2025-02-23 | Client-side PIN lock | No server round-trip; works offline | Server-validated |
| 2025-02-23 | Dashboard at /dashboard | Avoid route conflict with landing | Route group at / |

## Key Learnings

- 2025-02-23: tb_crisis_entries added for Module B (Crisis Inventory); longevity = resolved_at - created_at
- 2025-02-23: PostgreSQL trigger syntax: EXECUTE FUNCTION (modern); EXECUTE PROCEDURE (legacy)
- 2025-02-23: Supabase auth trigger on auth.users may require elevated privileges; fallback: app creates profile on first login

## Constraints & Rules to Remember

- [ ] RLS on every table; owner-scoped only
- [ ] No admin SELECT on: title, content, pattern_description, theological_justification
- [ ] Stripe webhook: verify signature; idempotency; return 200 quickly
- [ ] PIN lock on visibilitychange + Capacitor app resume
- [ ] Theological justification mandatory for prayer board nodes (min 10 chars)

## Questions for Boss/Team

- [ ] App Store/Play Store: does subscription-only require IAP?
- [ ] SOS devotional content: static, user-curated, or external API?

## Mistakes to Avoid

- Do not skip RLS policy testing; misconfiguration locks users out
- Do not store PIN plaintext; use Web Crypto or bcrypt hash
- Do not process Stripe webhooks synchronously for heavy work; use queue
