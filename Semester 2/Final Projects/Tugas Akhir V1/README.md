# Tugas Akhir V1

First iteration of the Semester 2 student data final project, built as a NetBeans Ant Java Swing application configured for MySQL (`db_pemdas`).

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant configuration (`main.class=tugasakhir.MainFrame`, `javac.source=24`).
- `src/tugasakhir/`:
  - `MainFrame.java` / `.form` — Main window with menu bar (`jMenu1`–`jMenu5`); `jMenuItem1` opens `FrameMahasiswa`.
  - `FrameMahasiswa.java` / `.form` — Swing form layout containing `Nimcmb`, `Namacmb` combo boxes, `txtalamat`, `txthp`, `txtkota` fields, `Simpanbtn`/`Hapusbtn`/`Ubahbtn`/`Batalbtn` buttons, and `jTable1` (handlers are currently stubs).
  - `KoneksiDB.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost/db_pemdas` (`root`, empty password) with `getKoneksi()` and `ubahData(String)`.
  - `TugasAkhir.java` — Default generated `main` stub.

## How to Run

1. Open the project in Apache NetBeans (JDK 24) with `mysql-connector-java` on the classpath (`nbproject/project.properties`).
2. Run `tugasakhir.MainFrame` (or via `ant run` in NetBeans).
