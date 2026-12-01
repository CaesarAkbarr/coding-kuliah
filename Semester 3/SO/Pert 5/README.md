# SO — Pertemuan 5: CPU Scheduling Algorithms

Java console simulations computing waiting time (`w`) and turnaround time (`t`) for classic CPU scheduling algorithms.

## Files

- `Pert4.java` — Standalone FCFS (First-Come, First-Served) simulation reading process count, arrival times, and burst times via `Scanner`.
- `tugas2.java` — Menu-driven simulator supporting three scheduling algorithms:
  1. **FCFS** (First-Come, First-Served)
  2. **SJF** (Non-preemptive Shortest Job First)
  3. **Round Robin** (using a `Queue<Integer>` and user-specified time quantum)
- `Pert4.class`, `tugas2.class` — Compiled bytecode files.

## How to Run

```bash
javac Pert4.java && java Pert4
javac tugas2.java && java tugas2
```
