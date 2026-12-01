# Tugas Akhir Rental Warnet

Internet cafe (*warnet*) PC rental and billing desktop application built with Java Swing, FlatLaf Dark (`FlatDarkLaf`), and MySQL (`stark_comp`) via JDBC.

## Structure

- `build.xml`, `manifest.mf`, `nbproject/` — NetBeans Ant build configuration (`main.class=tugasakhirrentalwarnet.TugasAkhirRentalWarnet`, `javac.source=24`).
- `src/tugasakhirrentalwarnet/`:
  - `TugasAkhirRentalWarnet.java` — Application entry point; enables `FlatDarkLaf` and opens `MainFrame`.
  - `Koneksi.java` — MySQL JDBC helper connecting to `jdbc:mysql://localhost:3306/stark_comp` (`root`, empty password).
  - `MainFrame.java` / `.form` — Dashboard displaying a dynamic grid of PC status cards (`AVAILABLE` / `OCCUPIED`) joined from `computer` and `computer_spec`, with right-click context actions:
    - Start session (`FrameLoginMember`)
    - Dynamic checkout (`prosesCheckOutDinamis`) calculating elapsed duration/cost and resetting PC status
    - Top-up duration (`prosesTopUpDinamis`)
    - Edit hourly rate, edit PC specifications, or soft-delete PC (`status = 'DELETED'`)
  - `FrameLoginMember.java` / `.form` — Member lookup by phone (`customer`), new member registration, guest checkout, and popup menu to edit/soft-delete members.
  - `FramePembayaran.java` / `.form` — Package selection (`Argo` open-time or fixed hourly packages), cash payment and change calculation, inserts `rental_tran`, sets `computer.status = 'OCCUPIED'`, and opens `FrameStruk`.
  - `FrameStruk.java` / `.form` — Receipt summary window showing transaction ID, customer, package/method, total bill, cash paid, and change.
  - `FrameTambahPC.java` / `.form` — Form to add a new PC (`computer` + `computer_spec`).
  - `FrameHistoriTransaksi.java` / `.form` — Transaction history table joined across `rental_tran`, `computer`, and `customer`, plus today's and total revenue summaries.
  - `PembayaranFrame.java` / `.form` & `tesFileSaya/` (`NewJFrame`, `TesKoneksi`) — Early/test frames.

## Key Concepts & Features

- FlatLaf Dark theme (`com.formdev.flatlaf.FlatDarkLaf`)
- Programmatic Swing card grid (`JPanel`, `JLabel`, `JPopupMenu`) backed by MySQL `PreparedStatement` queries
- Relational schema across `computer`, `computer_spec`, `customer`, and `rental_tran`

## How to Run

1. Ensure MySQL is running with database `stark_comp` containing `computer`, `computer_spec`, `customer`, and `rental_tran` tables.
2. Open the project in Apache NetBeans (or build with Ant) and ensure `flatlaf-3.7.1.jar` and `mysql-connector-java` are on the project classpath (configured in `nbproject/project.properties`).
3. Run `tugasakhirrentalwarnet.TugasAkhirRentalWarnet`.
