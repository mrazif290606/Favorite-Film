# MY FAVORITE FILM — Setup
1. Buat project gratis di supabase.com. Buka SQL Editor → jalankan seluruh isi `schema.sql`.
2. Authentication → Users → Add user (email+password admin kamu). Authentication → Providers → Email → MATIKAN "Allow new users to sign up".
3. Salin `.env.local.example` jadi `.env.local`, isi URL & anon key (Project Settings → API).
4. `npm install && npm run dev` → buka http://localhost:3000 dan /admin.
5. Deploy gratis: upload ke GitHub → import di vercel.com → isi 2 environment variable yang sama → dapat domain *.vercel.app.

## Update v2 (drag-and-drop, genre/kategori, TMDB)
1. Jalankan `update.sql` di Supabase SQL Editor.
2. Daftar gratis di themoviedb.org → Settings → API → salin "API Key (v3)". Tambahkan sebagai `TMDB_KEY` di `.env.local` dan di Environment Variables Vercel (lalu Redeploy).

## Update v3 (profil pemilik di Home)
Jalankan `update-v3.sql` di Supabase SQL Editor. Nama, bio, dan foto profil diubah di Dashboard → Website.

## Urutan file SQL untuk instalasi baru
`schema.sql` → `update.sql` → `update-v3.sql`

 
