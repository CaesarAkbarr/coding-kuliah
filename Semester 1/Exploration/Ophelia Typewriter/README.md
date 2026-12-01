# Ophelia Typewriter

Simple Java console animation that prints lyrics character-by-character with timed per-character and per-line delays.

## Files

| File | Description |
| --- | --- |
| `OpheliaTypewriter.java` | Console typewriter program (`package Ntah;`) |

## Key Concepts & Features

- Stores 10 lines of lyrics (`String[] lyrics`) paired with custom line-ending delays (`int[] lineDelays`, 400–1200 ms).
- Iterates through each line with an outer `for` loop and prints each `char` in an inner loop using `System.out.print(...)` and `Thread.sleep(50)` for a typewriter effect.
- Prints `"Now Playing: Taylor Swift - The Fate of Ophelia"` at the start and `"--- End of Story ---"` at the end.

## How to Run

Because `OpheliaTypewriter.java` declares `package Ntah;`, compile with `-d .` and run with the package-qualified class name (or run the source file directly on JDK 11+):

```bash
javac -d . OpheliaTypewriter.java
java Ntah.OpheliaTypewriter
```
