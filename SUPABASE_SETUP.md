# 🚀 SETUP SUPABASE - Risk Management System

Panduan lengkap untuk mengintegrasikan sistem dengan Supabase Database.

---

## 📋 PRASYARAT

- ✅ Akun Supabase (gratis) - Daftar di https://supabase.com
- ✅ Node.js dan pnpm sudah terinstall
- ✅ Package `@supabase/supabase-js` sudah terinstall ✓

---

## 🔧 LANGKAH 1: BUAT PROJECT SUPABASE

1. **Login ke Supabase**
   - Buka https://supabase.com/dashboard
   - Login dengan akun GitHub/Google

2. **Create New Project**
   - Klik tombol **"New Project"**
   - Isi form:
     - **Name**: RS Advent Risk Management
     - **Database Password**: *Buat password kuat (SIMPAN INI!)*
     - **Region**: Southeast Asia (Singapore) - *paling dekat dengan Indonesia*
   - Klik **"Create new project"**
   - Tunggu ~2 menit sampai project siap

---

## 🔧 LANGKAH 2: SETUP DATABASE

1. **Buka SQL Editor**
   - Di sidebar kiri, klik **"SQL Editor"**
   - Klik **"New query"**

2. **Copy & Paste Schema SQL**
   - Buka file `supabase-schema.sql` di project ini
   - Copy **SEMUA ISI FILE**
   - Paste ke SQL Editor
   - Klik **"Run"** (atau tekan Ctrl+Enter)

3. **Verifikasi**
   - Klik menu **"Table Editor"** di sidebar
   - Pastikan ada 8 tabel:
     ✅ assets
     ✅ vulnerabilities
     ✅ vulnerability_assets
     ✅ threats
     ✅ controls
     ✅ matrix1_data
     ✅ matrix2_data
     ✅ matrix3_data

4. **Cek Data Dummy**
   - Klik tabel **assets**
   - Seharusnya sudah ada 8 data asset (4 Tangible, 4 Intangible)
   - Klik tabel **threats**
   - Seharusnya sudah ada 7 threat
   - Dst.

---

## 🔧 LANGKAH 3: DAPATKAN API CREDENTIALS

1. **Buka Settings → API**
   - Di sidebar, klik icon **⚙️ Settings**
   - Pilih menu **"API"**

2. **Copy 2 Values Penting:**

   **a) Project URL**
   ```
   https://xxxxxxxxxxxxx.supabase.co
   ```
   
   **b) Anon Public Key (anon/public)**
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYm...
   ```

   ⚠️ **JANGAN COPY Service Role Key** - Itu untuk backend saja!

---

## 🔧 LANGKAH 4: KONFIGURASI PROJECT

1. **Buat File .env**
   - Di root project, copy file `.env.example` menjadi `.env`
   ```bash
   cp .env.example .env
   ```

2. **Edit File .env**
   - Buka file `.env`
   - Replace dengan kredensial Anda:
   ```env
   VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

3. **Save dan Close**

---

## 🔧 LANGKAH 5: UNCOMMENT CODE SUPABASE

Sekarang kode Supabase sudah siap, tapi masih **di-comment** agar sistem tetap jalan dengan localStorage.

### Update File: `src/app/App.tsx`

**Cari baris ini (sekitar line 60-80):**

```tsx
// ⬇️ UNCOMMENT UNTUK PAKAI SUPABASE ⬇️
// import { useSupabaseData } from '../hooks/useSupabaseData';

export default function App() {
  // ⬇️ UNCOMMENT INI ⬇️
  // const {
  //   assets, setAssets,
  //   vulnerabilities, setVulnerabilities,
  //   threats, setThreats,
  //   controls, setControls,
  //   matrix1Data, setMatrix1Data,
  //   matrix2Data, setMatrix2Data,
  //   matrix3Data, setMatrix3Data,
  //   loading, error, refreshData
  // } = useSupabaseData();

  // ⬇️ COMMENT ATAU DELETE DUMMY DATA INI ⬇️
  const [assets, setAssets] = useState<Asset[]>([
    { id: '1', nama: 'Server Database', ... },
    ...
  ]);
```

**Ganti menjadi:**

```tsx
// ✅ SUPABASE ENABLED
import { useSupabaseData } from '../hooks/useSupabaseData';

export default function App() {
  // ✅ USE SUPABASE HOOK
  const {
    assets, setAssets,
    vulnerabilities, setVulnerabilities,
    threats, setThreats,
    controls, setControls,
    matrix1Data, setMatrix1Data,
    matrix2Data, setMatrix2Data,
    matrix3Data, setMatrix3Data,
    loading, error, refreshData
  } = useSupabaseData();

  // ❌ HAPUS ATAU COMMENT SEMUA useState DUMMY DATA
  // const [assets, setAssets] = useState<Asset[]>([...]);
  // const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([...]);
  // dst...
```

---

## 🔧 LANGKAH 6: UPDATE KOMPONEN

Update komponen agar save ke Supabase saat ada perubahan:

### Update `AssetManagement.tsx` (contoh)

**Tambahkan import:**
```tsx
import { addAsset, deleteAsset } from '../../services/dataService';
```

**Update handleSubmit:**
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  // ... validasi ...

  const newAsset = await addAsset({
    nama: nama.trim(),
    kategori: kategori.trim(),
    jenis: jenis,
    nilai: nilaiNum,
  });

  if (newAsset) {
    setAssets([...assets, newAsset]);
    // reset form...
  }
};
```

**Update handleDelete:**
```tsx
const handleDelete = async (id: string) => {
  const success = await deleteAsset(id);
  if (success) {
    setAssets(assets.filter((asset) => asset.id !== id));
  }
};
```

**Ulangi untuk:**
- ✅ VulnerabilityManagement.tsx
- ✅ ThreatManagement.tsx
- ✅ ControlManagement.tsx
- ✅ Matrix1.tsx, Matrix2.tsx, Matrix3.tsx

---

## 🔧 LANGKAH 7: TEST SISTEM

1. **Restart Development Server**
   ```bash
   # Stop server (Ctrl+C)
   # Start lagi
   pnpm run dev
   ```

2. **Buka Browser**
   - Buka http://localhost:5173
   - Login dengan kredensial demo

3. **Test CRUD Operations**
   - **CREATE**: Tambah asset baru → Cek di Supabase Table Editor
   - **READ**: Refresh page → Data tetap ada
   - **DELETE**: Hapus asset → Cek di Supabase hilang
   - **UPDATE**: Isi matrix → Save → Refresh → Data tetap ada

4. **Test Multi-Device**
   - Buka di 2 browser berbeda
   - Tambah data di browser 1
   - Refresh browser 2 → Data muncul ✨

---

## ✅ VERIFIKASI SUKSES

Sistem Supabase berhasil jika:

- ✅ Data tetap ada setelah refresh browser
- ✅ Data bisa diakses dari device berbeda
- ✅ Data terlihat di Supabase Table Editor
- ✅ Tidak ada error di console browser
- ✅ Dashboard menampilkan data dari database

---

## 🐛 TROUBLESHOOTING

### Error: "Supabase client not initialized"
**Solusi:** Pastikan file `.env` sudah benar dan restart dev server

### Error: "Failed to load data from database"
**Solusi:** 
1. Cek koneksi internet
2. Cek credentials di `.env`
3. Cek RLS policy di Supabase (jika enabled)

### Data tidak muncul
**Solusi:**
1. Buka Supabase Table Editor
2. Pastikan ada data di tabel
3. Jalankan query SQL insert data dummy lagi jika kosong

### Error 401 Unauthorized
**Solusi:**
1. Pastikan RLS policy sudah di-setup
2. Atau disable RLS untuk testing:
   ```sql
   ALTER TABLE assets DISABLE ROW LEVEL SECURITY;
   -- Ulangi untuk semua tabel
   ```

---

## 🎯 NEXT STEPS

Setelah Supabase jalan:

1. **Setup Authentication**
   - Integrasikan Supabase Auth dengan sistem login
   - Ganti kredensial hard-coded dengan database users

2. **Add Real-time Features**
   - Pakai Supabase Realtime untuk auto-update data
   - Multi-user bisa lihat perubahan instant

3. **Deploy Production**
   - Deploy ke Vercel/Netlify
   - Connect dengan Supabase production

---

## 📚 DOKUMENTASI

- Supabase Docs: https://supabase.com/docs
- Supabase JS Client: https://supabase.com/docs/reference/javascript/introduction
- PostgreSQL Tutorial: https://www.postgresql.org/docs/

---

## 🎓 UNTUK SIDANG

**Pertanyaan:** "Kenapa pakai Supabase?"

**Jawaban:**
> "Saya menggunakan Supabase karena menyediakan PostgreSQL database yang powerful dengan setup yang mudah. Supabase juga menyediakan features seperti Row Level Security untuk keamanan data, real-time subscriptions untuk update data otomatis, dan built-in authentication. Ini membuat sistem risk management bisa production-ready dengan cepat tanpa perlu setup backend server sendiri."

---

✅ Setup selesai! Sistem sekarang menggunakan **database production-ready**! 🎉
