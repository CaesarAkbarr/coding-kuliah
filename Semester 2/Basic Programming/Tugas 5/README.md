# Tugas 5

NetBeans Ant Java Swing assignment demonstrating MySQL table loading (`tabelmhs`) and record updating (`UPDATE`) on table `mhs`.

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant configuration (`main.class=tugas3.MainFrame`, `javac.source=24`).
- `src/tugas3/`:
  - `MainFrame.java` / `.form` — Menu frame launching `Mahasiswa`.
  - `Mahasiswa.java` / `.form` — Loads rows from `mhs` into `jTable1` (`tabelmhs()`) and executes an `UPDATE mhs SET ... WHERE nim = ...` statement on `jButton1` click.
  - `Koneksi.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost/tugas3` (`root`, empty password).
  - `Tugas3.java` — Default generated `main` stub.

## How to Run

1. Start MySQL with database `tugas3` and table `mhs(nim, nama, alamat, hp, kota)`.
2. Open the project in Apache NetBeans (JDK 24) with `mysql-connector-java` on the classpath (`nbproject/project.properties`).
3. Run `tugas3.MainFrame`.
