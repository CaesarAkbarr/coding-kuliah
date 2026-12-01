# Tugas 6

NetBeans Ant Java Swing assignment extending student (`mhs`) CRUD against `db_pemdas` with numeric and name-prefixed NIM auto-numbering.

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant configuration (`main.class=tugas3.MainFrame`, `javac.source=24`).
- `src/tugas3/`:
  - `MainFrame.java` / `.form` — Menu frame opening `Mahasiswa`.
  - `Mahasiswa.java` / `.form` — Full `INSERT`/`UPDATE`/`DELETE` via `Koneksi.ubahData()`, `tabelmhs()` refresh, `JTable` click selection, `long`-based `autonumber()`, and `autoNumberParam(String)` (generates `<FIRST_LETTER><1000000001+>` on `txtnamaFocusLost`).
  - `Koneksi.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost/db_pemdas` (`root`, empty password).
  - `Tugas3.java` — Default generated `main` stub.

## How to Run

1. Start MySQL with database `db_pemdas` and table `mhs(nim, nama, alamat, hp, kota)`.
2. Open the project in Apache NetBeans (JDK 24) with `mysql-connector-java` on the classpath (`nbproject/project.properties`).
3. Run `tugas3.MainFrame`.
