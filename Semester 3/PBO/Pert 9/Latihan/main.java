import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;


/**
 * main
 */
public class main {

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        System.out.print("Masukkan bilangan panjang: ");
        double a = Double.parseDouble(br.readLine());
        System.out.print("Masukkan bilangan lebar: ");
        double b = Double.parseDouble(br.readLine());

        calculator c = new calculator(a, b);

        System.out.println();

        System.out.println("Hasil persegi: " + c.luasPersegi());
        System.out.println("Hasil persegi panjang: " + c.luasPersegiPanjang());
    }


}
