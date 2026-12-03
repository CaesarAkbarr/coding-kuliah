import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

/**
 * main
 */
public class main {

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        System.out.print("Masukkan bilangan pertama: ");
        double a = Double.parseDouble(br.readLine());
        System.out.print("Masukkan bilangan kedua: ");
        double b = Double.parseDouble(br.readLine());

        calculator c = new calculator(a, b);

        System.out.println();

        System.out.print("Hasil penjumlahan: ");
        c.penjumlahan();
        System.out.print("Hasil pengurangan: ");
        c.pengurangan();

        System.out.println("Hasil perkalian: " + c.perkalian());
        System.out.println("Hasil pembagian: " + c.pembagian());
    }

}
