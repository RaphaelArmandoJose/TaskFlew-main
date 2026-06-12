# TaskFlew — Aplikasi Manajemen Tugas

Aplikasi web manajemen tugas (To-Do List) berbasis HTML, CSS, dan JavaScript murni (Vanilla JS) tanpa framework.

## Fitur

- Tambah tugas baru
- Tandai tugas sebagai selesai
- Hapus tugas satu per satu
- Filter tugas: Semua / Aktif / Selesai
- Hapus semua tugas selesai sekaligus
- Data tersimpan otomatis di localStorage
- Mendukung input via tombol maupun Enter

## Teknologi

| Teknologi | Keterangan |
|-----------|------------|
| HTML5 | Struktur halaman |
| CSS3 | Tampilan dan animasi |
| JavaScript ES6 | Logika aplikasi |
| localStorage | Penyimpanan data lokal |

## Cara Penggunaan

1. Ketik nama tugas di kolom input
2. Klik tombol **Tambah** atau tekan **Enter**
3. Klik lingkaran di kiri tugas untuk menandai selesai
4. Hover pada tugas lalu klik **✕** untuk menghapus
5. Gunakan tombol filter untuk menyaring tampilan

## Struktur Data

Setiap tugas disimpan sebagai object dengan struktur berikut:

```javascript
{
  id        : "task-1234567890",  // ID unik berbasis timestamp
  text      : "Nama tugas",       // Teks tugas
  done      : false,              // Status selesai
  createdAt : 1234567890000       // Waktu dibuat (timestamp)
}
```