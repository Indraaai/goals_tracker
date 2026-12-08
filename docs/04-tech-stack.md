# 04. Tech Stack & Tooling

## Frontend & UI

- **SvelteKit & Svelte 5 (Runes)**: Routing, SSR, Form Actions (`use:enhance`), dan reaktivitas modern (`$state`, `$derived`).
- **Tailwind CSS v4**: Utility-first styling dengan tema responsif mobile-first.
- **shadcn-svelte**: Komponen UI aksesibel (`Button`, `Card`, `Dialog`, `Badge`, `Input`, `Textarea`, `Alert`, `Separator`).
- **Lucide Icons (`@lucide/svelte`)**: Ikon vektor ringan dan konsisten.

## Backend, Auth & Database

- **PostgreSQL**: Relational database utama.
- **Drizzle ORM & Drizzle Kit**: Type-safe query builder dan manajemen migrasi schema.
- **Better Auth**: Autentikasi email/password, Google OAuth, dan manajemen sesi.
- **Zod**: Validasi skema input di layer domain & form actions.

## Developer Experience & Quality

- **Bun & Vite**: Runtime dan build tool cepat.
- **TypeScript (`svelte-check`)**: Pengecekan tipe statis end-to-end.
- **ESLint & Prettier**: Konsistensi format kode dan penjagaan arsitektur antar layer.
- **Vitest**: Unit testing.
