# TikTok Motor Racing Cloud Hub — repaired starter

## Menjalankan lokal
1. Install Node.js 18+.
2. Buka folder proyek di terminal.
3. Jalankan `npm install`
4. Jalankan `npm start`
5. Buka `http://localhost:3000`

## Deploy Render
- Upload seluruh isi folder ini ke repository GitHub.
- Di Render buat **Web Service** dan pilih repository.
- Build command: `npm install`
- Start command: `npm start`
- Deploy lalu buka URL Render.

## API demo
- `GET /api/health` status
- `GET /api/state` data pemain/event
- `POST /api/follow` body `{ "name":"Nisa" }`
- `POST /api/join` body `{ "name":"Nisa" }`
- `POST /api/gift` body `{ "name":"Nisa", "gift":"Rose" }`
- `POST /api/race` body `{ "running":true }`
- `POST /api/reset` body `{}`

## Catatan penting
Paket ini adalah dashboard dan backend demo yang dapat dijalankan. Follow/gift masih simulasi melalui tombol dan API; **belum menerima event TikTok LIVE asli**, belum menjalankan siaran, dan bukan integrasi resmi TikTok. Jangan memasukkan password atau token akun TikTok ke halaman ini. Untuk event nyata diperlukan integrasi provider yang kompatibel/diizinkan dan konfigurasi keamanan server.
