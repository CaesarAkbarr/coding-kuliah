# Tugas Lebaran

NetBeans Ant Java Swing application implementing validated student (`mhs`) CRUD operations with confirmation dialogs against MySQL (`tugas_lebaran`).

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant configuration (`main.class=tugas_lebaran.MainFrame`, `javac.source=24`).
- `src/tugas_lebaran/`:
  - `MainFrame.java` / `.form` — Main menu window opening `MhsFrame` and handling application exit confirmation.
  - `MhsFrame.java` / `.form` — Full `Simpan` (`INSERT`), `Edit` (`UPDATE`), `Hapus` (`DELETE` with `JOptionPane` confirmation), and `Batal` (clear) operations on table `mhs`, plus empty-field validation and `JTable` row-click selection.
  - `KoneksiDtb.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost/tugas_lebaran` (`root`, empty password).
  - `Tugas_lebaran.java` — Default generated `main` stub.

## How to Run

1. Start MySQL with database `tugas_lebaran` and table `mhs(nim, nama, alamat, hp, kota)`.
2. Open the project in Apache NetBeans (JDK 24) with `mysql-connector-java` on the classpath (`nbproject/project.properties`).
3. Run `tugas_lebaran.MainFrame`.
