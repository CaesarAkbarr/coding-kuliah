# PWP — Pemrograman Web Praktikum

Python Flask web programming labs progressing from Jinja2 multi-page templates to MySQL/SQLite persistence, jQuery AJAX, REST APIs, and SQLAlchemy ORM.

## Folder Structure

| Folder | Topic | Stack |
| :--- | :--- | :--- |
| [`Pert 3/`](Pert%203/) | Multi-page student portfolio site | Flask, Jinja2, Bootstrap 5 |
| [`Pert 4/`](Pert%204/) | Todo List (Flask + MySQL read integration) | Flask, `mysql-connector-python`, Bootstrap 5 |
| [`Pert 5/`](Pert%205/) | Minimalist E-Commerce (Session, AJAX, FakeStoreAPI, SQLite) | Flask, SQLite, jQuery AJAX, Bootstrap |
| [`Pert 6/`](Pert%206/) | REST API basics & API Tester Dashboard | Flask JSON API, jQuery, `python-dotenv` |
| [`Pert 7 Responsi/`](Pert%207%20Responsi/) | KRS Course Enrollment System (Session Auth + AJAX) | Flask, MySQL, jQuery AJAX, Bootstrap 5 |
| [`Pert 8/`](Pert%208/) | REST API with MySQL, SQLAlchemy ORM, Migrations & Seeders | Flask, Flask-SQLAlchemy, Flask-Migrate, PyMySQL |

## How to Run

Each folder is a standalone Flask project. Enter the folder, install dependencies if `requirements.txt` is present, configure `.env` / database as documented in that folder's `README.md`, and run `python app.py`.
