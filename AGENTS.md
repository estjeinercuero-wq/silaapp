# AGENTS.md

This document serves as an architectural overview and technical guide for developers and AI agents working on the SILA Logistics Command Center codebase.

## 🛡️ Project Overview

The **SILA Logistics Command Center** is a secure, high-density Web Portal designed for real-time validation of individual rations and supply traceability under the **Plan Hambre Cero**. It blends advanced UI aesthetics (military tactical style) with real-world functional traits: camera-based optical scanning, interactive software simulation for headless/VM environments, Postgres database integration, and live analytical visualizations.

### Technical Architecture Overview

```
                        ┌──────────────────────────────────────────────┐
                        │              React Web Frontend              │
                        │       (TanStack Router Route Component)      │
                        └──────────────┬────────────────┬──────────────┘
                                       │                │
            Scans List (Loader)        │                │ RPC / Server Function
            & Dynamic Updates          ▼                ▼ (saveScan, getScans)
                        ┌───────────────────────────────┐
                        │      TanStack Start Server    │
                        │        (Server Functions)     │
                        └───────────────┬───────────────┘
                                        │
                                        ▼ Drizzle ORM
                        ┌───────────────────────────────┐
                        │       Netlify Database        │
                        │      (Managed PostgreSQL)     │
                        └───────────────────────────────┘
```

## 📂 Core Directories & Key Files

- `/db/`
  - `schema.ts`: Holds the Postgres table definitions using **Drizzle ORM**. This is the single source of truth for the database schema.
  - `index.ts`: Initializes the Drizzle database client using the native `@netlify/database` adapter (`drizzle-orm/netlify-db`).
- `/netlify/database/migrations/`
  - Automatically generated SQL migrations (via `npx drizzle-kit generate`). Netlify automatically applies these on preview branches and production deploys.
- `/src/routes/`
  - `__root.tsx`: The root shell of the application setting global metadata, loading `styles.css`, and rendering the HTML skeleton.
  - `index.tsx`: The main route (`/`). Renders the header indicators, the tactical scanning reader component, the simulation panel, the scans history ledger, and Chart.js analytics.
- `/src/server/`
  - `scans.ts`: Declares RPC server functions (`getScans`, `saveScan`) that execute exclusively on the server, safely handling direct query compilation to Postgres.
- `/src/styles.css`
  - Configures Tailwind CSS imports and defines the dark tactical theme variables alongside custom keyframe animations for laser lines and pulse events.

## 🛢️ Database Schema & Storage

The database persists scan records in a table named `scans` with the following structure:

| Column | Type | Description |
|---|---|---|
| `id` | `serial` | Primary Key |
| `qr_data` | `text` | Raw payload decoded from the QR / barcode |
| `item_name` | `text` | Normalized name of the supply item (e.g. MRE Type A) |
| `batch_number` | `text` | Assigned blockchain block index (`BLOCK #SILA-XXXX`) |
| `location_gps` | `text` | Lat/Long coordinates of the receiving node (e.g. Tolemaida) |
| `verification_status` | `text` | Outcome status (`SUCCESS`, `PENDING`, etc.) |
| `biometric_status` | `text` | User identity matching verification status |
| `blockchain_hash` | `text` | Unique generated 16-character hex hash |
| `created_at` | `timestamp`| Record generation timestamp (defaults to `now()`) |

## ⚙️ Development & Operational Conventions

### 1. SSR & Hydration Safety with Client-Only Libraries
The library `html5-qrcode` utilizes browser-specific Web APIs (like `navigator.mediaDevices` and `MediaStream`). Importing this module at the top-level during SSR will crash the build.
- **Rule**: `html5-qrcode` must be loaded dynamically inside a client-side `useEffect` hook to prevent pre-rendering failures.
- **Example Pattern**:
  ```typescript
  useEffect(() => {
    import('html5-qrcode').then((module) => {
      setHtml5QrcodeClass(module.Html5Qrcode);
    });
  }, []);
  ```

### 2. Relative Imports for ES Modules
When importing local TypeScript files, always include the explicit `.js` suffix (e.g. `import { getScans } from '../server/scans.js'`). This ensures complete compatibility with Node.js ESM standards.

### 3. Progressive Graceful Fallbacks
Always wrap server-side DB operations inside `try-catch` blocks and design the UI to support local memory states if the network is disconnected or the database is currently provisioning. This creates an extremely resilient offline-first application model.

### 4. Chart.js Custom Theme Configurations
When plotting Chart.js metrics, avoid using default options that clash with dark themes. Override grid colors and text ticks to use `#334155` and `#94a3b8` respectively to ensure absolute visual harmony.
