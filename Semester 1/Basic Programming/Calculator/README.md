# Calculator

A desktop four-function calculator built with Java Swing (`javax.swing.*`) and AWT event handling.

## Files

| File | Description |
| --- | --- |
| `Calculator.java` | Swing `JFrame` calculator application (`package calculator;`) |
| `Calculator.class` | Precompiled bytecode for `calculator.Calculator` |

## Key Concepts & Features

- **GUI Layout**: Uses `BorderLayout` with a non-editable right-aligned `JTextField` display at `NORTH`, a `4x4` `GridLayout` button panel (`0`–`9`, `.`, `+`, `-`, `*`, `/`, `=`) at `CENTER`, and a clear (`C`) button at `SOUTH`.
- **Event Handling**: Implements `ActionListener` (`actionPerformed`) to handle digit entry, negative sign start, chained arithmetic operations (`calculate(double x)`), and a lambda listener on `C` to reset state.
- **Thread Safety**: Launches the frame inside `SwingUtilities.invokeLater(...)`.

## How to Run

Because `Calculator.java` declares `package calculator;`, compile with `-d .` so the package directory is created, then run with the fully qualified class name (requires a graphical display):

```bash
javac -d . Calculator.java
java calculator.Calculator
```
