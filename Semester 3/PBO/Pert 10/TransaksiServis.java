public class TransaksiServis {
    private String noAntrean;
    private String namaPelanggan;
    private String jenisServis;
    private double biayaDasar;
    private boolean isMember;
    private double totalBayar;

    public TransaksiServis(String noAntrean, String namaPelanggan, String jenisServis, boolean isMember) {
        this.noAntrean = noAntrean;
        this.namaPelanggan = namaPelanggan;
        this.jenisServis = jenisServis;
        this.isMember = isMember;
    }

    public void hitungBiaya() {
        if (jenisServis.equalsIgnoreCase("Ringan")) {
            biayaDasar = 50000;
        } else if (jenisServis.equalsIgnoreCase("Lengkap")) {
            biayaDasar = 120000;
        } else if (jenisServis.equalsIgnoreCase("Ganti Oli")) {
            biayaDasar = 45000;
        } else {
            biayaDasar = 0;
        }

        totalBayar = isMember ? biayaDasar * 0.9 : biayaDasar;
    }

    public boolean isMember() {
        return isMember;
    }

    public double getTotalBayar() {
        return totalBayar;
    }

    public void tampilkanInfo() {
        String status = isMember ? "Member" : "Non-Member";
        System.out.printf("[%s] %s | Servis: %s | %s | Dasar: Rp%,.0f | Total: Rp%,.0f%n",
                noAntrean, namaPelanggan, jenisServis, status, biayaDasar, totalBayar);
    }
}
