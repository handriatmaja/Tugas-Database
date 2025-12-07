# Tugas Database - Toko Online API

Project sederhana API backend untuk tugas database: Products, Categories, Orders, Order_Items.

Quick start

1. Import `database.sql` ke SQLite:
  - opsi cepat: `sqlite3 data.sqlite < database.sql`
  - pastikan `PRAGMA foreign_keys = ON;` (sudah ada di skrip)
2. Salin `.env.example` ke `.env` dan sesuaikan `SQLITE_FILE` jika perlu (default `./data.sqlite`).
3. Install dependencies:

```powershell
npm install
```

4. Jalankan development server:

```powershell
npm run dev
```

Endpoint utama

- `GET /api/products?page=1&limit=10&search=phone&category_id=1&min_price=100000&max_price=5000000&sort_by=price&sort_dir=desc`
- `GET /api/products/:id`
- `POST /api/products` (body JSON)
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

- `GET /api/categories`
- `GET /api/categories/:id`
- `POST /api/categories`

- `POST /api/orders` - create order + items (transaksi) dan update stock
- `GET /api/orders/:id/details` - menampilkan order + order items + product info menggunakan JOIN

Testing

Gunakan Postman atau Thunder Client. Contoh body untuk `POST /api/products`:

```json
{
  "name": "Nama Produk",
  "description": "Deskripsi",
  "price": 100000,
  "stock": 10,
  "category_id": 1
}
```

Contoh body untuk `POST /api/orders` (transaksi):

```json
{
  "customer_name": "Andi",
  "customer_email": "andi@example.com",
  "status": "PENDING",
  "items": [
    { "product_id": 1, "quantity": 2 },
    { "product_id": 3, "quantity": 1 }
  ]
}
```
