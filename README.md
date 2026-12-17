# kejarorder-website

Website promosi **KejarOrder** (ERP untuk workshop bubut & machining).
Situs statis: `index.html`, `css/style.css`, `js/script.js`, dan folder `assets/`.
Tidak perlu build, tidak perlu npm.

## Jalankan lokal

```bash
python3 -m http.server 8080
```

Lalu buka http://localhost:8080

## Deploy ke Cloudflare Pages (Git integration)

1. Buka dashboard Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Pilih repo `erpkejarorder/kejarorder-website` dan izinkan akses GitHub bila diminta.
3. Isi pengaturan build:
   - **Framework preset:** None
   - **Build command:** *(kosongkan)*
   - **Build output directory:** `/`
4. Klik **Save and Deploy**.

Setelah itu:
- **Branch `main`** → production (`*.pages.dev`).
- **Branch lain (mis. `arena/...`)** → preview deployment otomatis, cocok untuk cek perubahan sebelum merge.
- Tambahkan domain **kejarorder.web.id** di *Custom domains* untuk production.

## Catatan

- Nomor WhatsApp, email, harga, dan testimoni di `index.html` masih placeholder. Ganti sebelum publish.
- Link demo ERP: https://erp.kejarorder.web.id
