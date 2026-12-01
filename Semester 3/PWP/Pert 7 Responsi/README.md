# PWP — Pertemuan 7 Responsi: KRS Course Enrollment System

Midterm practical (*Responsi*) web application for student course plan (*Kartu Rencana Studi / KRS*) enrollment built with Flask, MySQL, Bootstrap 5, and jQuery AJAX.

## Project Structure

- `app.py` — Flask backend handling authentication, session protection, KRS page rendering, and JSON API endpoints.
- `schema.sql` — MySQL schema creating `krs_db` with `mahasiswa`, `matakuliah`, and `matakuliah_diambil` tables.
- `requirements.txt` — Python dependencies (`Flask==3.0.3`, `python-dotenv==1.0.1`, `mysql-connector-python==9.1.0`).
- `static/js/krs.js` — jQuery client-side logic for AJAX course enrollment/cancellation, live table filtering (`#search-mk`), client-side NIM/password validation, and Bootstrap alert/modal feedback.
- `templates/` — `base.html`, `login.html`, `register.html`, `krs.html`.

## Key Features & Endpoints

- `GET/POST /register` — Student registration (numeric 8–15 digit NIM, minimum 6-character password, duplicate NIM check).
- `GET/POST /login` & `GET /logout` — Session-based authentication using NIM and password.
- `GET /` — Protected KRS dashboard showing student profile, current credit load (`total_sks / 24`), and course catalog.
- `POST /api/krs/ambil` — Enrolls in a course via JSON/form payload (`matakuliah_id`) while enforcing the 24-SKS maximum limit.
- `POST /api/krs/batal` — Removes an enrolled course and returns updated `total_sks`.

> **Observed Note:** `schema.sql` creates the join table as `matakuliah_diambil` and does not include seed rows for `matakuliah`, whereas `app.py` queries a join table named `krs`. Align the table name (`krs` vs `matakuliah_diambil`) and seed `matakuliah` rows before running against MySQL.

## How to Run

1. Import `schema.sql` into MySQL (and ensure the join table matches `krs` expected by `app.py`, with sample courses in `matakuliah`).
2. Create a `.env` file (optional overrides for `SECRET_KEY`, `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `FLASK_HOST`, `FLASK_PORT`, `FLASK_DEBUG`).
3. Install dependencies and start the server:
   ```bash
   pip install -r requirements.txt
   python3 app.py
   ```
