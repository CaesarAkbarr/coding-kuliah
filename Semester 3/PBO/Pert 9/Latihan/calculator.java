import java.awt.geom.CubicCurve2D.Double;

class calculator implements operation {

    private double panjang, lebar, sisi;

   calculator() {

   }

  calculator(double panjang, double lebar) {
      this.panjang = panjang;
      this.lebar = lebar;
  }

  public double getPanjang() {
      return panjang;
  }
  public double getLebar() {
      return lebar;
  }

  public double luasPersegi() {
      return getPanjang() * getPanjang();
  }
  public double luasPersegiPanjang() {
      return getPanjang() * getLebar();
  }

}
