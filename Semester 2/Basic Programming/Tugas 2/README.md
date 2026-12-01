# Tugas 2

Gradle-based Java 24 project implementing a multi-form Java Swing desktop menu prototype (`mainFrame`, `frmMahasiswa`, `frmPenduduk`).

## Structure

- `settings.gradle`, `gradle.properties`, `gradlew`, `gradlew.bat`, `gradle/` — Gradle wrapper (`9.3.1`) with `rootProject.name = 'Tugas2'`.
- `app/build.gradle` — Application plugin (`mainClass = 'com.example.Tugas2.App'`), Java 24 toolchain, Guava, and JUnit Jupiter.
- `app/src/main/java/com/example/Tugas2/`:
  - `App.java` — Default Gradle CLI entry point (`"Hello World!"`).
  - `mainFrame.java` / `.form` — Full-screen Swing `JFrame` (`Toolkit.getDefaultToolkit().getScreenSize()`) with menu bar (`MUtama`, `Master`, `Transaksi`, `Laporan`, `Konfigurasi`). Opens `frmMahasiswa` and `frmPenduduk`, and shows a `JOptionPane` exit confirmation dialog on close.
  - `frmMahasiswa.java` / `.form` — Centered Swing `JFrame` stub for student data.
  - `frmPenduduk.java` / `.form` — Centered Swing `JFrame` stub for resident data.
- `app/src/test/java/com/example/Tugas2/AppTest.java` — JUnit 5 starter test.

## How to Run

- Run CLI template or tests with Gradle:
  ```bash
  ./gradlew run
  ./gradlew test
  ```
- Launch the Swing GUI by running `com.example.Tugas2.mainFrame` from your IDE (NetBeans/IntelliJ).
