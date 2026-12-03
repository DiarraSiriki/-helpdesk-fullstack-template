# Helpdesk Mobile

Application mobile Expo / React Native en TypeScript. Le projet utilise Bun et
Expo Router; les parcours métier ne sont pas encore implémentés.

## Démarrage

```bash
bun install
bun run start
```

Commandes disponibles : `bun run android`, `bun run ios`, `bun run web`,
`bun run lint` et `bun run typecheck`.

## Conventions

- Les écrans et layouts Expo Router sont dans `src/app/`.
- Le code métier sera organisé par domaine dans `src/features/`.
- Les appels réseau, l’authentification, les composants partagés et les
  utilitaires restent séparés de la navigation.
- Le backend reste la source de vérité pour les rôles et les permissions.
- L’authentification native devra utiliser l’intégration Expo de Better Auth
  et un stockage sécurisé; le cookie de navigateur du front web n’est pas à
  réutiliser tel quel.

Le starter NestJS fourni ne configure pas encore le plugin Expo de Better Auth.
La connexion mobile nécessitera donc une validation et une modification
coordonnée du backend avant son implémentation.
