# Array 2D & Basics

Console-based Java exercises practicing `Scanner` input, basic object methods, and managing tabular records with a two-dimensional `String[][]` array.

## Files

| File | Description |
| --- | --- |
| `TugasArray2D.java` | Menu-driven patient record manager (`TugasArray2D`) storing `NO RM`, `Nama`, and `Usia` in a `String[][]` array |
| `TugasArray2D.class` | Precompiled bytecode for `TugasArray2D` |
| `tes.java` | Minimal console addition exercise (`tes`) reading two `double` inputs and printing their sum |

## Key Concepts & Features

- **`TugasArray2D.java`**:
  - Implements a `while`-loop console menu (`DataPasien()`) with options to display, add, search, update, delete, and compute statistics for patient records.
  - Dynamically resizes the backing `String[][] pasien` array on insert (`tambahData()`) and delete (`hapusData()`).
  - Validates input in `valid()` (`NO RM` must start with `P`, non-empty `Nama`, non-negative integer `Usia`).
  - Computes age statistics in `statistik()` (minimum, maximum, average age, total count, and age-group counts: `Balita 0–5`, `Anak 6–12`, `Remaja 13–17`, `Dewasa 18–59`, `Lansia 60+`).
- **`tes.java`**:
  - Instantiates `tes`, reads two `double` values via `Scanner` in `input()`, and prints their sum via `tambah(double data1, double data2)`.

## How to Run

Compile and run either program from this folder:

```bash
# Patient record manager
javac TugasArray2D.java
java TugasArray2D

# Basic addition exercise
javac tes.java
java tes
```
