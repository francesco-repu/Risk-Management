Berikut cara menggunakan sistem **Risk Management** yang kamu rancang—dari awal sampai menghasilkan analisis. Saya jelaskan sebagai **alur kerja (workflow)** supaya kamu bisa pakai ini di demo atau jelaskan di sidang.

---

# 🧭 ALUR PENGGUNAAN SISTEM

```text
Input Data → Isi Matrix → Lihat Hasil Analisis
```

---

# 🔷 1. Mulai dari Asset Management

👉 Ini langkah pertama (WAJIB)

### Yang kamu lakukan:

* Masukkan:

  * Nama Asset (contoh: Server, Data SIMRS)
  * Kategori (IT, Data, dll)
  * Nilai Asset (contoh: 10000)

### Tujuan:

* Menentukan **apa yang ingin dilindungi**
* Menentukan **nilai pentingnya**

---

# 🔷 2. Input Vulnerability

👉 Setelah asset ada

### Yang kamu lakukan:

* Tambah vulnerability:

  * Contoh: Software, Network, Human Error
* Hubungkan dengan asset (multi-select)

### Tujuan:

* Menentukan **kelemahan pada asset**

---

# 🔷 3. Input Threat (Ancaman)

👉 Sekarang mulai ke risiko

### Yang kamu lakukan:

* Tambah threat:

  * Virus
  * Intrusion
  * DoS
  * dll

### Tujuan:

* Menentukan **apa yang bisa menyerang sistem**

---

# 🔷 4. Input Control (Pengendalian)

👉 Ini solusi

### Yang kamu lakukan:

* Tambah control:

  * Firewall
  * Antivirus
  * IDS
  * dll

### Tujuan:

* Menentukan **cara mengatasi ancaman**

---

# 🔥 Sampai sini kamu baru isi DATA

Belum ada analisis!

---

# 🔷 5. Isi Matrix 1 (Asset × Vulnerability)

![Image](https://images.openai.com/static-rsc-4/iuT5WxA1G7nKSDu0yoPYAzKOjnM9lKU-wc56WXqR0dLwI1SiSgnw3lrH3JMNZLtL-iJyZAi7NsCbjbHHbpuf7QdPM3QERa0y-vbh-05MvZr5zqPimjvrzREu2lGRmnn-YZz1oSqeYpSS59f4AHtuyLqFInIpByAyKPlSpfuhDNrOmU-z2jr3S_YLf2yi4v57?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/EfPA4O46jnZ0FLczRp4-hWCL5oDwd2Wfr3Fb-TNmWw9cwdZ10t7beCELe0hka1N4ca222ZU-pWh1ovRCECM6P5eTcGWXpcgsr8KXSYhk80zXhJag8BVSJ6meBwsgeJ2zGH8vlGv2hxsIzCmmEzfalbfXfvDjUojnJ5YeK54j-UgK1Mg7dIO_ASnkenZzVlEb?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/awMRA37KE6NYawCo-zl9HleGPyW-9R1DCIiPMj23GCtVvYg8jkem9WTQKe2zzsqrqXIfsJ6I8uWtxgojlty2ZqMbd7cxSyKA42ljbdwCcooxIoHKxO8pDEeCarUec8HaMlMmbPtn889JVZvkD29npf50qdjG_aMemEnvZLEFWVL1UcGsrqpyPTgjvatXfOGj?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/WGX6y0OslOLwKJT0nt4s-SixV9xw7x48mnN8T_x8Hbgjpf0fiX2HvwmizCmgEfu75f6CLpbxByakjgKRJdQdmXA_xA6oBd_zeriQ8KiAiAK9jXhSD22cqbyq7HTOA8-81a3kN6PiF0TFMt3roFU0bOxG1Bk2-0awR5oqiN5P738PMpnBuMxGQ23UNCl4rnR7?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/EO_XAuqvI3uHjTrskyPaTX0iZeAKypGZTq8GqOcm2a7V81MP4k72K9KKE3b208hybV08UpSlzWqCFtSQ41rYmuBX1KBV1IiaXCKsMw3pGBJ_ybHFuGxvKnDKBon8ZQIvMsVGZWq_VuXhfAcHLogC1bsujVqFtUG4wrYOml_RvZ47tYj8IBtcyOzZ4TyYkFdG?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/CF8XhEmGTLmgvPJXVpBYgbMyQ8NoUXtsMvyTUsqQaGGfVOU3Ie8J7oBHMy2lrA1q9cjxGea2FH7ciMSgnFLKeX85MkhRXocxvWrT5E3q8S0iNu1y9kGGbPLNfPfpvZUhsK6dDTVCBrZCANomc_Yvv09zUbkvMvpiG6lOa_NYLW5wg8tcDw-_y_ILEfIVUsiU?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/fNujKkxKoXRfDGSEnNGxRKTSrfpM-su2lNHZWVz3Z19u0PYr0Bcz5UFpahr1HFASwY7OqKIHoucRLzVMwiU-zgMrZiXw5xEUXZNCI7_Qle91IX3sqWdAhg5fp1NNM0Ii9L4uQR3vCuUsME_ZkZGnDNQsrmuhK5d7cUGW7IrVmo425qHsqV34zrABdlDeI6Pm?purpose=fullsize)

### Yang kamu lakukan:

* Isi angka 0–3 di tabel

Contoh:

* Server + Network = 3 (High)
* Laptop + Software = 1 (Low)

### Tujuan:

Menjawab:

> “Seberapa besar dampak jika asset kena vulnerability?”

### Hasil:

👉 **Impact**

---

# 🔷 6. Isi Matrix 2 (Vulnerability × Threat)

![Image](https://images.openai.com/static-rsc-4/9KQmmPsfVdcT4x0Af_KwJ2ojaEzuAPGlF2Nv2X5b-MqSyC3WXznUIJuysbOPv0JssnV70BdOLadyEbM63nFqdZF6BPS5PUlTtLB2sbpGhcm0OtsJXwMx4jBbkiMiPUCr8UqhEVN5o4V0mrYb4tYmry3NtpjhaZFWRxgIt928Aleh9uYd1KW4vmW26WF779DS?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/OvmU8V_nCT4QAOyeHl6oAM-8sd9114gIDmQYfCsIRiWUO3nULqxIl6EfcbfdFXkwDm3Ry5ohDIwHQExmTsMOsSa0a2JPx64KW7LCtZGppcVdzIvtwZ-eb54i0qHRrrWTMP9GV3RyrkEUbM9ck9td2JSFOu7bErB6e8mbtK4yKS303rM7AX9rvQoJN2-rbiPh?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/6cd6Mm4GO5iMdEFekn_OGpIr4bTf8B53OfjMkZM8Dne618nYoMu1PpP2_p3SF4qJ89TBUwJGb1JkUd4J_Wx86GVSQvtnecN1CnYUVM20K7dKARfgm0PeW7DaD806NKZ2WG-To88rIxJ8wTZfURB1XGWlQN64dBEd0_bLzYTZci1d1NCumoaLbtFxmPxwubVY?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/rqSBHRuqab2a5OpZYqkAr-EDsM9ovztdr9HiinMfu-K0zVX7zxpUC6HE9uCfj04gNERwIW_OCuhzanVmvL7fwv_eYJwiuTsQ4mQ9HV7NSISJH-NcW37vrDsLTqc9jY2qTilxGEm9J-lb7DEkG5HN5XfBX4sBE631W_XkWACdDubfiDSkArNXzdjRZyyXSFy-?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/Anz0055MxXFXxXnqQDid9uT4FBl8FK_qsUAwfp0rpJv08k9gCIOeGX0h3-cXrU-D8IzvfX7fpH07tO8j2hUJyogiwvjZvAGtrkQoexqQvPTFYf8i3MH_vku3gYEpXl1TGoRjdtzua99JuTtlLxP2rzD_OcA9NjpOV_y7qwaT4OnJbmAcznQE3eOBqGcp_Fit?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/2ohCb8hsEPUf7FbE6bU2yIxS0Bdrlm7H7hI8l3fip3WzviydFttcDNBBYKF4GY0GHdYZ6SFHRAKD_0vi8RPFr2ilb4rQJKjOlfPB9Y8fDgWWf5k4I8oO7dhtLTuYZapg4HFu2VlcYW3S5CQP_SZPHOZ0g8T5EgH_5eXVIw0m07BBwz4JXPstKY9rjI9a1YmU?purpose=fullsize)

### Yang kamu lakukan:

* Isi hubungan:

  * Apakah threat menyerang vulnerability?

Contoh:

* Virus → Software = 3
* DoS → Network = 2

### Tujuan:

Menjawab:

> “Ancaman mana yang paling berbahaya?”

### Hasil:

👉 **Risk / Threat Importance**

---

# 🔷 7. Isi Matrix 3 (Threat × Control)

![Image](https://images.openai.com/static-rsc-4/9KQmmPsfVdcT4x0Af_KwJ2ojaEzuAPGlF2Nv2X5b-MqSyC3WXznUIJuysbOPv0JssnV70BdOLadyEbM63nFqdZF6BPS5PUlTtLB2sbpGhcm0OtsJXwMx4jBbkiMiPUCr8UqhEVN5o4V0mrYb4tYmry3NtpjhaZFWRxgIt928Aleh9uYd1KW4vmW26WF779DS?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/Jg1xWfiVt4kXuX5-SugMk2dZu8KAD6fODzhIm77_n6Hoeh4YK655rDzzkguz0zwOmtxuiT8KHzpQ2opRmwx1khMyzZmeLOwzDKswINrMwJAIh5q2sSQ4ufaQF-cfYMa2DWeZRhDu4_h43Agrg-kNVokV1N9qFzYjbLEqHOJIGZHRr_t61l6tAjXwnRzof1_V?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/wBVjHkaWPcXvUhPsf0piR6kUN2mB-d_0kwi6mMyC7UTIKK3xR4ITVXwUwhZpnnBzROw2zCBm3qyFoMHpJO6n3C0HyY6z7WTx8KvqS-QkOxtuTAT5ISdI0o6Tp_Hq16gB27kGl9cIAkct9-SN8gkbhGXuNhaMGBWRAsMexPTyZAHr5CgYOHk1jxYssgE_1JTc?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/jEq_kiKsR63WqvrRj1oodMIzefzZNVLRnVLe816v6W-ZAzPDkSTLK9WOl2Sh0w1uvqR_tU4EfkDNMpcFMqsGLX-zKHc3b2hukxG3bHPsJN8HoiZsViz2YwGChwH3U_5zgyQ2TOi4ZHMxKjgrYtstHeW-p1hTY5djrT0BYWYkab-tT5FJDoAvhGuoB7jgVokw?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/wDP_c9nTnzibCCDM_ES4T70pyyL8_5DfP0LmUumarq2QpDiMU5UyqM2PZImJ2y5xZ5CrAdLncpwuSm4xZEyiQWC8yP0ntqBhOV21Ou_l-1J1ipiqIxF9sVFojngMEtbXhyEQitTwpQfssKWefywbP78M3aVFlVGOooGg2mpYvUOXf6SZbQlX6XLynLuqd3wB?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/aFCwsIieG_h8_4JVCcNasJEo4uTIhu8Ip-xmo40u5G9iv4YkyclczWHcE8A8V4eWtjr6oCjW1faWNCPPno5qHlBci35gdSnzV2BDfGYCNtCCMIdbE7HKNib0bY2fRVO34zcFsusTDH6uo52lgI5PU5WX56mGBgjPiqh8lSE20bp-zQtuqd5AAUPkByYUWqQY?purpose=fullsize)

### Yang kamu lakukan:

* Isi efektivitas control

Contoh:

* Firewall → DoS = 3
* Antivirus → Virus = 3

### Tujuan:

Menjawab:

> “Control mana paling efektif?”

### Hasil:

👉 **Control Value**

---

# 🔷 8. Lihat Dashboard & Hasil Analisis

👉 Sistem akan otomatis menampilkan:

### Yang kamu lihat:

* 🔴 Threat paling berbahaya (Top 3)
* ⚠️ Asset paling berisiko
* 🔧 Control terbaik
* 📊 Total nilai Impact, Risk, Control

---

# 🎯 CONTOH HASIL AKHIR

Misalnya:

* Threat tertinggi: Intrusion
* Asset paling berisiko: Server
* Control terbaik: Firewall

👉 Artinya:

* Sistem kamu paling rentan terhadap **Intrusion**
* Server adalah titik kritis
* Firewall adalah solusi utama

---

# 🧠 CARA MENJELASKAN DI SIDANG

Kalau ditanya dosen, jawab seperti ini:

> “Sistem digunakan dengan cara menginput asset, vulnerability, threat, dan control terlebih dahulu.
> Kemudian pengguna mengisi tiga matrix untuk menghitung impact, risk, dan control value.
> Hasilnya digunakan untuk menentukan prioritas risiko dan solusi terbaik.”

---

# ✅ KESIMPULAN

Cara pakai sistem ini:

1. Input semua data (asset, vulnerability, threat, control)
2. Isi 3 matrix
3. Sistem menghitung otomatis
4. Lihat hasil analisis

---

Kalau kamu mau, saya bisa bantu:

* ✔ Simulasikan contoh data (biar kamu latihan)
* ✔ Buatkan script penjelasan untuk sidang
* ✔ Atau bantu kamu jelaskan ini ke Bab 4 laporan 👍
*