# 02. System Architecture & Codebase Standards

## 1. Arsitektur Berlapis (Layered / Clean Architecture)

Project ini memisahkan tanggung jawab kode ke dalam 4 lapisan utama di bawah `src/lib/server/` dan `src/routes/`:

```text
src/routes/ (Presentation & HTTP)
   │  Memanggil UseCase / Repository melalui container.ts
   ▼
src/lib/server/application/ (Use Cases)
   │  Orkestrasi logika bisnis & validasi input
   ▼
src/lib/server/domain/ (Entities, Repository Interfaces, Errors, Validators)
   │  Kontrak murni tanpa ketergantungan framework/database
   ▲
src/lib/server/db/ (Infrastructure: Drizzle ORM, PostgreSQL, Better Auth)
      Implementasi konkret dari Repository Interfaces
```

## 2. Struktur Folder Utama

```text
src/
├── hooks.server.ts                 # Middleware Better Auth session
├── lib/
│   ├── auth-client.ts              # Client-side auth helper
│   ├── components/
│   │   ├── ui/                     # Komponen dasar shadcn-svelte
│   │   ├── auth/                   # AuthCard, GoogleButton
│   │   └── goal/                   # GoalCard, GoalStats, GoalKanbanBoard, Dialogs
│   └── server/
│       ├── container.ts            # Dependency Injection container
│       ├── auth.ts                 # Konfigurasi Better Auth
│       ├── domain/                 # Entity, Repository interface, Validator, Errors
│       ├── application/            # UseCase (auth, goal)
│       └── db/
│           ├── index.ts            # Koneksi Drizzle + PostgreSQL
│           ├── schema.ts           # Export gabungan schema
│           ├── auth.schema.ts      # Tabel Better Auth
│           ├── goals.schema.ts     # Tabel domain Goals Tracker
│           └── repositories/       # Implementasi Drizzle (*repository.impl.ts)
└── routes/
    ├── +page.svelte                # Landing Page
    ├── (auth)/                     # /login, /register
    └── (app)/                      # /dashboard, /goals/[id] (protected)
```

## 3. Standar Kode & Import

- **Subpath Imports (`#lib/*`)**: Project menggunakan mapping `"#lib/*": "./src/lib/*"` di `package.json` agar konsisten di SvelteKit, TypeScript, Vitest, dan Bun.
- **Boundary Enforcement**: Aturan ESLint menjaga agar layer `domain`, `application`, dan `db` tidak mengimpor modul framework (`$app/*`).
- **Server-Only Protection**: Kode di `src/lib/server/` hanya boleh diimpor oleh file server (`+page.server.ts`, `+layout.server.ts`, `hooks.server.ts`).
