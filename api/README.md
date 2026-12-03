# Helpdesk API

API NestJS en TypeScript strict, structurée en modules et exécutée dans le
workspace Bun. Les routes et règles métier seront ajoutées après validation du
cadrage.

## Démarrage

Depuis la racine du monorepo :

```bash
bun install
docker compose up -d postgres
bun run dev:api
```

Le serveur écoute sur le port `4000`; `GET /health` vérifie le démarrage et
Swagger est disponible sur `/api/v1/docs` en développement. Les variables de
développement sont documentées dans `.env.example`.

Le schéma Prisma et l’authentification Better Auth ne sont pas encore reliés :
ils seront configurés avec le modèle métier validé.
