# Risk Management System - RS Advent Manado

Sistem Risk Management berbasis web untuk menganalisis dan mengelola risiko pada aset rumah sakit.

## 🎯 Fitur Utama

- **Asset Management** - Kelola aset Tangible & Intangible
- **Vulnerability Management** - Identifikasi kerentanan pada aset
- **Threat Management** - Kelola ancaman dinamis
- **Control Management** - Kelola kontrol keamanan (Preventive, Detective, Corrective)
- **3 Matrix Analysis**:
  - Matrix 1: Asset × Vulnerability → Impact
  - Matrix 2: Vulnerability × Threat → Risk
  - Matrix 3: Threat × Control → Control Value
- **Dashboard & Analytics** - Visualisasi data dan Top 3 Threats
- **Login System** - Autentikasi pengguna
- **Database Integration** - Supabase PostgreSQL (optional)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended) atau npm

### Installation

```bash
# Clone repository
git clone <repository-url>
cd <project-folder>

# Install dependencies
pnpm install

# Run development server
pnpm run dev
```

Buka browser di `http://localhost:5173`

### Login Credentials (Demo)
- **Admin**: `admin` / `admin123`
- **RS Advent**: `rsadvent` / `manado2024`

## 📊 Database Setup (Optional)

Sistem saat ini menggunakan **localStorage** untuk demo. Untuk integrasi dengan **Supabase**:

👉 **Baca panduan lengkap di: [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)**

### Quick Setup:
1. Buat project di https://supabase.com
2. Run SQL schema: `supabase-schema.sql`
3. Copy kredensial ke file `.env`
4. Uncomment Supabase code di `App.tsx`

## 🏗️ Struktur Project

```
src/
├── app/
│   ├── App.tsx              # Main app component
│   └── components/          # React components
│       ├── Sidebar.tsx
│       ├── Login.tsx
│       ├── Dashboard.tsx
│       ├── AssetManagement.tsx
│       ├── VulnerabilityManagement.tsx
│       ├── ThreatManagement.tsx
│       ├── ControlManagement.tsx
│       ├── Matrix1.tsx
│       ├── Matrix2.tsx
│       ├── Matrix3.tsx
│       └── HasilAnalisis.tsx
├── lib/
│   └── supabase.ts          # Supabase client config
├── services/
│   └── dataService.ts       # Database operations
├── hooks/
│   └── useSupabaseData.ts   # Custom React hook
└── styles/
    └── theme.css
```

## 📚 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Build Tool**: Vite
- **Package Manager**: pnpm

## 🎓 Dokumentasi

- **Setup Supabase**: [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
- **Database Schema**: [supabase-schema.sql](./supabase-schema.sql)
- **API Docs**: Lihat `src/services/dataService.ts`

## 🔐 Security

- Row Level Security (RLS) di Supabase
- Password hashing untuk user authentication
- Environment variables untuk credentials
- Input validation di semua form

## 📝 License

Copyright © 2026 RS Advent Manado

## 👥 Contributors

- Developer: [Your Name]
- Institution: RS Advent Manado
- Year: 2026

## 🆘 Support

Untuk pertanyaan atau issues, silakan hubungi tim IT RS Advent Manado.
