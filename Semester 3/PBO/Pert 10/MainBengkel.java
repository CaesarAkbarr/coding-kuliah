import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class MainBengkel {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        TransaksiServis[] daftarTransaksi = new TransaksiServis[50];
        int jumlahData = 0;
        int pilihan = 0;
        int jenisService = 0;

        do {
            System.out.println("\n=== Bengkel Motor Maju Jaya ===");
            System.out.println("1. Tambah Transaksi Baru");
            System.out.println("2. Tampilkan Semua Transaksi");
            System.out.println("3. Cari Transaksi Member");
            System.out.println("4. Hitung Total Pendapatan Hari Ini");
            System.out.println("5. Keluar");
            System.out.print("Pilih menu (1-5): ");

            try {
                pilihan = Integer.parseInt(br.readLine().trim());
            } catch (NumberFormatException e) {
                // System.out.println("Input harus berupa angka 1-5.");
                pilihan = 0;
                continue;
            }

            switch (pilihan) {
                case 1:
                    // Nambah transaksi lagi
                    if (jumlahData >= daftarTransaksi.length) {
                        System.out.println("Antrean penuh (maksimal 50 pelanggan hari ini).");
                        break;
                    }
                    System.out.print("No. Antrean       : ");
                    String noAntrean = br.readLine().trim();
                    System.out.print("Nama Pelanggan    : ");
                    String nama = br.readLine().trim();

                    System.out.println("=== Pilih Service ===");
                    System.out.println("1. Ringan");
                    System.out.println("2. Lengkap");
                    System.out.println("3. Ganti Oli");
                    System.out.print("Pilih menu (1-3): ");

                    try {
                        jenisService = Integer.parseInt(br.readLine().trim());
                    } catch (NumberFormatException e) {
                        System.out.println("Input harus berupa angka 1-3.");
                        jenisService = 0;
                        continue;
                    }

                    System.out.print("Member? (y/n)     : ");
                    boolean isMember = br.readLine().trim().equalsIgnoreCase("y");

                    TransaksiServis trx = new TransaksiServis(noAntrean, nama, jenisService, isMember);
                    trx.hitungBiaya();
                    daftarTransaksi[jumlahData] = trx;
                    jumlahData++;
                    System.out.println("Transaksi tersimpan.");
                    break;

                case 2:
                    // Semua transaksi
                    if (jumlahData == 0) {
                        System.out.println("Belum ada transaksi.");
                        break;
                    }
                    for (int i = 0; i < jumlahData; i++) {
                        daftarTransaksi[i].tampilkanInfo();
                    }
                    break;

                case 3:
                    // Cek member yang transaksi
                    boolean adaMember = false;
                    for (int i = 0; i < jumlahData; i++) {
                        if (daftarTransaksi[i].isMember()) {
                            daftarTransaksi[i].tampilkanInfo();
                            adaMember = true;
                        }
                    }
                    if (!adaMember) {
                        System.out.println("Belum ada transaksi dari pelanggan Member.");
                    }
                    break;

                case 4:
                    // Hitung duit total
                    double totalPendapatan = 0;
                    for (int i = 0; i < jumlahData; i++) {
                        totalPendapatan += daftarTransaksi[i].getTotalBayar();
                    }
                    System.out.printf("Total Pendapatan Hari Ini: Rp%,.0f%n", totalPendapatan);
                    break;

                case 5:
                    System.out.println("Program selesai.");
                    break;

                default:
                    System.out.println("Menu tidak valid, pilih 1-5.");
            }
        } while (pilihan != 5);
    }
}
