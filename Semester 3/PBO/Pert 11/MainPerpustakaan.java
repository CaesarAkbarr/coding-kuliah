import java.util.Scanner;

public class MainPerpustakaan {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        PeminjamanBuku[] daftarPinjam = new PeminjamanBuku[40];
        int jumlahTransaksi = 0;
        int pilihan;

        do {
            System.out.println("\n=== Menu Perpustakaan ===");
            System.out.println("1. Input Peminjaman Baru");
            System.out.println("2. Tampilkan Semua Peminjaman");
            System.out.println("3. Filter Peminjaman Terlambat");
            System.out.println("4. Rekap Total Pemasukan");
            System.out.println("5. Keluar");
            System.out.print("Pilih menu: ");

            pilihan = sc.nextInt();
            sc.nextLine();

            switch (pilihan) {
                case 1:
                    if (jumlahTransaksi >= daftarPinjam.length) {
                        System.out.println("Kapasitas transaksi penuh");
                    } else {
                        System.out.println();

                        String kodeUnik = String.format("P%03d", jumlahTransaksi + 1);
                        System.out.println("=== Kode Peminjaman: " + kodeUnik + " ===");

                        System.out.print("Nama Mahasiswa: ");
                        String nama = sc.nextLine();

                        System.out.print("Kategori Buku (Referensi/Skripsi/Umum): ");
                        String kategori = sc.nextLine().trim();
                        boolean kategoriValid = kategori.equalsIgnoreCase("Referensi") || kategori.equalsIgnoreCase("Skripsi") || kategori.equalsIgnoreCase("Umum");

                        System.out.print("Lama Pinjam (hari): ");
                        int lama = Integer.parseInt(sc.nextLine());

                        System.out.print("Anggota aktif? (ya/tidak): ");
                        String jawab = sc.nextLine().trim();
                        boolean aktif = jawab.equalsIgnoreCase("ya") || jawab.equalsIgnoreCase("y");

                        if (kategoriValid) {
                            PeminjamanBuku p = new PeminjamanBuku(kodeUnik, nama, kategori, lama, aktif);
                            p.hitungTotalBiaya();
                            daftarPinjam[jumlahTransaksi] = p;
                            jumlahTransaksi++;
                            System.out.println("Peminjaman berhasil disimpan.");
                        } else {
                            System.out.println("Kategori salah! Pilih Referensi/Skripsi/Umum.");
                        }

                    }
                break;

                case 2:
                    System.out.println("\n=== Jumlah Peminjam ===");
                    for (int i = 0; i < jumlahTransaksi; i++) {
                        daftarPinjam[i].tampilkanData();
                    }
                break;

                case 3:
                    System.out.println("\n=== Peminjam Didenda ===");
                    for (int i = 0; i < jumlahTransaksi; i++) {
                        if (daftarPinjam[i].getLamaPinjam() > 7) {
                            daftarPinjam[i].tampilkanData();
                        }
                    }
                break;

                case 4:
                    double totalPemasukan = 0;
                    for (int i = 0; i < jumlahTransaksi; i++) {
                        totalPemasukan += daftarPinjam[i].getTotalBiaya();
                    }
                    System.out.println("\n=== Rekap Total Pemasukan ===");
                    System.out.printf("Rp%.0f%n", totalPemasukan);
                break;

                case 5:
                    System.out.println("Terimakasih.");
                break;

                default:
                    System.out.println("Menu tidak valid, pilih 1-5.");
            }

        } while (pilihan != 5);

    }

}
