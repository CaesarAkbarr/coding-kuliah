# Stack

Array-backed fixed-capacity Stack implementation in Java for storing student course grade records (`NilaiMatKul`).

## Files

| File | Description |
| --- | --- |
| `tugasStack.java` | Java implementation of `NilaiMatKul`, `Stack`, and inner `Main` driver class |
| `tugasStack.class` | Precompiled outer class bytecode |
| `tugasStack$NilaiMatKul.class` | Precompiled bytecode for the `NilaiMatKul` record class |
| `tugasStack$Stack.class` | Precompiled bytecode for the `Stack` class |
| `tugasStack$Main.class` | Precompiled bytecode for the `tugasStack.Main` entry-point class |

## Key Concepts & Features

- **`NilaiMatKul` (static nested class)**: Stores `nim` (`String`), `nama` (`String`), and `nilai` (`double`).
- **`Stack` (static nested class)**: Fixed-capacity array stack (`maxCapacity = 10`, `top` initialized to `-1`) implementing:
  - `createEmpty()` — initializes `top = -1` and allocates `NilaiMatKul[10]`
  - `isEmpty()` / `isFull()` — boundary checks against `-1` and `maxCapacity - 1`
  - `push(String nim, String nama, double nilai)` — pushes a record if not full
  - `pop()` — decrements `top` if not empty
  - `printStack()` — prints elements from `top` down to `0` (displayed as 1-indexed)
- **`Main` (nested class)**: Demonstrates creating an empty stack, pushing 3 records (`Ahmad`, `Tri`, `Hidayat`), popping 2 records, and printing the stack at each step.

## How to Run

Because `main` is defined inside the nested `Main` class of `tugasStack`, run `tugasStack$Main` (quote `$` in bash):

```bash
javac tugasStack.java
java 'tugasStack$Main'
```
