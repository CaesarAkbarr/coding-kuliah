# PBO — Pertemuan 8: Abstract Classes & Polymorphic Arrays

Exercises using `abstract` classes, abstract methods, constructor chaining (`super(...)`), and polymorphic arrays.

## Files

- `challenge.java` — `abstract class bangunDatar` (`hitungLuas()`, `hitungKeliling()`, `tampilkanInfo()`) implemented by `persegi` and `persegiPanjang`, iterated through a `bangunDatar[]` array.
- `latihan.java` — `abstract class mahlukHidup` (`cetakCiri()`) implemented by `manusia`, `hewan`, and `tumbuhan`, iterated through a `mahlukHidup[]` array.
- `main.java` — `abstract class manusia` (`htgBBI()`) implemented by `cowo` and `cewe` using `BufferedReader` for two user entries. *(Note: the `else` branch in `main.java` currently instantiates `new cowo(t)` instead of `new cewe(t)`.)*

## How to Run

```bash
javac challenge.java && java challenge
javac latihan.java && java latihan
javac main.java && java main
```
