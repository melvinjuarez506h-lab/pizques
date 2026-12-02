# Pizqué · Local Taste

React / Express / tRPC / Drizzle starter, adapted from the Sandbox web-db-user template.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

## Política general de imágenes

Todas las imágenes usadas por páginas, documentos o entregables deben acompañar al archivo final. Los assets públicos se guardan en `client/public/assets/`, se referencian con rutas relativas y se copian automáticamente a `dist/public/assets/` durante el build. No se deben dejar URLs temporales o firmadas como dependencia final de una descarga. La guía completa está en `ASSET_POLICY.md`.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.
