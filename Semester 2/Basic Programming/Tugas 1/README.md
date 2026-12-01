# Tugas 1

Gradle-based Java 24 starter project containing the default Gradle application template and an empty NetBeans-generated Swing `JDialog`.

## Structure

- `settings.gradle`, `gradle.properties`, `gradlew`, `gradlew.bat`, `gradle/` — Gradle wrapper (`9.3.1`) and project configuration (`rootProject.name = 'Tugas1'`).
- `app/build.gradle` — Application plugin (`mainClass = 'com.example.Tugas1.App'`), Java 24 toolchain, Guava, and JUnit Jupiter.
- `app/src/main/java/`:
  - `com/example/Tugas1/App.java` — Prints `"Hello World!"`.
  - `Workspace.java` / `Workspace.form` — NetBeans-generated `javax.swing.JDialog` in the default package with Nimbus Look and Feel.
- `app/src/test/java/com/example/Tugas1/AppTest.java` — JUnit 5 test verifying `App.getGreeting()`.

## How to Run

```bash
./gradlew run
./gradlew test
```
