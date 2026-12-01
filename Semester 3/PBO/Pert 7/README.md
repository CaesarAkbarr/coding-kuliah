# PBO — Pertemuan 7: Inheritance

Exercises demonstrating class inheritance (`extends`) and code reuse from superclasses to subclasses.

## Files & Subfolders

- `latihan.java` — `pegawai` superclass (`nama`, `gajiPokok`, `infoPegawai()`) extended by `manajer` (`gajiManajer()` adding a 20% allowance).
- `latihanGame.java` — `karakterGame` superclass (`nama`, `hp`, `attackPoint`, `infoKarakter()`) extended by `warrior` (`defense`, `statusWarrior()`) and `mage` (`mana`, `statusMage()`).
- [`Polymorphism/`](Polymorphism/) — Follow-up exercises on method overriding (`@Override`) and inheritance.
- `*.class` — Compiled bytecode files (`karakterGame`, `latihan`, `latihanGame`, `mage`, `manajer`, `pegawai`, `warrior`).

## How to Run

```bash
javac latihan.java && java latihan
javac latihanGame.java && java latihanGame
```
