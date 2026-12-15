# tugas pemrograman web - sistem penggajian

rest api kecil dengan flask, register/login, jwt, dan crud data karyawan. 7 endpoint.

## cara jalankan

1. buat virtual environment
   python -m venv venv
   source venv/bin/activate      (windows: venv\Scripts\activate)

2. install dependensi
   pip install -r requirements.txt

3. jalankan server
   python app.py

## endpoint (7 total)

- post /register        - daftar user baru
- post /login           - masuk, dapatkan token jwt
- get /karyawan         - lihat semua karyawan (butuh token)
- post /karyawan        - tambah karyawan (butuh token)
- get /karyawan/<id>    - lihat detail karyawan (butuh token)
- put /karyawan/<id>    - ubah karyawan (butuh token)
- delete /karyawan/<id> - hapus karyawan (butuh token)

## contoh pakai token

kirim header saat memanggil endpoint karyawan:

Authorization: Bearer <token_dari_login>

contoh dengan curl:

curl -X POST http://127.0.0.1:5000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"caesar","password":"rahasia"}'

## catatan

- database sqlite otomatis dibuat (database.db)
- ganti SECRET_KEY di app.py sebelum produksi
- total_gaji = gaji_pokok + tunjangan (hitung otomatis)
