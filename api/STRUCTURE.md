# Structure de l’API

L’organisation reprend le starter NestJS fourni : un module par domaine,
configuration validée au démarrage, tests Vitest et configuration Biome
commune à la racine.

```text
api/src/
├── auth/       Better Auth (à relier au schéma validé)
├── common/     Filtres, guards et pipes partagés
├── modules/    Modules NestJS par domaine
├── prisma/     Client et service Prisma (à initialiser avec le MCD)
├── app.module.ts
├── env.ts      Validation des variables avec Zod
└── main.ts     CORS, sécurité, préfixe et Swagger
```

Les dossiers métier et le schéma de base seront créés après validation des
cas d’utilisation et du MCD; aucun modèle scolaire du starter n’est repris.
