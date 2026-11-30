# Ruang Mahasiswa

Latihan CRUD mahasiswa dengan **NestJS** (API) dan **React + Vite** (antarmuka). Struktur API mengikuti pola MVC: `StudentsController` menerima request, `StudentsService` mengelola data dan aturan bisnis, `entities/student.entity.ts` mendefinisikan model mahasiswa, lalu respons JSON menjadi view untuk React. `StudentsModule` mengelompokkan controller dan service melalui Dependency Injection NestJS.

## Menjalankan proyek

Gunakan Node.js 20 atau lebih baru.

```bash
npm install
npm --prefix server install
npm --prefix client install
npm run dev
```

API berjalan di `http://localhost:3000`, dan web di `http://localhost:5173`. Data disimpan dalam array di memori, jadi data baru akan kembali ke data awal saat server dimulai ulang. Untuk mengganti URL API, atur `VITE_API_URL` di environment client.

## Endpoint

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| GET | `/students` | Daftar semua mahasiswa |
| GET | `/students?name=alya` | Cari nama mahasiswa (tidak peka huruf besar/kecil) |
| GET | `/students/:id` | Detail mahasiswa |
| POST | `/students` | Tambah mahasiswa |
| PUT/PATCH | `/students/:id` | Perbarui data mahasiswa |
| DELETE | `/students/:id` | Hapus mahasiswa |

Body create/update menggunakan `name`, `email`, dan `major`. `ValidationPipe` memvalidasi nama minimal 3 karakter, format email, dan jurusan wajib diisi; field yang tidak dikenal dihapus. ID yang tidak ditemukan menghasilkan `404 Not Found` melalui `NotFoundException`. CORS mengizinkan origin frontend `http://localhost:5173`; ubah dengan environment `CLIENT_ORIGIN` jika frontend berjalan di alamat lain.

## Build

```bash
npm run build
```

## Dokumentasi Screenshot

1. **Tampilan Aplikasi Web (React + NestJS)**
   ![Aplikasi Web Ruang Mahasiswa](docs/screenshots/01-aplikasi-web-ruang-mahasiswa.png)
2. **GET `/students` (Daftar Mahasiswa dari Array)**
   ![GET Students](docs/screenshots/02-get-students.png)
3. **POST `/students` & Validasi DTO (`ValidationPipe`)**
   ![POST dan Validasi DTO](docs/screenshots/03-post-create-dan-validasi-dto.png)
4. **PUT `/students/:id` & DELETE `/students/:id`**
   ![PUT dan DELETE Student](docs/screenshots/04-put-dan-delete-student.png)
5. **`NotFoundException` (`404 Not Found` saat ID tidak ditemukan)**
   ![NotFoundException](docs/screenshots/05-not-found-exception.png)
