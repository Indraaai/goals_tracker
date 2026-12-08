# 03. Database Schema Design

Database menggunakan **PostgreSQL** dengan **Drizzle ORM** (`src/lib/server/db/goals.schema.ts` & `auth.schema.ts`).

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    user ||--o{ goal : owns
    user ||--o{ reminder : owns
    goal ||--o{ milestone : has
    goal ||--o{ goal_log : tracks
    goal ||--o{ reminder : triggers
    milestone ||--o{ step : contains

    goal {
        uuid id PK
        text user_id FK
        text title
        text description
        text category
        text motivation
        date target_date
        enum status "active | completed | archived | cancelled"
        timestamp created_at
        timestamp updated_at
    }

    milestone {
        uuid id PK
        uuid goal_id FK
        text title
        date due_date
        integer sort_order
        timestamp created_at
    }

    step {
        uuid id PK
        uuid milestone_id FK
        text title
        boolean is_done
        timestamp completed_at
        integer sort_order
        timestamp created_at
    }

    goal_log {
        uuid id PK
        uuid goal_id FK
        text note
        text obstacle
        text next_step
        timestamp created_at
    }

    reminder {
        uuid id PK
        text user_id FK
        uuid goal_id FK
        text channel
        text schedule
        boolean is_active
        timestamp created_at
    }
```

## 2. Ringkasan Tabel Utama

- **`goal`**: Menyimpan target utama pengguna beserta status (`active`, `completed`, `archived`, `cancelled`) dan `target_date`.
- **`milestone`**: Sub-target dari `goal` dengan `due_date` dan `sort_order`.
- **`step`**: Daftar aksi/checklist di dalam `milestone` (`is_done`, `completed_at`).
- **`goal_log`**: Catatan progres harian (`note`, `obstacle`, `next_step`).
- **`reminder`**: Pengaturan pengingat per target (`channel`, `schedule`, `is_active`).
