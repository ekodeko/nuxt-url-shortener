# URL Shortener Frontend (Nuxt 3)

Frontend ini menyesuaikan API dari backend Go (Fiber + GORM) yang sudah kita buat.

## Used Endpoint
- `POST /api/v1/urls` — create
- `GET /api/v1/urls/:code` — detail
- `DELETE /api/v1/urls/:code` — delete
- `GET /:code` — redirect

## Config
copy `.env.example` to `.env` then adjust to your backend url in:
```env
NUXT_PUBLIC_API_BASE=http://localhost:8080 # default 
```

## run
```bash
npm install
npm run dev
```
open `http://localhost:3000`.
