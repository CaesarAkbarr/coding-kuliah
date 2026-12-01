# PBO — Pertemuan 7: Polymorphism & Method Overriding

Sub-module practicing runtime method overriding (`@Override`) and subclass extension in Java.

## Files

- `pembayaran.java` — `contohPembayaran` base class (`bayar()`) overridden in `ewallet` (cashback message) and `transferBank` (adds Rp. 2,500 admin fee).
- `tantangan.java` — `produk` base class (`nama`, `harga`, `infoProduk()`) extended by `diskon` (`potongan`, `totalHarga()`).
- `*.class` — Compiled bytecode files (`contohPembayaran`, `diskon`, `ewallet`, `pembayaran`, `produk`, `tantangan`, `transferBank`).

## How to Run

```bash
javac pembayaran.java && java pembayaran
javac tantangan.java && java tantangan
```
