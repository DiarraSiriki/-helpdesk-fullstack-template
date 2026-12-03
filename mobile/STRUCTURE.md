# Structure du mobile

Le starter reprend les principes des projets web et API : TypeScript strict,
organisation par responsabilité, modules métier isolés et séparation claire
entre transport, session et interface. Les routes sont gérées par Expo Router.

## Arborescence actuelle

```text
mobile/
├── src/
│   └── app/
│       ├── _layout.tsx    Navigation racine
│       └── index.tsx      Écran provisoire du starter
├── app.json               Identité Expo, schéma et plugins
├── eslint.config.js       Règles Expo/React Native
├── package.json           Scripts et dépendances Bun
└── tsconfig.json          TypeScript strict et alias @/*
```

## Organisation prévue pour les fonctionnalités

```text
src/
├── api/                   Client HTTP, endpoints, types et clés de cache
├── app/                   Routes et layouts Expo Router
├── auth/                  Client Better Auth et état de session
├── components/            Composants natifs partagés
├── features/              Écrans et logique organisés par domaine
├── lib/                   Configuration, validation et utilitaires
└── providers/             Providers transverses de l’application
```

Les nouveaux écrans restent dans `app/`; les composants et la logique métier
ne doivent pas y être placés. Les contrôles de rôle côté mobile améliorent
l’expérience, mais ne remplacent jamais les autorisations du backend.
