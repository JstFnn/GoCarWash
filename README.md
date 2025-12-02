# gocarwash - Laundry Service Management System

gocarwash adalah aplikasi web untuk manajemen layanan laundry yang memudahkan pelanggan untuk melakukan reservasi dan admin untuk mengelola pesanan.

## 🚀 Fitur

- 🔐 Autentikasi (Login/Register)
- 👤 Manajemen Profil Pengguna
- 📅 Sistem Reservasi Laundry
- 📊 Dashboard Admin
- 📱 Responsive Design
- 🔍 Riwayat Pesanan
- ⭐ Sistem Review

## 🛠 Tech Stack

### fe

- React + Vite
- React Router DOM
- Axios
- CSS3

### be

- Node.js + Express
- MySQL
- JWT Authentication
- Multer (Upload Files)

## 📦 Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/gocarwash.git
cd gocarwash
```

## 🖥 fe Setup

```bash
cd gocarwash-fe
npm install
```

Copy `.env.example` to `.env` dan sesuaikan konfigurasi:

```bash
cp .env.example .env
```

Jalankan development server:

```bash
npm run dev
```

fe akan berjalan di `http://localhost:5173`

## 🛢 be Setup

```bash
cd gocarwash-be
npm install
```

Copy `.env.example` to `.env` dan sesuaikan konfigurasi database:

```bash
cp .env.example .env
```

Edit file `.env` dengan kredensial database Anda:

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=gocarwash_db
JWT_SECRET=your_jwt_secret_key
```

Import database schema (jika ada file SQL)

### Database migration for payment status

Jika Anda ingin menyinkronkan status pembayaran antara tabel orders dan payments (direkomendasikan), jalankan migration SQL berikut pada database Anda:

- File: `gocarwash-be/db/migrations/001-add-orders-payment-status.sql`
- Perintah (contoh):

```
mysql -u root -p gocarwash_db < gocarwash-be/db/migrations/001-add-orders-payment-status.sql
```

Perintah ini akan menambahkan kolom `payment_status` pada tabel `orders` sehingga be dapat menyimpan status pembayaran terpisah dari lifecycle order.

Jalankan development server:

```bash
npm run dev
```

be akan berjalan di `http://localhost:3000`

## 📁 Project Structure

```
gocarwash/
├── gocarwash-fe/          # React fe
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/              # Page components
│   │   ├── context/            # React Context
│   │   ├── layouts/            # Layout components
│   │   └── routes/             # Route configuration
│   └── public/                 # Static files
│
└── gocarwash-be/          # Express be
    ├── config/                 # Configuration files
    ├── controllers/            # Route controllers
    ├── middlewares/            # Custom middlewares
    ├── models/                 # Database models
    ├── routes/                 # API routes
    └── uploads/                # Upload directory
```

## 🔑 Environment Variables

### fe (.env)

```
VITE_API_URL=http://localhost:3000/api
VITE_ENV=development
```

### be (.env)

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=gocarwash_db
JWT_SECRET=your_jwt_secret
```

## 👥 User Roles

- **Customer**: Dapat membuat reservasi, melihat riwayat, dan memberikan review
- **Admin**: Dapat mengelola semua reservasi, user, dan review

## 📝 License

MIT License

## 👨‍💻 Author

Your Name

---

⭐ Jika project ini membantu, berikan star di repository ini!
