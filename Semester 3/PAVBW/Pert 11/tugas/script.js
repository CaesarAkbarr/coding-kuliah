function hitungBMI() {
  var nama = document.getElementById("nama").value.trim();
  var berat = parseFloat(document.getElementById("berat").value);
  var tinggi = parseFloat(document.getElementById("tinggi").value);
  var hasil = document.getElementById("hasil");

  if (nama === "") {
    alert("Nama harus diisi!");
    return;
  }

  if (isNaN(berat) || berat < 20 || berat > 300) {
    alert("Berat badan harus diisi dengan angka 20 - 300 kg!");
    return;
  }

  if (isNaN(tinggi) || tinggi < 100 || tinggi > 250) {
    alert("Tinggi badan harus diisi dengan angka 100 - 250 cm!");
    return;
  }

  var bmi = berat / Math.pow(tinggi / 100, 2);
  var kategori;

  if (bmi < 18.5) {
    kategori = "Kurus";
  } else if (bmi < 25) {
    kategori = "Normal";
  } else if (bmi < 30) {
    kategori = "Gemuk";
  } else {
    kategori = "Obesitas";
  }

  bmi = bmi.toFixed(1);

  alert("Perhitungan BMI berhasil!\n\nNama: " + nama + "\nBMI: " + bmi + "\nKategori: " + kategori);

  hasil.hidden = false;
  hasil.textContent = "Hasil untuk " + nama + ": BMI = " + bmi + " (" + kategori + ")";
}
