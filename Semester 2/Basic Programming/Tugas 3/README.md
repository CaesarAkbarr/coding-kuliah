# Tugas 3

NetBeans Ant Java Swing application implementing MySQL CRUD operations on student records (`mhs`) with automatic NIM numbering.

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant configuration (`main.class=tugas3.MainFrame`, `javac.source=24`).
- `src/tugas3/`:
  - `MainFrame.java` / `.form` — Main menu `JFrame` that opens `Mahasiswa` (`jMenuItem1`) and exits on `jMenuItem3`.
  - `Mahasiswa.java` / `.form` — Swing form with `txtnim`, `txtnama`, `txtalamat`, `txthp`, `txtkota`, `JTable` (`jTable1`), and `INSERT`/`DELETE`/`UPDATE`/clear actions via `Koneksi.ubahData()`, plus `autoNumber()` and table row click selection.
  - `Koneksi.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost/tugas3` (`root`, empty password) with `getKoneksi()` and `ubahData(String)`.
  - `Tugas3.java` — Default generated `main` stub.

## How to Run

1. Start MySQL with database `tugas3` and table `mhs(nim, nama, alamat, hp, kota)`.
2. Open the project in Apache NetBeans (JDK 24) with `mysql-connector-java` on the classpath (`nbproject/project.properties`).
3. Run `tugas3.MainFrame`.
