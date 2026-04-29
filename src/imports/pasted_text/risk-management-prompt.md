Berikut **prompt final yang sudah disesuaikan dengan arahan dosen (Threat & Control dinamis) dan tetap sesuai konsep materi (saling berhubungan dalam alur risk management)**.

---

# ✅ PROMPT FINAL (SUDAH DISESUAIKAN DOSEN + MATERI)

Buatkan tampilan sistem **Risk Management berbasis web** untuk studi kasus **RS Advent Manado** menggunakan **React JS** dengan komponen terpisah dan state management sederhana (**useState**, tanpa database).

Sistem harus menggambarkan hubungan utama dalam risk management:

```text
Asset → Vulnerability → Threat → Control
```

Dimana:

* Vulnerability terkait dengan Asset
* Threat memanfaatkan Vulnerability
* Control digunakan untuk mengatasi Threat

---

# 🔷 1. Dashboard

Tampilkan ringkasan analisis risiko:

### Ringkasan Data:

* Jumlah Asset
* Jumlah Vulnerability
* Jumlah Threat
* Jumlah Control

### Hasil Perhitungan:

* Total Impact (Matrix 1)
* Total Risk / Threat Importance (Matrix 2)
* Total Control Value (Matrix 3)

### Analisis:

* Top 3 Threat dengan nilai risiko tertinggi
* Asset paling berisiko
* Vulnerability paling kritis
* Control paling efektif

### Visual:

* Chart sederhana (bar/pie) berdasarkan data Risk dan Control

---

# 🔷 2. Asset Management

Form input:

* Nama Asset
* Kategori
* Nilai Asset (angka)

Fitur:

* Tambah asset
* Tampilkan list asset
* Hapus asset

Validasi:

* Tidak boleh kosong
* Nilai harus angka > 0

---

# 🔷 3. Vulnerability Management

Form input:

* Nama Vulnerability
* Pilih Asset (boleh multi-select)

Fitur:

* Tambah vulnerability
* List vulnerability + relasi asset
* Hapus data

---

# 🔷 4. Threat Management (DINAMIS)

Form input:

* Nama Threat
* Deskripsi (opsional)
* Kategori (opsional)

Fitur:

* Tambah threat
* Tampilkan list threat
* Hapus threat

Catatan:

* Threat digunakan pada Matrix 2 dan Matrix 3

Contoh awal (default):

* Hardware Failure
* Software Failure
* Theft
* DoS
* Virus
* Insider
* Intrusion

---

# 🔷 5. Control Management (DINAMIS)

Form input:

* Nama Control
* Deskripsi (opsional)
* Jenis Control (Preventive / Detective / Corrective)

Fitur:

* Tambah control
* Tampilkan list control
* Hapus control

Catatan:

* Control digunakan pada Matrix 3

Contoh awal:

* IDS
* Antivirus
* Firewall
* Redundant Server
* Spare PC
* Garansi
* Asuransi
* Kontrol Fisik
* Kebijakan IT

---

# 🔷 6. Matrix 1 (Asset × Vulnerability)

Struktur:

* Baris: Vulnerability
* Kolom: Asset

Input:

* Nilai 0–3:

  * 0 = Not Relevant
  * 1 = Low
  * 2 = Medium
  * 3 = High

Perhitungan:

* Impact = Σ (Nilai Asset × Nilai Matrix)

Output:

* Impact per vulnerability
* Total impact
* Highlight nilai tertinggi

---

# 🔷 7. Matrix 2 (Vulnerability × Threat)

Struktur:

* Baris: Threat
* Kolom: Vulnerability

Input:

* Nilai 0–3

Perhitungan:

* Gunakan hasil Impact dari Matrix 1
* Risk = Σ (Impact × Nilai Matrix)

Output:

* Risk per threat
* Ranking threat
* Highlight threat tertinggi

---

# 🔷 8. Matrix 3 (Threat × Control)

Struktur:

* Baris: Control
* Kolom: Threat

Input:

* Nilai 0–3

Perhitungan:

* Gunakan hasil Risk dari Matrix 2
* Control Value = Σ (Risk × Nilai Matrix)

Output:

* Nilai per control
* Ranking control terbaik
* Highlight control tertinggi

---

# 🔷 9. Hasil Analisis

Tampilkan:

* Top 3 Threat (risiko tertinggi)
* Asset paling berisiko
* Vulnerability paling kritis
* Ranking Control terbaik

Tambahkan kesimpulan otomatis:

* Risiko terbesar berasal dari ...
* Control paling efektif adalah ...

---

# ⚙️ VALIDASI SISTEM

* Tidak bisa isi matrix jika:

  * Asset kosong
  * Vulnerability kosong
  * Threat kosong
  * Control kosong

* Input matrix hanya 0–3

* Data tersimpan di state

---

# 🔄 DINAMISASI DATA

* Jika Threat ditambah/dihapus → Matrix 2 & 3 otomatis update
* Jika Control ditambah/dihapus → Matrix 3 otomatis update
* Jika Asset/Vulnerability berubah → Matrix ikut menyesuaikan

---

# ⚙️ STRUKTUR KOMPONEN

Gunakan komponen:

* Sidebar
* Dashboard
* AssetManagement
* VulnerabilityManagement
* ThreatManagement
* ControlManagement
* Matrix1
* Matrix2
* Matrix3
* HasilAnalisis

---

# 🎯 TUJUAN SISTEM

Sistem digunakan untuk:

* Mengidentifikasi risiko
* Mengukur Impact
* Menghitung Risk
* Menentukan Control terbaik
* Mendukung pengambilan keputusan

---

# ✅ KESIMPULAN

Prompt ini sudah:

* ✔ Sesuai materi risk management
* ✔ Mengikuti hubungan antar komponen
* ✔ Sesuai arahan dosen (Threat & Control dinamis)
* ✔ Ada perhitungan lengkap
* ✔ Siap implementasi React
* ✔ Layak untuk skripsi

---

Kalau kamu mau, langkah berikutnya saya bisa:

* 👉 Buatkan **kode React lengkap dari prompt ini**
* 👉 Buatkan **diagram (sequence / flow / ERD)**
* 👉 Buatkan **penjelasan Bab 3 & Bab 4 langsung jadi**

Tinggal bilang 👍