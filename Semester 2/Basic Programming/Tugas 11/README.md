# Tugas 11

NetBeans Ant Java Swing assignment building multi-form inventory and customer UIs (`FrameBarang`, `FramePelanggan`, `FrameSupplier`) connected to `pemdas_quiz`.

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant configuration (`main.class=tugas11.FrameMain`, `javac.source=24`).
- `src/tugas11/`:
  - `FrameMain.java` / `.form` — Main menu bar opening `FrameBarang` (`itemBarang`) and `FramePelanggan` (`jMenuItem2`).
  - `FramePelanggan.java` / `.form` — Loads `tb_pelanggan` (`kd_pelanggan`, `nama_pelanggan`, `alamat`, `no_telp`) into `jTable1` via `muatDataPelanggan()`.
  - `FrameBarang.java` / `.form` — Item form layout (`txtNamaBarang`, `txtHargaJual`, `txtSatuanBarang`, `txtStock`, `tblmhs1`) with `clearField()`.
  - `FrameSupplier.java` / `.form` — Supplier form layout with `clearField()`.
  - `KoneksiDB.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost/pemdas_quiz` (`root`, empty password).
  - `Tugas11.java` — Default generated `main` stub.

## How to Run

1. Start MySQL with database `pemdas_quiz` (including `tb_pelanggan`).
2. Open the project in Apache NetBeans (JDK 24) with `mysql-connector-java` added to the classpath.
3. Run `tugas11.FrameMain`.
