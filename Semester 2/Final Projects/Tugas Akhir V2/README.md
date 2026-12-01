# Tugas Akhir V2

Second iteration of the Semester 2 student data final project, migrating from Swing to a styled JavaFX FXML application connected to MySQL (`db_pemdas`).

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans JavaFX Ant project (`javafx.main.class=tugasakhirv2.TugasAkhirV2`, `javac.source=25`).
- `src/tugasakhirv2/`:
  - `TugasAkhirV2.java` — JavaFX `Application` subclass loading `FXMLDocument.fxml` in a maximized `Stage`.
  - `FXMLDocument.fxml` — FXML UI layout with form inputs (`NIM`, `NAMA`, `ALAMAT`, `NO_HP`, `KOTA`), search bar (`Cari data:`), `TableView`, and `Simpan`/`Hapus`/`Ubah`/`Batal` buttons.
  - `FXMLDocumentController.java` — Implements `Initializable`; handles CRUD operations against table `mhs` via `PreparedStatement`, `TableView<Mahasiswa>` row selection binding, and live search using `FilteredList` and `SortedList`.
  - `Mahasiswa.java` — Model class with getters `getNim()`, `getNama()`, `getAlamat()`, `getNoHp()`, and `getKota()`.
  - `Koneksi.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost:3306/db_pemdas` (`root`, empty password).
  - `style.css` — Custom JavaFX CSS stylesheet.

## Key Concepts & Features

- JavaFX FXML + CSS separation of view and controller
- `FilteredList` & `SortedList` real-time search by NIM or name
- Parameterized SQL (`PreparedStatement`) CRUD on MySQL `mhs`

## How to Run

1. Start MySQL with database `db_pemdas` and table `mhs(nim, nama, alamat, hp, kota)`.
2. Open the project in Apache NetBeans with JavaFX and `mysql-connector-java` configured (`nbproject/project.properties`).
3. Run `tugasakhirv2.TugasAkhirV2`.
