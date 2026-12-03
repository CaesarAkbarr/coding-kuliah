class calculator implements operation {

    private double n1, n2;

    calculator() {
    }

    calculator(double n1, double n2) {
        this.n1 = n1;
        this.n2 = n2;
    }

    public double getN1() {
        return n1;
    }
    public double getN2() {
        return n2;
    }

    public void penjumlahan(){
        System.out.println(n1 + n2);
    }
    public void pengurangan(){
        System.out.println(n1 - n2);
    }
    public double perkalian(){
        return getN1() * getN2();
    }
    public double pembagian(){
        return getN1() / getN2();
    }
}
