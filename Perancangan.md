# AGENTS.md — Website Jasa Layanan Baca Tarot

Dokumen ini adalah instruksi kerja untuk AI coding agent (Antigravity) dalam membangun proyek **Website Jasa Layanan Baca Tarot**.

**Stack:** Next.js (frontend + API routes) · Supabase (Postgres, Auth, Storage) · Payment Gateway (Midtrans/Xendit)

---

## 1. Setup GitHub

1. Buat repository baru: `tarot-service-website` (visibility: private).
2. Inisialisasi project Next.js dengan TypeScript:
   ```bash
   npx create-next-app@latest tarot-service-website --typescript --tailwind --app --eslint
   cd tarot-service-website
   git init
   git add .
   git commit -m "chore: initial commit - next.js setup"
   git branch -M main
   git remote add origin <URL_REPO_GITHUB>
   git push -u origin main
   ```
3. Branch strategy:
   - `main` → production (protected, tidak boleh push langsung)
   - `develop` → staging/integrasi
   - `feature/<nama-fitur>` → per fitur, merge ke `develop` via Pull Request
4. `.gitignore` tambahan wajib: `.env`, `.env.local`, `node_modules`, `.next`, `.vercel`
5. Setup environment variables di `.env.local` (jangan pernah commit):
   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   SUPABASE_SERVICE_ROLE_KEY=
   MIDTRANS_SERVER_KEY=
   MIDTRANS_CLIENT_KEY=
   WHATSAPP_API_KEY=
   ```
6. Setup GitHub Actions dasar (opsional tahap awal): lint + build check pada setiap PR ke `develop`/`main`.
7. Deploy target: Vercel (hubungkan repo GitHub ke Vercel, auto-deploy dari `main`).

---

## 2. Perancangan Website

### 2.1 Deskripsi Proyek
Platform jasa konsultasi/pembacaan tarot online. Pengunjung dapat mengenal layanan, melihat harga, memilih reader, booking sesi, dan membayar online.

### 2.2 Sitemap
```
Beranda (Landing Page)
├── Tentang Kami
├── Layanan & Price List
├── Pembaca Tarot (Reader Profile)
│   └── Detail Reader
├── Booking (multi-step)
├── Blog / Artikel
├── Testimoni
├── FAQ
├── Kontak
├── Kebijakan Privasi & Syarat Ketentuan
└── Area Member
    ├── Riwayat Booking
    ├── Profil Akun
    └── Reschedule / Refund
```

### 2.3 Fitur per Halaman

| Halaman | Fitur Utama |
|---|---|
| Landing Page | Hero + CTA booking, ringkasan layanan, reader unggulan, testimoni carousel, ramalan harian gratis |
| Price List | Daftar paket (durasi, harga, metode chat/voice/video), badge promo, CTA booking langsung |
| Profil Reader | Daftar reader + filter spesialisasi, halaman detail (bio, rating, jadwal tersedia) |
| Booking | Step: pilih layanan → pilih reader → pilih jadwal → data diri → pembayaran → konfirmasi |
| Kontak | Form kontak, WA langsung, sosial media, jam operasional |
| Blog | Artikel edukasi tarot untuk SEO, kategori & search |
| Testimoni | List review, filter per reader/layanan |
| FAQ | Pertanyaan umum seputar booking, privasi, refund |
| Area Member | Login/register, riwayat booking, reschedule/refund, edit profil |
| Admin Dashboard | Kelola reader, jadwal, booking, konten blog, laporan pendapatan |

### 2.4 Alur Booking (User Flow)
1. User pilih paket di Price List / halaman Reader
2. Pilih reader (cek ketersediaan real-time)
3. Pilih slot waktu dari kalender
4. Isi data diri & fokus konsultasi
5. Redirect ke payment gateway (Midtrans/Xendit)
6. Setelah pembayaran sukses → update status booking + notifikasi email/WA
7. Reminder otomatis H-1 dan menjelang sesi

### 2.5 Struktur Folder Next.js (disarankan)
```
/app
  /(public)/page.tsx           → Landing Page
  /(public)/harga/page.tsx     → Price List
  /(public)/reader/page.tsx    → List Reader
  /(public)/reader/[slug]/page.tsx
  /(public)/booking/page.tsx
  /(public)/blog/page.tsx
  /(public)/blog/[slug]/page.tsx
  /(public)/kontak/page.tsx
  /(public)/faq/page.tsx
  /(member)/dashboard/page.tsx
  /(member)/booking-saya/page.tsx
  /(admin)/admin/**
  /api/booking/**
  /api/payment/webhook/route.ts
/lib/supabase/client.ts
/lib/supabase/server.ts
/components/**
```

---

## 3. Database — Supabase (via Supabase MCP)

**Instruksi untuk agent:** gunakan Supabase MCP untuk membuat project, menjalankan migration SQL berikut, dan mengaktifkan Row Level Security (RLS) pada semua tabel publik. Jangan simpan service role key di kode, hanya di environment variable server-side.

### 3.1 Tabel `profiles`
Ekstensi dari `auth.users` bawaan Supabase.
```sql
create table profiles (
  id uuid references auth.users(id) primary key,
  full_name text,
  phone text,
  role text default 'client' check (role in ('client','reader','admin')),
  avatar_url text,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
```

### 3.2 Tabel `readers`
```sql
create table readers (
  id uuid default gen_random_uuid() primary key,
  profile_id uuid references profiles(id) not null,
  bio text,
  specialties text[],
  rating_avg numeric(2,1) default 0,
  is_active boolean default true,
  created_at timestamptz default now()
);

alter table readers enable row level security;
create policy "Public can view active readers" on readers for select using (is_active = true);
```

### 3.3 Tabel `services`
```sql
create table services (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  duration_minutes int not null,
  price numeric(10,2) not null,
  method text check (method in ('chat','voice','video')),
  is_promo boolean default false,
  created_at timestamptz default now()
);

alter table services enable row level security;
create policy "Public can view services" on services for select using (true);
```

### 3.4 Tabel `reader_availability`
```sql
create table reader_availability (
  id uuid default gen_random_uuid() primary key,
  reader_id uuid references readers(id) not null,
  date date not null,
  start_time time not null,
  end_time time not null,
  status text default 'available' check (status in ('available','booked','blocked')),
  created_at timestamptz default now()
);

alter table reader_availability enable row level security;
create policy "Public can view availability" on reader_availability for select using (true);
```

### 3.5 Tabel `bookings`
```sql
create table bookings (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references profiles(id) not null,
  reader_id uuid references readers(id) not null,
  service_id uuid references services(id) not null,
  availability_id uuid references reader_availability(id) not null,
  status text default 'pending' check (status in ('pending','paid','completed','cancelled')),
  client_notes text,
  created_at timestamptz default now()
);

alter table bookings enable row level security;
create policy "Clients can view own bookings" on bookings for select using (auth.uid() = client_id);
create policy "Clients can create bookings" on bookings for insert with check (auth.uid() = client_id);
```

### 3.6 Tabel `payments`
```sql
create table payments (
  id uuid default gen_random_uuid() primary key,
  booking_id uuid references bookings(id) not null,
  method text,
  amount numeric(10,2) not null,
  status text default 'pending' check (status in ('pending','success','failed','refunded')),
  transaction_ref text,
  created_at timestamptz default now()
);

alter table payments enable row level security;
create policy "Clients can view own payments" on payments for select
  using (exists (select 1 from bookings b where b.id = booking_id and b.client_id = auth.uid()));
```

### 3.7 Tabel `reviews`
```sql
create table reviews (
  id uuid default gen_random_uuid() primary key,
  booking_id uuid references bookings(id) not null,
  rating int check (rating between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

alter table reviews enable row level security;
create policy "Public can view reviews" on reviews for select using (true);
```

### 3.8 Tabel `blog_posts`
```sql
create table blog_posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  content text,
  category text,
  cover_image_url text,
  published_at timestamptz,
  created_at timestamptz default now()
);

alter table blog_posts enable row level security;
create policy "Public can view published posts" on blog_posts for select using (published_at is not null);
```

### 3.9 Storage Buckets
- `reader-avatars` → foto profil reader (public read)
- `blog-covers` → gambar cover artikel blog (public read)

### 3.10 Auth
- Gunakan Supabase Auth (email/password + opsional login Google)
- Role dibedakan lewat kolom `role` di `profiles` (`client`, `reader`, `admin`)
- Middleware Next.js untuk proteksi route `/admin` dan `/dashboard` berdasarkan role & session Supabase

---

## 4. Urutan Eksekusi untuk Agent

1. Setup repo GitHub + struktur project Next.js (bagian 1)
2. Buat project Supabase, jalankan seluruh migration di bagian 3 lewat MCP
3. Setup Supabase client (`/lib/supabase/client.ts` dan `server.ts`) + auth helper
4. Build Landing Page & Price List (data statis dari tabel `services`)
5. Build Profil Reader (fetch dari `readers` + `profiles`)
6. Build fitur Booking end-to-end (cek availability → insert booking → redirect payment)
7. Integrasi payment gateway + webhook update status `payments` & `bookings`
8. Build Area Member (riwayat booking, reschedule)
9. Build Kontak, FAQ, Kebijakan Privasi
10. Build Blog & Testimoni
11. Build Admin Dashboard
12. Testing menyeluruh + deploy ke Vercel
