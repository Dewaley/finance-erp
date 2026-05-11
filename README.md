# Synergy ERP Demo Frontend

Backend-free ERP demo built with Next.js App Router and TypeScript, using centralized mock state and route-level modules.

## Implemented
- Dashboard and all required module routes
- App shell with sidebar and topbar hub/role switching
- Demo test page with global loading/error/empty toggles and reset
- Naira-oriented sample metrics and module placeholder tables

## Architecture
- `app/*`: route pages
- `lib/store.ts`: client-side demo state provider (role/hub/mock toggles)
- `lib/module-page.tsx`: shared module renderer for consistent states
- `lib/mock.ts`: routes, hubs, seed metrics

## Replacing with real APIs later
1. Replace `lib/store.ts` with Redux Toolkit store provider.
2. Add RTK Query API slices in `lib/api/*` and migrate data reads from `lib/mock.ts`.
3. Keep page/components unchanged and swap data hooks.

## Commands
- `npm run dev`
- `npm run build`
- `npm run typecheck`
