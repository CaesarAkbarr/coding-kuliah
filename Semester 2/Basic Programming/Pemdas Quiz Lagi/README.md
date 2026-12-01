# Pemdas Quiz Lagi

NetBeans Ant Java Swing inventory and purchase order management application backed by MySQL (`pemdas_quiz`).

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant configuration (`main.class=pemdasquizlagi.FrameMaster`, `javac.source=24`).
- `src/pemdasquizlagi/`:
  - `FrameMaster.java` / `.form` — Central launcher window with buttons for Supplier, Barang, Pelanggan, and Pembelian modules.
  - `FrameSupplier.java` / `.form` — CRUD management for `tb_supplier`.
  - `FrameBarang.java` / `.form` — CRUD management for `tb_barang`.
  - `FramePelanggan.java` / `.form` — CRUD management for `tb_pelanggan`.
  - `FramePembelianPilih.java` / `.form` — Sub-menu to create a new purchase order (`FramePembelian`) or inspect existing ones (`FramePembelianCek`).
  - `FramePembelian.java` / `.form` — Purchase header form (order number, date, supplier from `tb_supplier`) forwarding to `FramePembelianDetail`.
  - `FramePembelianDetail.java` / `.form` — Line-item cart selecting items from `tb_barang`, computing subtotals/grand total, saving to `tb_pembelian` and `tb_pembelian_detail`, and updating item stock.
  - `FramePembelianCek.java` / `.form` — Purchase lookup screen displaying joined records from `tb_pembelian`, `tb_pembelian_detail`, `tb_supplier`, and `tb_barang`.
  - `Koneksi.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost/pemdas_quiz` (`root`, empty password), including `ubahData(String)`, `generateNoPesanan()` (`TRX-YYYYMMDD-XXX`), and `generateIdMaster(tabel, kolom, prefix)`.
  - `PemdasQuizLagi.java` — Default generated `main` stub.

## How to Run

1. Start MySQL with database `pemdas_quiz` containing `tb_supplier`, `tb_barang`, `tb_pelanggan`, `tb_pembelian`, and `tb_pembelian_detail`.
2. Open the project in Apache NetBeans (JDK 24) with `mysql-connector-java` on the classpath (`nbproject/project.properties`).
3. Run `pemdasquizlagi.FrameMaster`.
