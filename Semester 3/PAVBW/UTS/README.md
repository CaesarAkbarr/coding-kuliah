# PAVBW — UTS: Blood Donation Information Portal

Midterm exam project implementing a 3-page semantic HTML5 portal (*Pusat Informasi Kegiatan Donor Darah*) for blood donation education, schedules, and donor registration.

## Files

- `index.html` — Landing page featuring navigation, activity overview, captioned photo (`<figure>` with `asset/kegiatan-donor.jpg`), and educational `<video>` (`asset/edukasi-donor.mp4`).
- `info.html` — Information page listing donor eligibility criteria (`<ul>`), donation workflow steps (`<ol>`), an upcoming schedule table (`Kampus 1 UTY`, `Condongcatur`, `Sinduadi`), and a Google Maps `<iframe>` for Kampus 1 UTY.
- `daftar.html` — Registration form (`method="get"`, `action="index.html"`) collecting personal details (NIK, age `17-65`, weight `min="45"`, WhatsApp number), blood type, event location, donor history, medical notes, and mandatory health consent checkboxes.
- `asset/` — Media files (`kegiatan-donor.jpg`, `edukasi-donor.mp4`).

## Key Concepts

- Semantic multi-page HTML5 site (`<header>`, `<nav>`, `<main>`, `<section>`, `<figure>`, `<footer>`)
- HTML5 form validation attributes (`required`, `min`, `max`, `maxlength`, `type="number"`, `type="tel"`)
- Embedded media (`<video>`, `<img>`) and Google Maps `<iframe>`

## How to Run

Open `index.html` in any web browser.
