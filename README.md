# SILA Logistics Command Center 🛡️

A tactical, high-fidelity real-time supply chain traceability and individual ration validation portal developed for the **SILA Secure System** (Plan Nacional de Trazabilidad Alimentaria Hambre Cero).

This application allows tactical operators to scan supply QR codes or simulate ration deliveries, verifying them through an algorithmic 4-factor check (Biometric Verification, GPS Node Confirmation, Blockchain Block Generation, and Cloud Ledger Persistence) using Netlify's managed serverless primitives.

## 🚀 Key Features

- **Tactical Optical Scanner**: Integrated device camera scanner (using `html5-qrcode` library) designed to scan physical supply barcodes and QR codes.
- **SILA Supply Simulator**: Interactive simulated supply depot featuring MRE rations, medical kits, and cold-chain vaccine batches to test complete transactions without camera hardware.
- **Persistent Postgres Ledger**: Powered by **Netlify Database (Postgres)** with **Drizzle ORM** to log scanned codes and maintain an immutable historical trace of supply events.
- **4-Factor Algorithmic Console**: Realistic status console displaying biometric authorization, GPS lock-ons, block indexing, and database handshakes.
- **Traceability Analytics**: Real-time dark-themed Chart.js dashboards plotting distribution throughput by military/distribution base, security check efficiency, and transaction flow metrics.

## 🛠️ Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/router/v1/docs/start/overview) (React 19, Vite 7)
- **Database**: [Netlify Database](https://docs.netlify.com/platform/database/) (Managed Serverless Postgres)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **QR Engine**: [html5-qrcode](https://github.com/mebjas/html5-qrcode)
- **Styling**: Tailwind CSS v4 (Custom Tactical Dark theme)
- **Graphics**: Chart.js & `react-chartjs-2`
- **Icons**: Lucide React

## 📦 Project Structure

```
├── db
│   ├── index.ts        # Drizzle ORM client initialization
│   └── schema.ts       # Database schema (scans table)
├── netlify
│   └── database
│       └── migrations  # Auto-generated SQL migrations
├── src
│   ├── routes
│   │   ├── __root.tsx  # Root Layout and HTML head metadata
│   │   └── index.tsx   # SILA Command Center Dashboard & Scanner UI
│   ├── server
│   │   └── scans.ts    # Server Functions (getScans, saveScan) with DB operations
│   └── styles.css      # Tailwind imports & custom tactical CSS keyframes
├── drizzle.config.ts   # Drizzle configuration
└── netlify.toml        # Netlify deployment configuration
```

## 🛠️ Local Development

To run the application locally with Netlify's full suite of emulated features (functions, databases, and assets):

1. **Start the local dev server**:
   ```bash
   npx netlify dev --port 8889
   ```
2. **Database Migrations**:
   Netlify automatically applies database migrations during builds and deploys. If you modify `db/schema.ts`, you can generate migrations locally with:
   ```bash
   npx drizzle-kit generate
   ```

---
*Developed as a secure supply chain solution under the 2026 SILA Secure System guidelines.*
