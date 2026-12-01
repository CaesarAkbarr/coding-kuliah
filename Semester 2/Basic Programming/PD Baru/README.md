# PD Baru

NetBeans Ant Java Swing desktop application for student records (`tbmahasiswa`) and sales transactions (`tbjual`, `tbdetailjual`, `tbbarang`) backed by MySQL (`dbpw`).

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant configuration (`main.class=pdbaru.Main`, `javac.source=24`).
- `src/pdbaru/`:
  - `Main.java` / `.form` — Maximized main menu frame opening `frmmhs` (`mnPenduduk`, `MnMahasiswa`) and `transaksi` (`mnTransaksi`), with a `JOptionPane` exit confirmation dialog.
  - `frmmhs.java` / `.form` — Student form displaying `tbmahasiswa` in `tblmhs`, `JTable` click selection, and NIM/code auto-numbering helpers.
  - `transaksi.java` / `.form` — Sales transaction form loading students from `tbmahasiswa`, searching items in `tbbarang`, generating dated transaction IDs (`autonumbertanggal`), saving header/detail rows into `tbjual` and `tbdetailjual`, and deducting `tbbarang.jumlah` stock.
  - `koneksi.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost/dbpw` (`root`, empty password).
  - `menu.java` / `.form` & `PDBaru.java` — Blank menu `JFrame` and default `main` stub.

## How to Run

1. Start MySQL with database `dbpw` containing `tbmahasiswa`, `tbbarang`, `tbjual`, and `tbdetailjual`.
2. Open the project in Apache NetBeans (JDK 24) with `mysql-connector-java` (and optionally `flatlaf-3.7.1.jar`) on the classpath (`nbproject/project.properties`).
3. Run `pdbaru.Main`.
