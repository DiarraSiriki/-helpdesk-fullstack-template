# Helpdesk Fullstack Template

Monorepo Bun pour l’API NestJS, le web React et l’application mobile Expo.
Le dossier `packages/types` accueillera les contrats TypeScript réellement
partagés après validation du modèle métier.

## Démarrage local

```bash
bun install
cp .env.example .env
# Renseigner une valeur locale unique pour POSTGRES_PASSWORD dans .env
docker compose up -d postgres
bun run dev:api
```

Dans un second terminal, `bun run dev:web` démarre le site; `bun run dev:mobile`
démarre Expo. L’API utilise le port `4000`, le web le port `5173`, et le point
de santé de l’API est disponible sur `/health`. PostgreSQL n’est publié que
sur l’interface locale (`127.0.0.1`).

## Vérifications

```bash
bun run check
bun run check:biome
bun run --filter @helpdesk-template/api test
bun run --filter @helpdesk-template/web test
```

Les fichiers `.env.example` sont des modèles locaux; ne pas y mettre de secrets
réels. Aucun écran métier ni schéma de données n’est figé dans ce template.
