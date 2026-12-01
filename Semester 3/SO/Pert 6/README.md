# SO — Pertemuan 6: Multithreading & Mutex Lock

Python scripts demonstrating thread synchronization with `threading.Lock` to avoid race conditions on a shared counter.

## Files

- `app.py` — Spawns two `threading.Thread` workers (`t1`, `t2`) that each increment shared `counter` 100,000 times inside `with lock:`, printing the final count. *(Note: the label string in `app.py` says `Seharusnya: 20000` instead of `200000`.)*
- `appCopy.py` — Identical synchronization logic with the expected label string corrected to `Seharusnya: 200000`.

## Key Concepts

- Race condition prevention on shared global state (`tmp = counter`, `time.sleep(0)`, `counter = tmp + 1`)
- Mutual exclusion via `threading.Lock()` context manager (`with lock:`)
- Thread lifecycle (`start()`, `join()`)

## How to Run

```bash
python3 appCopy.py
python3 app.py
```
