# Tes 1

NetBeans Ant Java Swing test project demonstrating the FlatLaf Dark Look and Feel (`FlatDarkLaf`).

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant configuration (`main.class=tes1.Tes1`, `javac.source=24`).
- `src/tes1/`:
  - `Tes1.java` — Entry point applying `new FlatDarkLaf()` via `UIManager.setLookAndFeel(...)` and displaying `TesForm`.
  - `TesForm.java` / `.form` — Simple `JFrame` with a button (`jButton1`) that prints `"Anjay"` to standard output.

## How to Run

1. Open the project in Apache NetBeans (JDK 24) with `flatlaf-3.7.1.jar` on the classpath (`nbproject/project.properties`).
2. Run `tes1.Tes1`.
