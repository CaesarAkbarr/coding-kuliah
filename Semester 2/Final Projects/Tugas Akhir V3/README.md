# Tugas Akhir V3

Third iteration of the JavaFX student information system, extending V2 into a multi-scene application with a dedicated main menu screen (`MainMenu.fxml`) and student management screen (`Mahasiswa.fxml`).

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans JavaFX Ant project (`javafx.main.class=tugasakhirv2.Main`, `javac.source=25`).
- `src/tugasakhirv2/`:
  - `Main.java` — JavaFX `Application` entry point loading `MainMenu.fxml` in a maximized `Stage`.
  - `MainMenu.fxml` & `MainMenuController.java` & `mainmenu.css` — Main menu screen (`MAIN MENU - SISTEM INFORMASI`) with a button (`Manajemen Mahasiswa`) that switches the active `Stage` scene to `Mahasiswa.fxml`.
  - `Mahasiswa.fxml` & `MahasiswaController.java` & `MahasiswaStyle.css` — Student CRUD (`mhs`), live `FilteredList`/`SortedList` search, table selection listener, and navigation back to `MainMenu.fxml`.
  - `Mahasiswa.java` — Data model (`nim`, `nama`, `alamat`, `noHp`, `kota`).
  - `Koneksi.java` — MySQL JDBC connection helper for `jdbc:mysql://localhost:3306/db_pemdas`.

## Key Concepts & Features

- Multi-scene navigation in JavaFX (`FXMLLoader` + `Stage.setScene`)
- Parameterized JDBC CRUD (`INSERT`, `SELECT`, `UPDATE`, `DELETE`) on `mhs`
- Live table filtering and sorting with `FilteredList` / `SortedList`

## How to Run

1. Start MySQL with database `db_pemdas` and table `mhs(nim, nama, alamat, hp, kota)`.
2. Open the project in Apache NetBeans with JavaFX and `mysql-connector-java` configured (`nbproject/project.properties`).
3. Run `tugasakhirv2.Main`.
