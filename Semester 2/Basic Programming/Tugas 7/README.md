# Tugas 7

NetBeans Ant Java Swing assignment introducing `JComboBox`-based student selection and lookup (`MahasiswaFrame`) against MySQL (`db_pemdas`).

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant configuration (`main.class=tugas7.MainFrame`, `javac.source=24`).
- `src/tugas7/`:
  - `MainFrame.java` / `.form` — Menu frame (`MenuUtama`, `Mastermenu` -> `Mahasiswa`) opening `MahasiswaFrame`.
  - `MahasiswaFrame.java` / `.form` — Populates `Nimcmb` and `Namacmb` from `mhs` via `addNama()`, includes `cariNama()` and `NimcmbFocusLost` query logic, and defines `Simpanbtn`/`Hapusbtn`/`Ubahbtn`/`Batalbtn` UI controls.
  - `Koneksi.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost/db_pemdas` (`root`, empty password).
  - `Tugas7.java` — Default generated `main` stub.

## How to Run

1. Start MySQL with database `db_pemdas` and table `mhs(nim, nama, ...)`.
2. Open the project in Apache NetBeans (JDK 24) with `mysql-connector-java` on the classpath (`nbproject/project.properties`).
3. Run `tugas7.MainFrame`.
