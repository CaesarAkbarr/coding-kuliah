public class PeminjamanBuku {
    private String kodePinjam, namaMahasiswa, kategoriBuku;
    private int lamaPinjam;
    private boolean isAnggotaActive;
    private double totalBiaya, biayaDasar;

    public PeminjamanBuku (String kodePinjam, String namaMahasiswa, String kategoriBuku, int lamaPinjam, boolean isAnggotaActive) {
        this.kodePinjam = kodePinjam;
        this.namaMahasiswa = namaMahasiswa;
        this.kategoriBuku = kategoriBuku;
        this.lamaPinjam = lamaPinjam;
        this.isAnggotaActive = isAnggotaActive;
    }

    public int getLamaPinjam() {
        return lamaPinjam;
    }

    public double getTotalBiaya() {
        return totalBiaya;
    }

    public void hitungTotalBiaya() {
        biayaBuku();
        double biayaSewa = biayaDasar;

        // cek anggota
        if (isAnggotaActive) {
            biayaSewa *= 0.8;
        }

        // buat denda
        double denda = 0;
        if (lamaPinjam > 7) {
            denda = 2000 * (lamaPinjam - 7);
        }

        totalBiaya = biayaSewa + denda;
    }


    public void biayaBuku() {
        if (kategoriBuku.equalsIgnoreCase("Referensi")) {
            biayaDasar = 10000;
        } else if (kategoriBuku.equalsIgnoreCase("Skripsi")) {
            biayaDasar = 15000;
        } else if (kategoriBuku.equalsIgnoreCase("Umum")) {
            biayaDasar = 5000;
        } else {
            biayaDasar = 0;
        }
    }

    public void tampilkanData() {
        System.out.println();
        System.out.println(kodePinjam + " | " + namaMahasiswa + " | " + kategoriBuku + " | " + lamaPinjam + " hari | Anggota: " + (isAnggotaActive ? "Ya" : "Tidak") + " | Total: Rp" + totalBiaya);

    }
}
