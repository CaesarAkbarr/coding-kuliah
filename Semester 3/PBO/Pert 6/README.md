# PBO — Pertemuan 6: Encapsulation (Getters & Setters)

Exercises demonstrating data hiding with `private` fields, default constructors, and public getter/setter methods.

## Files

- `luasLingkaran.java` — Defines `lingkaran` (`private double phi`, `private double r`, constructor defaulting `phi = 3.14` and `r = 0`, `hitungLuas()`, `setPhi`/`getPhi`, `setr`/`getr`) and driver class `luasLingkaran`.
- `main.java` — Defines `Angka` (`private int angka1`, `angka2`, getters/setters) and driver class `main` computing square perimeter (`getAngka1() * 4`).
- `Angka.class`, `lingkaran.class`, `luasLingkaran.class`, `main.class` — Compiled bytecode files.

## How to Run

```bash
javac luasLingkaran.java && java luasLingkaran
javac main.java && java main
```
