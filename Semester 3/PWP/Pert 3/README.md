# PWP — Pertemuan 3: Flask Portfolio Website

Multi-page personal portfolio web application built with Flask, Jinja2 HTML templates, and Bootstrap 5 (via CDN).

## Project Structure

- `app.py` — Flask application (`TEMPLATES_AUTO_RELOAD = True`) serving five routes.
- `pyrightconfig.json` — Pyright workspace config pointing to local `.venv`.
- `templates/`
  - `index.html` — Student biodata & about page (`/`)
  - `proyek.html` — Portfolio projects showcase (`/proyek`)
  - `pendidikan.html` — Formal education history (`/pendidikan`)
  - `keahlian.html` — Technical and leadership skills (`/keahlian`)
  - `kontak.html` — Contact details and quick message form (`/kontak`)

## Routes

- `GET /` — Biodata home page
- `GET /proyek` — Projects list
- `GET /pendidikan` — Education timeline
- `GET /keahlian` — Skills page
- `GET /kontak` — Contact page

## How to Run

```bash
pip install flask
python3 app.py
```

Open `http://127.0.0.1:5000` in your browser.
