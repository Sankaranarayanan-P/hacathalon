# Hacathalon Client

Modern React + TypeScript + Vite + Tailwind + React Query starter.

## Scripts

- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview production build
- `npm run lint` – run ESLint

## Folder Structure
```
client/
  src/
    app/        # Root App component, global providers
    components/ # Reusable presentational components
    features/   # Feature-oriented modules (each with components, hooks, etc.)
    hooks/      # Reusable hooks
    lib/        # Low-level utilities (api clients, config)
    pages/      # Route-level pages
    providers/  # Context providers (if separated)
    routes/     # Router config
    services/   # API/domain service functions
    styles/     # Global and design system styles
    types/      # Global TypeScript types
    utils/      # Generic utility functions
```

## Tailwind
Global styles in `src/styles/globals.css`.

## Extending
Add features under `src/features/<featureName>` with its own sub-structure (components, hooks, services) to keep things modular.
