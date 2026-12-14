# Alpha Print 3D — Catálogo e painel administrativo

Projeto React + Vite com catálogo público e painel administrativo integrado ao Supabase.

## Rodar localmente

```bash
npm install
cp .env.example .env
# Preencha VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no .env
npm run dev
```

No Windows, copie `.env.example` e renomeie a cópia para `.env`.

- Catálogo: `/`
- Painel: `/admin`

Leia `CONFIGURACAO-SUPABASE.md` e execute `supabase-schema.sql` no SQL Editor do Supabase antes de usar o painel.
