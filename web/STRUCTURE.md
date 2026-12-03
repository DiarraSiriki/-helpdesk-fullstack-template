# Structure du frontend web

React, TypeScript strict, Vite, Tailwind CSS v4 et DaisyUI. La structure reprend
le starter web fourni, sans importer ses écrans ou son domaine scolaire.

```text
web/src/
├── api/          Client HTTP, erreurs, types et clés de cache
├── auth/         Session et protections de routes à venir
├── components/   Composants partagés
├── features/     Modules métier organisés par domaine
├── lib/          Environnement et utilitaires
├── pages/        Écrans routés
├── providers/    Providers transverses
├── test/         Configuration des tests
├── App.tsx       Écran provisoire du starter
├── main.tsx      Point d’entrée et providers
└── router.tsx    Arbre de routes
```

Le client réseau centralise l’URL, les erreurs HTTP et les cookies Better Auth;
les endpoints et leurs types seront ajoutés lorsque le contrat de l’API sera
validé. Les contrôles de rôle côté web ne remplacent pas ceux du backend.
